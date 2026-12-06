<?php
if(!defined('DM_FRONTEND_API')){http_response_code(404);exit;}
dm_require_user();if(!User::isAdmin())dm_error('Administrator access required.',403);
if($method==='GET'){
    $rows=$global['mysqli']->query("SELECT id,title,type,isSuggested,isChannelSuggested FROM videos WHERE status='a' ORDER BY id DESC LIMIT 200");
    if(!$rows)dm_error('Homepage options unavailable.',503);
    $items=[];while($r=$rows->fetch_assoc())$items[]=['id'=>(int)$r['id'],'title'=>dm_text($r['title'],140),'kind'=>dm_text($r['type'],30),'featured'=>!empty($r['isSuggested']),'channelFeatured'=>!empty($r['isChannelSuggested'])];
    dm_reply(['items'=>$items]);
}
$id=dm_id($body['id']??0);$kind=$body['kind']??'';
$columns=['featured'=>'isSuggested','channelFeatured'=>'isChannelSuggested'];
if(!isset($columns[$kind])||!is_bool($body['enabled']??null))dm_error('Choose a valid homepage option.');
$value=$body['enabled']?1:0;
// Native columns only. Publishing status, ownership and media files are never modified here.
$stmt=$global['mysqli']->prepare('UPDATE videos SET '.$columns[$kind]."=? WHERE id=? AND status='a'");
if(!$stmt)dm_error('Homepage option could not be saved.',503);
$stmt->bind_param('ii',$value,$id);if(!$stmt->execute())dm_error('Homepage option could not be saved.');
dm_reply(['message'=>'Homepage option saved.']);
