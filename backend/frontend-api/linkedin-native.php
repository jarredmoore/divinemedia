<?php
if(!defined('DM_FRONTEND_API')&&!defined('DM_GOOGLE_BROWSER')){http_response_code(404);exit;}
require_once __DIR__.'/google-native.php';
function dm_linkedin_ready(): bool {
 global $global;$d=AVideoPlugin::getDataObjectIfEnabled('LoginLinkedin');
 return preg_match('/^[A-Za-z0-9_-]{5,128}$/D',trim((string)($d->id??'')))&&strlen(trim((string)($d->key??'')))>=16&&str_contains((string)file_get_contents($global['systemRootPath'].'objects/login.json.php'),'DM_LINKEDIN_FRONTEND_CALLBACK');
}
