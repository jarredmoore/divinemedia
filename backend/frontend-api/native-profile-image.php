<?php
// Native account cropper compatibility; both native and frontend saves share one pipeline.
header('Content-Type: application/json');
global $global;if(!isset($global['systemRootPath']))require __DIR__.'/../videos/configuration.php';
require_once $global['systemRootPath'].'objects/user.php';require_once $global['systemRootPath'].'objects/functions.php';
if(!User::isLogged()){http_response_code(401);echo json_encode(['status'=>'error','msg'=>'Sign in to save your profile image.']);exit;}
forbidIfIsUntrustedRequest(basename($_SERVER['SCRIPT_FILENAME']??'', '.php'));
$origin=$_SERVER['HTTP_ORIGIN']??'';if($origin!==''&&rtrim($origin,'/')!==rtrim($global['webSiteRootURL'],'/')){http_response_code(403);echo json_encode(['status'=>'error','msg'=>'The image request origin was rejected.']);exit;}
require_once $global['systemRootPath'].'divine-api/profile-image-core.php';
try{$error='';$bytes=getValidatedImageBinaryFromBase64($_POST['imgBase64']??'',6*1024*1024,$error);if(!$bytes)throw new InvalidArgumentException($error?:'Choose a valid image.');$kind=basename($_SERVER['SCRIPT_FILENAME']??'')==='userSavePhoto.php'?'avatar':'cover';$saved=DivineProfileImage::save($global['systemRootPath'],$global['mysqli'],(int)User::getId(),$kind,$bytes);User::deleteOGImage(User::getId());User::updateSessionInfo();clearCache(true);echo json_encode(['status'=>'success','error'=>false,'url'=>$saved['url']]);}catch(InvalidArgumentException $e){http_response_code(422);echo json_encode(['status'=>'error','msg'=>$e->getMessage(),'message'=>$e->getMessage()]);}catch(Throwable $e){http_response_code(503);echo json_encode(['status'=>'error','msg'=>'The image could not be saved. Your existing image is retained.']);}
