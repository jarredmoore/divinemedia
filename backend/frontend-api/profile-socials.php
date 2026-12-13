<?php
if(!defined('DM_FRONTEND_API')){http_response_code(404);exit;}
function dm_profile_social_fields(): array {return ['website','facebook','youtube','instagram','linkedin','tiktok','twitter','whatsapp','threads','vimeo','patreon','pinterest','reddit','telegram'];}
function dm_profile_socials(array $row): array {
    $out=[];if(empty($row['id'])||!method_exists('User','getSocialMediaURL'))return $out;
    foreach(dm_profile_social_fields() as $key){$url=dm_profile_url(User::getSocialMediaURL($key,(int)$row['id']));if($url!=='')$out[$key]=$url;}return $out;
}
function dm_profile_social_options(string $encoded,array $updates): string {
    $bytes=base64_decode($encoded,true);$options=$encoded===''?[]:($bytes===false?false:@unserialize($bytes,['allowed_classes'=>false]));
    if(!is_array($options))throw new InvalidArgumentException('Native social settings could not be read.');
    $safe=function($value)use(&$safe){if(is_object($value)||is_resource($value))return false;if(is_array($value))foreach($value as $child)if(!$safe($child))return false;return true;};if(!$safe($options))throw new InvalidArgumentException('Native social settings require review before editing.');
    foreach($updates as $key=>$url){if(!in_array($key,dm_profile_social_fields(),true)||($url!==''&&dm_profile_url($url)===''))throw new InvalidArgumentException('Use a valid public HTTPS social link.');$options[$key]=$url;}
    return base64_encode(serialize($options));
}
