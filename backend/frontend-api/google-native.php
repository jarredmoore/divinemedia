<?php
if(!defined('DM_FRONTEND_API')&&!defined('DM_GOOGLE_BROWSER')){http_response_code(404);exit;}
require_once __DIR__.'/google-core.php';
function dm_google_ready(): bool {
    global $global;
    $data=AVideoPlugin::getDataObjectIfEnabled('LoginGoogle');
    return preg_match('/^[A-Za-z0-9._-]+\.apps\.googleusercontent\.com$/D',trim((string)($data->id??'')))&&strlen(trim((string)($data->key??'')))>=8&&str_contains((string)file_get_contents($global['systemRootPath'].'objects/login.json.php'),'DM_GOOGLE_FRONTEND_CALLBACK');
}
function dm_google_store(): DivineDeliveryStore {
    global $global;require_once $global['systemRootPath'].'divine-delivery/core.php';
    $store=new DivineDeliveryStore('/var/www/tmp/divine-google');$store->collect(time());return $store;
}
function dm_google_actor(array $profile,int $actor): int {
    return dm_oauth_actor($profile,$actor,'Google');
}
function dm_oauth_actor(array $profile,int $actor,string $provider): int {
    global $global;
    if(!in_array($provider,['Google','Facebook','LinkedIn'],true))throw new DomainException('Unsupported identity provider.');
    $slug=strtolower($provider);
    $identities=new DivineGoogleIdentities($global['systemRootPath'].'videos/.divine-private/'.$slug.'-identities',$provider);
    return $identities->resolve($profile,$actor,function($email)use($global){$s=$global['mysqli']->prepare('SELECT id FROM users WHERE LOWER(email)=LOWER(?) OR user=? LIMIT 1');$s->bind_param('ss',$email,$email);$s->execute();$found=(bool)$s->get_result()->fetch_assoc();$s->close();return $found;},function($p)use($provider){
        global $global,$advancedCustomUser;
        // An INSERT-only native model prevents a username race from selecting an existing account.
        $username=$provider.'_'.substr(hash('sha256',$p['subject']),0,32);
        if(User::userExists($username))throw new DomainException('Use password recovery to connect the existing account.');
        $user=new User(0,$username,encryptPassword(bin2hex(random_bytes(32))));$user->setEmail($p['email']);$user->setName($p['name']);$user->setPhotoURL($p['photo']);$user->setIsAdmin(false);$user->setEmailVerified(1);
        $previous=$global['emailVerified']??null;$global['emailVerified']=1;
        try{$id=$user->save();}finally{if($previous===null)unset($global['emailVerified']);else $global['emailVerified']=$previous;}
        if($id&&!empty($advancedCustomUser->userDefaultUserGroup->value))UserGroups::updateUserGroups($id,[$advancedCustomUser->userDefaultUserGroup->value],true);
        return $id;
    },function($id)use($global){$s=$global['mysqli']->prepare('SELECT status FROM users WHERE id=?');$s->bind_param('i',$id);$s->execute();$row=$s->get_result()->fetch_assoc();$s->close();return ($row['status']??'')==='a';});
}
