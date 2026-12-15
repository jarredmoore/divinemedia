<?php
if(!defined('DM_FRONTEND_API')){http_response_code(404);exit;}
require_once __DIR__.'/linkedin-native.php';
if($action==='linkedin-start'){
    if($frontendOrigin!=='https://divinemedia.us'||!dm_linkedin_ready())dm_error('LinkedIn sign-in is not configured yet.',503);
    $state=bin2hex(random_bytes(32));$flow=['purpose'=>'linkedin-start','origin'=>$frontendOrigin,'state'=>$state,'sessionProof'=>hash('sha256',session_id()),'csrfProof'=>hash('sha256',$csrf),'actor'=>User::isLogged()?(int)User::getId():0,'deadline'=>time()+600];
    $ticket=dm_google_store()->issue('grant',$flow,time()+600);
    dm_reply(['url'=>'https://media.divinemedia.us/divine-api/linkedin-entry.php?ticket='.$ticket,'state'=>$state]);
}
if($action==='linkedin-finish'){
    try{$grant=dm_google_store()->read('grant',(string)($body['code']??''),time(),true);if(($grant['purpose']??'')!=='linkedin-complete')throw new DomainException('Invalid sign-in response.');$flow=$grant['flow'];DivineGoogle::assertFlow($flow,session_id(),$csrf,User::isLogged()?(int)User::getId():0,(string)($body['state']??''));$id=dm_oauth_actor($grant['profile'],(int)$flow['actor'],'LinkedIn');$user=new User($id);if($user->login(true)!==User::USER_LOGGED)throw new DomainException('This account could not sign in. Check its activation status.');_session_start();$_SESSION['dm_frontend_csrf']=bin2hex(random_bytes(32));dm_reply(['user'=>dm_user(),'csrf'=>$_SESSION['dm_frontend_csrf'],'message'=>(int)$flow['actor']>0?'LinkedIn connected.':'Signed in with LinkedIn.']);}catch(DomainException $e){dm_error($e->getMessage(),403);}catch(Throwable $e){dm_error('LinkedIn sign-in could not finish. Start again from Divine Media.',400);}
}
