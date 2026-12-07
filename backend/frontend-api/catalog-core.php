<?php
// Supplemental private catalog data; native IDs and AVideo permissions remain authoritative.
final class DivineCatalog {
    const GUARD="<?php http_response_code(404); exit; ?>\n";
    static function text($v,int $max=1000): string {if(!is_string($v)||strlen($v)>$max||preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F]/',$v))throw new InvalidArgumentException('Check catalog field lengths and values.');return trim($v);}
    static function choice($v,array $options): string {if(!in_array($v,$options,true))throw new InvalidArgumentException('Choose a valid catalog option.');return $v;}
    static function normalize(array $input,callable $canEdit): array {
        $catalogs=$input['catalogs']??[];if(!is_array($catalogs)||count($catalogs)>50)throw new InvalidArgumentException('Use up to 50 artist catalogs.');$out=[];$ids=[];$total=0;
        foreach($catalogs as $c){if(!is_array($c))throw new InvalidArgumentException('Invalid artist catalog.');$id=self::text($c['id']??'',80);if(!preg_match('/^[a-zA-Z0-9-]{8,80}$/D',$id)||isset($ids[$id]))throw new InvalidArgumentException('Invalid or duplicate catalog reference.');$ids[$id]=true;$p=$c['profile']??[];$profile=[];
            foreach(['artist'=>140,'headline'=>200,'bio'=>6000,'contact'=>254,'website'=>600,'image'=>600,'imageCredit'=>500]as $k=>$max)$profile[$k]=self::text($p[$k]??'',$max);
            $profile['view']=self::choice($p['view']??'artist',['artist','dj','film','photography']);
            if($profile['artist']==='')throw new InvalidArgumentException('Enter an artist name.');
            foreach(['website','image']as $k){if($profile[$k]!==''&&(!filter_var($profile[$k],FILTER_VALIDATE_URL)||parse_url($profile[$k],PHP_URL_SCHEME)!=='https'||parse_url($profile[$k],PHP_URL_USER)||parse_url($profile[$k],PHP_URL_PASS)))throw new InvalidArgumentException('Use a public HTTPS presentation link.');}
            $entries=$c['entries']??[];if(!is_array($entries)||count($entries)>100||($total+=count($entries))>500)throw new InvalidArgumentException('Use up to 100 works per artist and 500 total.');$works=[];$seen=[];
            foreach($entries as $e){if(!is_array($e))throw new InvalidArgumentException('Invalid catalog work.');$w=[];$w['id']=self::text($e['id']??'',80);if(!preg_match('/^[a-zA-Z0-9-]{8,80}$/D',$w['id'])||isset($seen[$w['id']]))throw new InvalidArgumentException('Invalid or duplicate work reference.');$seen[$w['id']]=true;
                foreach(['title'=>200,'version'=>100,'genre'=>100,'credits'=>3000,'masterOwner'=>500,'compositionOwners'=>1000,'beatSource'=>500,'agreementRef'=>1000,'restrictions'=>1500,'sourceLocation'=>1000,'backupDate'=>10,'isrc'=>12,'iswc'=>15,'upc'=>14]as $k=>$max)$w[$k]=self::text($e[$k]??'',$max);
                $w['portfolio']=self::choice($e['portfolio']??'music',['music','film','education','photography']);$w['releaseStatus']=self::choice($e['releaseStatus']??'unreleased',['unreleased','released']);
                foreach(['composition','master','beat']as $k)$w[$k]=self::choice($e[$k]??'review',['review','cleared','restricted','not-applicable']);
                foreach(['bmi','copyright']as $k)$w[$k]=self::choice($e[$k]??'check',['check','yes','no']);
                foreach(['wav','mp3','qualityChecked','creditsChecked','selected']as $k){if(isset($e[$k])&&!is_bool($e[$k]))throw new InvalidArgumentException('Invalid catalog checkbox.');$w[$k]=$e[$k]??false;}
                $v=$e['mediaId']??null;if($v!==null&&$v!==''){if(!is_numeric($v)||(int)$v!=$v||(int)$v<1||!$canEdit((int)$v))throw new DomainException('You cannot attach this media record.');$w['mediaId']=(int)$v;}else $w['mediaId']=null;
                if($w['backupDate']!==''&&(!preg_match('/^\d{4}-\d{2}-\d{2}$/D',$w['backupDate'])||date('Y-m-d',strtotime($w['backupDate']))!==$w['backupDate']))throw new InvalidArgumentException('Enter a valid backup verification date.');
                if($w['isrc']!==''&&!preg_match('/^[A-Z]{2}[A-Z0-9]{3}[0-9]{7}$/D',$w['isrc']))throw new InvalidArgumentException('ISRC must contain 12 characters without separators.');
                if($w['iswc']!==''&&!preg_match('/^T[0-9]{10}$/D',$w['iswc']))throw new InvalidArgumentException('ISWC must be T followed by 10 digits.');
                if($w['upc']!==''&&!preg_match('/^(?:[0-9]{12}|[0-9]{13}|[0-9]{14})$/D',$w['upc']))throw new InvalidArgumentException('Enter an assigned 12–14 digit release code.');
                $works[]=$w;
            }$out[]=['id'=>$id,'profile'=>$profile,'entries'=>$works];
        }return ['catalogs'=>$out];
    }
    static function read(string $dir,int $uid): array {$path=$dir.'/'.$uid.'.php';if(!is_file($path))return ['revision'=>0,'catalogs'=>[]];$d=json_decode(substr((string)file_get_contents($path),strlen(self::GUARD)),true,64,JSON_THROW_ON_ERROR);return $d;}
    static function save(string $dir,int $uid,int $revision,array $data): array {
        if(!is_dir($dir)&&!mkdir($dir,0700,true)&&!is_dir($dir))throw new RuntimeException('Catalog storage unavailable.');chmod($dir,0700);
        $lock=fopen($dir.'/'.$uid.'.lock','c');if(!$lock||!flock($lock,LOCK_EX))throw new RuntimeException('Catalog storage busy.');chmod($dir.'/'.$uid.'.lock',0600);
        try{$old=self::read($dir,$uid);if($old['revision']!==$revision)throw new UnexpectedValueException('Catalog changed in another tab. Reload before saving.');$data['revision']=$revision+1;$data['updatedAt']=gmdate('c');$json=json_encode($data,JSON_THROW_ON_ERROR|JSON_UNESCAPED_SLASHES);if(strlen($json)>900000)throw new InvalidArgumentException('Catalog is too large. Export an archive before adding more works.');$json=self::GUARD.$json;$tmp=tempnam($dir,'catalog-');chmod($tmp,0600);try{if(file_put_contents($tmp,$json)!==strlen($json)||!rename($tmp,$dir.'/'.$uid.'.php'))throw new RuntimeException('Catalog could not be saved.');}finally{if(is_file($tmp))unlink($tmp);}return $data;}finally{flock($lock,LOCK_UN);fclose($lock);}
    }
}
