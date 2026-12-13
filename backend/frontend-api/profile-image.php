<?php
if(!defined('DM_FRONTEND_API')){http_response_code(404);exit;}
$actor=dm_require_user();require_once __DIR__.'/profile-image-core.php';
$file=$_FILES['file_data']??null;
if(!$file||$file['error']!==UPLOAD_ERR_OK||!is_uploaded_file($file['tmp_name']))dm_error('Choose a profile image to upload.',422);
if($file['size']>2*1024*1024)dm_error('The prepared upload exceeds 2 MB. Choose the image again to resize it.',413);
try{$saved=DivineProfileImage::save($root,$global['mysqli'],$actor,(string)($body['kind']??''),(string)file_get_contents($file['tmp_name']));$user=dm_user();$user['publicProfile'][$saved['field']]=$saved['url'];dm_reply(['message'=>'Profile image saved.','field'=>$saved['field'],'url'=>$saved['url'],'user'=>$user]);}catch(InvalidArgumentException $e){dm_error($e->getMessage(),422);}catch(Throwable $e){dm_error('The profile image could not be saved. Try again; your existing image is retained.',503);}
