<?php
if(!defined('DM_FRONTEND_API')){http_response_code(404);exit;}
dm_require_user();if(!User::isAdmin())dm_error('Administrator access required.',403);
require_once __DIR__.'/homepage-order.php';
$orderDirectory=$root.'videos/.divine-private';
if($method==='GET'){
    $rows=$global['mysqli']->query("SELECT id,title,type,isSuggested,isChannelSuggested FROM videos WHERE status='a' ORDER BY id DESC LIMIT 200");
    if(!$rows)dm_error('Homepage options unavailable.',503);
    $items=[];while($r=$rows->fetch_assoc())$items[]=['id'=>(int)$r['id'],'title'=>dm_text($r['title'],140),'kind'=>dm_text($r['type'],30),'featured'=>!empty($r['isSuggested']),'channelFeatured'=>!empty($r['isChannelSuggested'])];
    $playlists=[];$lists=$global['mysqli']->query("SELECT id,name,showOnFirstPage FROM playlists WHERE status='public' ORDER BY id DESC LIMIT 100");while($r=$lists->fetch_assoc())$playlists[]=['id'=>(int)$r['id'],'name'=>dm_text($r['name'],140),'homepage'=>!empty($r['showOnFirstPage'])];
    dm_reply(['playlists'=>$playlists,'items'=>$items,'sliderOrder'=>DivineHomepageOrder::read($orderDirectory)]);
}
if(($body['kind']??'')==='playlist-homepage'){$id=dm_id($body['id']??0);if(!is_bool($body['enabled']??null))dm_error('Choose a homepage setting.');$enabled=$body['enabled']?1:0;$stmt=$global['mysqli']->prepare("UPDATE playlists SET showOnFirstPage=? WHERE id=? AND status='public'");$stmt->bind_param('ii',$enabled,$id);if(!$stmt->execute())dm_error('Playlist setting could not be saved.',503);dm_reply(['message'=>'Public playlist homepage setting saved.']);}
if(($body['kind']??'')==='slider-order'){
    try{
        if(!is_int($body['revision']??null))throw new InvalidArgumentException('Reload slider settings before saving.');
        $ids=DivineHomepageOrder::ids($body['ids']??null);
        $rows=$global['mysqli']->query("SELECT id FROM videos WHERE status='a' AND isSuggested<>0");
        if(!$rows)throw new RuntimeException('Slider titles unavailable.');$eligible=[];while($row=$rows->fetch_assoc())$eligible[(int)$row['id']]=true;
        foreach($ids as $id)if(!isset($eligible[$id]))throw new UnexpectedValueException('Featured titles changed. Reload before saving.');
        $saved=DivineHomepageOrder::save($orderDirectory,$body['revision'],$ids);
        dm_reply(['message'=>'Slider order saved.','sliderOrder'=>$saved]);
    }catch(UnexpectedValueException $e){dm_error($e->getMessage(),409);}catch(InvalidArgumentException $e){dm_error($e->getMessage(),422);}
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
