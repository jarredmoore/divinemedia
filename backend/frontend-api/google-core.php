<?php
// No provider tokens or native session identifiers cross the browser handoff.
final class DivineGoogle {
    public static function profile($profile,string $provider="Google"): array {
        $subject=(string)($profile->identifier??'');$email=(string)($profile->email??'');
        if(!preg_match('/^[A-Za-z0-9_-]{1,256}$/D',$subject)||!filter_var($email,FILTER_VALIDATE_EMAIL)||strlen($email)>254||(string)($profile->emailVerified??'')!==$email)throw new DomainException($provider.' must confirm your email before sign-in.');
        return ['subject'=>$subject,'email'=>$email,'name'=>mb_substr(trim((string)($profile->displayName??'')),0,100),'photo'=>filter_var($profile->photoURL??'',FILTER_VALIDATE_URL)&&str_starts_with($profile->photoURL,'https://')?$profile->photoURL:''];
    }
    public static function linkedInProfile($profile): array {
        // LinkedInOpenID exposes the OIDC email_verified boolean, not Google's email string.
        if(($profile->emailVerified??null)!==true)throw new DomainException('LinkedIn must confirm your email before sign-in.');
        $normalized=clone $profile;$normalized->emailVerified=$profile->email??'';
        return self::profile($normalized,'LinkedIn');
    }
    public static function assertFlow(array $flow,string $session,string $csrf,int $actor,string $state): void {
        if(!preg_match('/^[a-f0-9]{64}$/D',$state)||!hash_equals((string)($flow['state']??''),$state)||!hash_equals((string)($flow['sessionProof']??''),hash('sha256',$session))||!hash_equals((string)($flow['csrfProof']??''),hash('sha256',$csrf))||(int)($flow['actor']??-1)!==$actor)throw new DomainException('This sign-in belongs to another browser session. Start again.');
    }
}
final class DivineGoogleIdentities {
    private const GUARD="<?php http_response_code(404); exit; ?>\n";
    public function __construct(private string $root,private string $provider="Google"){if(!in_array($provider,["Google","Facebook","LinkedIn"],true))throw new DomainException("Unsupported identity provider.");if(is_link($root)||(!is_dir($root)&&!mkdir($root,0700,true)&&!is_dir($root)))throw new RuntimeException('Identity storage unavailable.');}
    private function read(string $name): array { $p=$this->root.'/'.$name.'.php';if(!is_file($p))return [];if(is_link($p))throw new RuntimeException('Invalid identity storage.');$raw=file_get_contents($p);if(!str_starts_with($raw,self::GUARD))throw new RuntimeException('Invalid identity storage.');$d=json_decode(substr($raw,strlen(self::GUARD)),true,8,JSON_THROW_ON_ERROR);return is_array($d)?$d:[]; }
    private function write(string $name,array $data): void {$path=$this->root.'/'.$name.'.php';$tmp=tempnam($this->root,'.identity-');if(!$tmp)throw new RuntimeException('Identity save unavailable.');try{$bytes=self::GUARD.json_encode($data,JSON_THROW_ON_ERROR);if(file_put_contents($tmp,$bytes)!==strlen($bytes))throw new RuntimeException('Identity save unavailable.');chmod($tmp,0600);if(!rename($tmp,$path))throw new RuntimeException('Identity save unavailable.');}finally{if(is_file($tmp))unlink($tmp);}}
    public function resolve(array $profile,int $actor,callable $emailExists,callable $create,callable $active): int {
        if(!preg_match('/^[A-Za-z0-9_-]{1,256}$/D',$profile['subject']??''))throw new DomainException('Invalid '.$this->provider.' identity.');
        $hash=hash('sha256',$profile['subject']);$lock=fopen($this->root.'/.lock','c');if(!$lock)throw new RuntimeException('Identity save unavailable.');chmod($this->root.'/.lock',0600);
        try{if(!flock($lock,LOCK_EX))throw new RuntimeException('Identity save unavailable.');$bound=$this->read(strtolower($this->provider).'-'.$hash);$id=(int)($bound['userId']??0);
            if($actor>0&&$id>0&&$id!==$actor)throw new DomainException('That '.$this->provider.' identity is connected to another account.');
            if(!$id){if($actor>0)$id=$actor;else{if($emailExists($profile['email']))throw new DomainException('Sign in with your existing Divine Media password, then choose Connect '.$this->provider.' in Your account.');$id=(int)$create($profile);if($id<1)throw new DomainException('The account could not be created. Use password sign-in or recovery.');}}
            if(!$active($id))throw new DomainException('This account is not active. Contact Divine Media.');
            $reverse=$this->read('user-'.$id);if($reverse&&($reverse['subjectHash']??'')!==$hash)throw new DomainException('This Divine Media account already has a different '.$this->provider.' identity connected.');
            // A reverse-only interrupted write can be repaired; it never authenticates on its own.
            $this->write('user-'.$id,['subjectHash'=>$hash]);$this->write(strtolower($this->provider).'-'.$hash,['userId'=>$id]);return $id;
        }finally{flock($lock,LOCK_UN);fclose($lock);}
    }
}
