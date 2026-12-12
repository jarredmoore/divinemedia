<?php
if(!defined('DM_FRONTEND_API')){http_response_code(404);exit;}
require_once __DIR__.'/timed-text-core.php';$id=dm_id(($method==='POST'?$body['id']??0:$query['id']??0));dm_video($id);$dir=$root.'videos/.divine-private/timed-text';
if($method==='POST'){dm_require_user();if(!Video::canEdit($id))dm_error('Media editing permission required.',403);try{$d=DivineTimedText::save($dir,$id,(int)($body['revision']??-1),is_array($body['tracks']??null)?$body['tracks']:[]);dm_reply($d+['message'=>'Timed text saved. It follows this media’s access settings.']);}catch(DomainException $e){dm_error($e->getMessage(),409);}catch(InvalidArgumentException $e){dm_error($e->getMessage());}}
dm_reply(DivineTimedText::read($dir.'/'.$id.'.php'));
