<?php
if(!defined('DM_FRONTEND_API')){http_response_code(404);exit;}
dm_require_user();require_once __DIR__.'/catalog-core.php';
// Persistent media volume, protected directory and PHP-guarded files. No request-derived owner.
$directory=$root.'videos/.divine-private/catalog';$uid=(int)User::getId();
if($method==='GET')dm_reply(DivineCatalog::read($directory,$uid));
try{
    if(!is_int($body['revision']??null)||$body['revision']<0)throw new InvalidArgumentException('Reload the catalog before saving.');
    $normalized=DivineCatalog::normalize($body,static fn(int $id):bool=>Video::canEdit($id));
    dm_reply(DivineCatalog::save($directory,$uid,$body['revision'],$normalized));
}catch(DomainException $e){dm_error($e->getMessage(),403);}catch(UnexpectedValueException $e){dm_error($e->getMessage(),409);}catch(InvalidArgumentException $e){dm_error($e->getMessage(),422);}
