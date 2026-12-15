<?php
if(!defined('DM_FRONTEND_API')&&!defined('DM_GOOGLE_BROWSER')){http_response_code(404);exit;}
require_once __DIR__.'/google-native.php';
function dm_facebook_ready(): bool {
 global $global;$d=AVideoPlugin::getDataObjectIfEnabled('LoginFacebook');
 return preg_match('/^[0-9]{5,30}$/D',trim((string)($d->id??'')))&&strlen(trim((string)($d->key??'')))>=16&&str_contains((string)file_get_contents($global['systemRootPath'].'objects/login.json.php'),'DM_FACEBOOK_FRONTEND_CALLBACK');
}
