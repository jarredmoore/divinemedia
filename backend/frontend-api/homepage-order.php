<?php
// Supplemental presentation order only. Native Featured flags and visibility remain authoritative.
final class DivineHomepageOrder {
    const GUARD="<?php http_response_code(404); exit; ?>\n";
    static function ids($ids): array {
        if(!is_array($ids)||!array_is_list($ids)||count($ids)>500)throw new InvalidArgumentException('Choose up to 500 slider titles.');
        $seen=[];foreach($ids as $id){if(!is_int($id)||$id<1||isset($seen[$id]))throw new InvalidArgumentException('Invalid or duplicate slider title.');$seen[$id]=true;}return $ids;
    }
    static function read(string $dir): array {
        $file=$dir.'/spotlight-order.php';if(!is_file($file))return ['revision'=>0,'ids'=>[]];
        $raw=(string)file_get_contents($file);if(!str_starts_with($raw,self::GUARD))throw new RuntimeException('Slider settings unavailable.');
        $data=json_decode(substr($raw,strlen(self::GUARD)),true,16,JSON_THROW_ON_ERROR);self::ids($data['ids']??null);
        if(!is_int($data['revision']??null)||$data['revision']<0)throw new RuntimeException('Slider settings unavailable.');return $data;
    }
    static function save(string $dir,int $revision,array $ids): array {
        $ids=self::ids($ids);if($revision<0)throw new InvalidArgumentException('Reload slider settings.');
        if(!is_dir($dir)&&!mkdir($dir,0700,true)&&!is_dir($dir))throw new RuntimeException('Slider storage unavailable.');
        $lock=fopen($dir.'/spotlight-order.lock','c');if(!$lock||!flock($lock,LOCK_EX))throw new RuntimeException('Slider settings busy.');chmod($dir.'/spotlight-order.lock',0600);
        try{$old=self::read($dir);if($old['revision']!==$revision)throw new UnexpectedValueException('Slider order changed in another tab. Reload before saving.');
            $data=['revision'=>$revision+1,'ids'=>$ids];$raw=self::GUARD.json_encode($data,JSON_THROW_ON_ERROR);$tmp=tempnam($dir,'spotlight-');chmod($tmp,0600);
            try{if(file_put_contents($tmp,$raw)!==strlen($raw)||!rename($tmp,$dir.'/spotlight-order.php'))throw new RuntimeException('Slider order could not be saved.');}finally{if(is_file($tmp))unlink($tmp);}return $data;
        }finally{flock($lock,LOCK_UN);fclose($lock);}
    }
}
