<?php
final class DivineProfileImage {
    public static function normalize(string $bytes,string $kind): string {
        if(!in_array($kind,['avatar','cover'],true))throw new InvalidArgumentException('Choose avatar or cover.');
        if(strlen($bytes)>6*1024*1024)throw new InvalidArgumentException('The prepared image is too large. Choose a smaller image.');
        $info=@getimagesizefromstring($bytes);
        if(!$info||!in_array($info['mime'],['image/jpeg','image/png','image/webp','image/gif'],true))throw new InvalidArgumentException('Choose a JPG, PNG, WebP or GIF image.');
        if($info[0]<1||$info[1]<1||$info[0]*$info[1]>12000000)throw new InvalidArgumentException('The prepared image exceeds 12 megapixels.');
        $image=@imagecreatefromstring($bytes);if(!$image)throw new InvalidArgumentException('This image could not be decoded.');
        $scale=min(1,($kind==='avatar'?1024:2560)/max($info[0],$info[1]));$width=max(1,(int)round($info[0]*$scale));$height=max(1,(int)round($info[1]*$scale));$out=imagecreatetruecolor($width,$height);imagefill($out,0,0,imagecolorallocate($out,7,8,11));imagecopyresampled($out,$image,0,0,0,0,$width,$height,$info[0],$info[1]);imagedestroy($image);imageinterlace($out,true);
        ob_start();$ok=imagejpeg($out,null,91);$result=ob_get_clean();imagedestroy($out);if(!$ok||!$result)throw new RuntimeException('The display image could not be prepared.');return $result;
    }
    public static function save(string $root,$db,int $actor,string $kind,string $bytes): array {
        if($actor<1)throw new DomainException('Sign in to upload a profile image.');
        $jpeg=self::normalize($bytes,$kind);$column=$kind==='avatar'?'photoURL':'backgroundURL';$directory=rtrim($root,'/').'/videos/userPhoto/';if(!is_dir($directory)&&!mkdir($directory,0755,true))throw new RuntimeException('Profile image storage could not be created.');if(!is_writable($directory))throw new RuntimeException('Profile image storage is not writable.');
        $relative='videos/userPhoto/creator-'.$actor.'-'.$kind.'-'.substr(hash('sha256',$jpeg),0,20).'.jpg';$target=rtrim($root,'/').'/'.$relative;$new=!is_file($target);
        if($new){$temporary=tempnam($directory,'.profile-');if(!$temporary||file_put_contents($temporary,$jpeg)!==strlen($jpeg)){if($temporary)@unlink($temporary);throw new RuntimeException('The profile image could not be written.');}chmod($temporary,0644);if(!rename($temporary,$target)){@unlink($temporary);throw new RuntimeException('The profile image could not be stored.');}}
        try{$statement=$db->prepare('UPDATE users SET `'.$column.'`=?,modified=NOW() WHERE id=?');if(!$statement)throw new RuntimeException('The profile could not be saved.');$statement->bind_param('si',$relative,$actor);if(!$statement->execute())throw new RuntimeException('The profile could not be saved.');$statement->close();}catch(Throwable $e){if($new)@unlink($target);throw $e;}
        return ['field'=>$column,'path'=>$relative,'url'=>'https://media.divinemedia.us/'.$relative];
    }
}
