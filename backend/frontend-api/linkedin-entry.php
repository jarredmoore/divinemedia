<?php
// Browser entry and native LinkedIn callback. Hybridauth owns provider state/token validation.
header('Cache-Control: private, no-store');header('Referrer-Policy: no-referrer');header('X-Content-Type-Options: nosniff');
define('DM_GOOGLE_BROWSER',true);global $global;
$_REQUEST['do_not_login']=1;
$flow=null;
try{
    if(!isset($global['systemRootPath']))require __DIR__.'/../videos/configuration.php';
    require_once $global['systemRootPath'].'objects/user.php';
    require_once $global['systemRootPath'].'vendor/autoload.php';
    require_once __DIR__.'/linkedin-native.php';
    _session_start();
    if(!dm_linkedin_ready())throw new DomainException('LinkedIn sign-in is not configured yet.');
    enforceRateLimit('divine_linkedin_browser',30,60);
    if(isset($_GET['ticket'])){
        $flow=dm_google_store()->read('grant',(string)$_GET['ticket'],time(),true);
        if(($flow['purpose']??'')!=='linkedin-start'||($flow['origin']??'')!=='https://divinemedia.us')throw new DomainException('Start LinkedIn sign-in from Divine Media.');
        // Isolate provider state from an existing native/admin browser session.
        session_write_close();session_id(bin2hex(random_bytes(24)));session_start();$_SESSION=[];
        setcookie(session_name(),session_id(),['path'=>'/','secure'=>true,'httponly'=>true,'samesite'=>'Lax']);
        $_SESSION['dm_linkedin_flow']=$flow;
    }else{$flow=$_SESSION['dm_linkedin_flow']??null;}
    if(!$flow||($flow['deadline']??0)<=time())throw new DomainException('LinkedIn sign-in expired. Start again.');
    $data=AVideoPlugin::getDataObjectIfEnabled('LoginLinkedin');
    $provider=new Hybridauth\Provider\LinkedInOpenID(['callback'=>'https://media.divinemedia.us/objects/login.json.php?type=LinkedIn','keys'=>['id'=>trim($data->id),'secret'=>trim($data->key)],'scope'=>'openid profile email','trustForwarded'=>false]);
    $provider->authenticate();$profile=DivineGoogle::linkedInProfile($provider->getUserProfile());$provider->disconnect();
    $code=dm_google_store()->issue('grant',['purpose'=>'linkedin-complete','flow'=>$flow,'profile'=>$profile],time()+90);
    unset($_SESSION['dm_linkedin_flow']);session_write_close();
    header('Location: https://divinemedia.us/account?'.http_build_query(['oauth_provider'=>'linkedin','oauth_code'=>$code,'oauth_state'=>$flow['state']]),true,303);exit;
}catch(Throwable $e){
    unset($_SESSION['dm_linkedin_flow']);if(session_status()===PHP_SESSION_ACTIVE)session_write_close();
    if(is_array($flow)&&($flow['origin']??'')==='https://divinemedia.us')header('Location: https://divinemedia.us/account?'.http_build_query(['oauth_provider'=>'linkedin','oauth_error'=>'linkedin_cancelled','oauth_state'=>$flow['state']]),true,303);
    else{http_response_code(400);header('Content-Type: text/plain; charset=utf-8');echo 'LinkedIn sign-in could not start. Return to divinemedia.us and try again.';}
    exit;
}
