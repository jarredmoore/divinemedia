<?php
// Browser entry and native Google callback. Hybridauth owns provider state/token validation.
header('Cache-Control: private, no-store');header('Referrer-Policy: no-referrer');header('X-Content-Type-Options: nosniff');
define('DM_GOOGLE_BROWSER',true);global $global;
$_REQUEST['do_not_login']=1;
$flow=null;
try{
    if(!isset($global['systemRootPath']))require __DIR__.'/../videos/configuration.php';
    require_once $global['systemRootPath'].'objects/user.php';
    require_once $global['systemRootPath'].'vendor/autoload.php';
    require_once __DIR__.'/google-native.php';
    _session_start();
    if(!dm_google_ready())throw new DomainException('Google sign-in is not configured yet.');
    enforceRateLimit('divine_google_browser',30,60);
    if(isset($_GET['ticket'])){
        $flow=dm_google_store()->read('grant',(string)$_GET['ticket'],time(),true);
        if(($flow['purpose']??'')!=='google-start'||($flow['origin']??'')!=='https://divinemedia.us')throw new DomainException('Start Google sign-in from Divine Media.');
        // Isolate provider state from an existing native/admin browser session.
        session_write_close();session_id(bin2hex(random_bytes(24)));session_start();$_SESSION=[];
        setcookie(session_name(),session_id(),['path'=>'/','secure'=>true,'httponly'=>true,'samesite'=>'Lax']);
        $_SESSION['dm_google_flow']=$flow;
    }else{$flow=$_SESSION['dm_google_flow']??null;}
    if(!$flow||($flow['deadline']??0)<=time())throw new DomainException('Google sign-in expired. Start again.');
    $data=AVideoPlugin::getDataObjectIfEnabled('LoginGoogle');
    $auth=new Hybridauth\Hybridauth(['callback'=>'https://media.divinemedia.us/objects/login.json.php?type=Google','providers'=>['Google'=>['enabled'=>true,'keys'=>['id'=>trim($data->id),'secret'=>trim($data->key)],'scope'=>'openid email profile','trustForwarded'=>false]]]);
    $provider=$auth->authenticate('Google');$profile=DivineGoogle::profile($provider->getUserProfile());$provider->disconnect();
    $code=dm_google_store()->issue('grant',['purpose'=>'google-complete','flow'=>$flow,'profile'=>$profile],time()+90);
    unset($_SESSION['dm_google_flow']);session_write_close();
    header('Location: https://divinemedia.us/account?'.http_build_query(['oauth_code'=>$code,'oauth_state'=>$flow['state']]),true,303);exit;
}catch(Throwable $e){
    unset($_SESSION['dm_google_flow']);if(session_status()===PHP_SESSION_ACTIVE)session_write_close();
    if(is_array($flow)&&($flow['origin']??'')==='https://divinemedia.us')header('Location: https://divinemedia.us/account?'.http_build_query(['oauth_error'=>'google_cancelled','oauth_state'=>$flow['state']]),true,303);
    else{http_response_code(400);header('Content-Type: text/plain; charset=utf-8');echo 'Google sign-in could not start. Return to divinemedia.us and try again.';}
    exit;
}
