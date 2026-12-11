<?php
final class DivineGraphMailer extends \PHPMailer\PHPMailer\PHPMailer {
    private string $credentialPath;
    public function __construct(string $path){parent::__construct(false);$this->credentialPath=$path;}
    private function credentials(): array {
        $lock=fopen($this->credentialPath.'.lock','c');if(!$lock||!flock($lock,LOCK_EX))throw new RuntimeException('Mail authorization unavailable.');@chmod($this->credentialPath.'.lock',0600);
        try{
            $guard="<?php http_response_code(404); exit; ?>\n";$raw=file_get_contents($this->credentialPath);if(!str_starts_with($raw,$guard))throw new RuntimeException('Mail authorization unavailable.');$d=json_decode(substr($raw,strlen($guard)),true);
            foreach(['tenantId','clientId'] as $k)if(!preg_match('/^[a-f0-9-]{36}$/i',$d[$k]??''))throw new RuntimeException('Invalid mail configuration.');
            if(!filter_var($d['email']??'',FILTER_VALIDATE_EMAIL))throw new RuntimeException('Invalid mail identity.');
            if(($d['expiresAt']??0)<time()+120){
                $c=curl_init('https://login.microsoftonline.com/'.$d['tenantId'].'/oauth2/v2.0/token');curl_setopt_array($c,[CURLOPT_POST=>true,CURLOPT_POSTFIELDS=>http_build_query(['client_id'=>$d['clientId'],'grant_type'=>'refresh_token','refresh_token'=>$d['refreshToken'],'scope'=>'https://graph.microsoft.com/Mail.Send offline_access']),CURLOPT_RETURNTRANSFER=>true,CURLOPT_CONNECTTIMEOUT=>5,CURLOPT_TIMEOUT=>15,CURLOPT_FOLLOWLOCATION=>false]);$r=curl_exec($c);$status=curl_getinfo($c,CURLINFO_RESPONSE_CODE);$token=json_decode((string)$r,true);
                if($status!==200||empty($token['access_token']))throw new RuntimeException('Microsoft mail authorization needs renewal.');
                $d['accessToken']=$token['access_token'];$d['refreshToken']=$token['refresh_token']??$d['refreshToken'];$d['expiresAt']=time()+(int)$token['expires_in'];$temp=$this->credentialPath.'.'.bin2hex(random_bytes(6));if(file_put_contents($temp,$guard.json_encode($d))===false)throw new RuntimeException('Mail authorization update failed.');chmod($temp,0600);rename($temp,$this->credentialPath);
            }
            return $d;
        }finally{flock($lock,LOCK_UN);fclose($lock);}
    }
    public function send(){
        try{
            $d=$this->credentials();$this->setFrom($d['email'],$this->FromName?:'Divine Media',false);
            if(!$this->preSend())return false;$mime=$this->getSentMIMEMessage();if(strlen($mime)>3*1024*1024)throw new RuntimeException('Message requires a separate delivery workflow.');
            $c=curl_init('https://graph.microsoft.com/v1.0/me/sendMail');curl_setopt_array($c,[CURLOPT_POST=>true,CURLOPT_HTTPHEADER=>['Authorization: Bearer '.$d['accessToken'],'Content-Type: text/plain'],CURLOPT_POSTFIELDS=>base64_encode($mime),CURLOPT_RETURNTRANSFER=>true,CURLOPT_CONNECTTIMEOUT=>5,CURLOPT_TIMEOUT=>20,CURLOPT_FOLLOWLOCATION=>false]);curl_exec($c);$status=curl_getinfo($c,CURLINFO_RESPONSE_CODE);
            if($status!==202)throw new RuntimeException('Microsoft did not accept the message.');return true;
        }catch(\Throwable $e){$this->ErrorInfo='Microsoft 365 mail delivery is unavailable. Check the mail connection.';error_log('Divine Microsoft Graph mail failed: '.get_class($e));return false;}
    }
}
