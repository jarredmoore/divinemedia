<?php
if(!defined('DM_FRONTEND_API')){http_response_code(404);exit;}
if($action==='profile-image'){require __DIR__.'/profile-image.php';}
if($action==='timed-text'){require __DIR__.'/timed-text.php';}
if($action==='managed-creators'){require __DIR__.'/managed-creators.php';}
if($action==='creator-catalog'){require __DIR__.'/catalog.php';}
if($action==='homepage'){require __DIR__.'/homepage.php';}
if($action==='reaction'){
    $id=dm_id($body['video']??0);dm_video($id);$value=(int)($body['value']??0);
    if(!in_array($value,[-1,0,1],true)){dm_error('Invalid reaction.');}
    require_once $root.'objects/like.php';new Like($value,$id);$likes=Video::getVideoLikes($id,true);
    dm_reply(['likes'=>(int)$likes->likes,'dislikes'=>(int)$likes->dislikes,'reaction'=>(int)$likes->myVote]);
}
if($action==='comment'){
    require_once $root.'objects/comment.php';
    if(!User::canComment()){dm_error('Commenting is not available for this account.',403);}
    if(!empty($body['remove'])){
        $id=dm_id($body['id']??0);if(!Comment::userCanEditComment($id)){dm_error('Comment access denied.',403);}
        $row=Comment::getComment($id);dm_video((int)$row['videos_id']);$c=new Comment('',0,$id);
        if(!$c->delete()){dm_error('Comment could not be removed.');}dm_reply(['message'=>'Comment removed.']);
    }
    $video=dm_id($body['video']??0);dm_video($video);$text=dm_text($body['text']??'',4000);if($text===''){dm_error('Enter your comment.');}
    $result=dm_native('objects/commentAddNew.json.php',['video'=>$video,'comment'=>$text,'comments_id'=>0]);
    if(empty($result['comments_id'])){dm_error('The comment could not be saved.');}dm_reply(['id'=>(int)$result['comments_id'],'message'=>'Comment submitted.']);
}
if(in_array($action,['playlist','playlist-item','library'],true)){
    require_once $root.'objects/playlist.php';AVideoPlugin::loadPlugin('PlayLists');
    if($action==='playlist'){
        $id=empty($body['id'])?0:dm_id($body['id']);$p=$id?dm_playlist($id):new PlayList(0);
        if(!empty($body['remove'])){if(!$id||!$p->delete()){dm_error('Playlist could not be deleted.');}dm_reply(['message'=>'Playlist deleted.']);}
        $name=dm_text($body['name']??'',100);$status=(string)($body['status']??'private');
        if($name===''||!in_array($status,['private','public','unlisted'],true)){dm_error('Enter a playlist name and visibility.');}
        $p->setName($name);$p->setStatus($status);$p->setUsers_id(User::getId());$id=$p->save();
        if(!$id){dm_error('Playlist could not be saved.');}dm_reply(['id'=>(int)$id,'message'=>'Playlist saved.']);
    }
    $video=dm_id($body['video']??0);dm_video($video);
    if($action==='library'){
        $id=($body['kind']??'')==='favorites'?PlayList::getFavoriteIdFromUser(User::getId()):PlayList::getWatchLaterIdFromUser(User::getId());
        $special=PlayList::getUserSpecialPlaylist(User::getId(),($body['kind']??'')==='favorites'?'favorite':'watch_later');
        $p=dm_playlist((int)($special['id']??$id));$add=!array_key_exists('add',$body)||$body['add']===true;
    }else{$p=dm_playlist(dm_id($body['playlist']??0));$add=($body['add']??false)===true;}
    if(!$p->addVideo($video,$add)){dm_error('Playlist could not be updated.');}dm_reply(['message'=>'Playlist updated.']);
}
if($action==='profile'){
    $name=dm_text($body['name']??'',100);if($name==='')dm_error('Enter your display name.');
    // Update only whitelisted public columns, never identity, credentials or permissions.
    $fields=['name'=>$name];
    if(array_key_exists('about',$body))$fields['about']=dm_text($body['about'],4000);
    foreach(['photoURL','backgroundURL','donationLink'] as $field){if(array_key_exists($field,$body)){$value=trim(is_string($body[$field])?$body[$field]:'');if($value!==''&&dm_profile_url($value)==='')dm_error('Use a valid public HTTPS URL for profile images and support links.');$path=parse_url($value,PHP_URL_PATH)??'';if(in_array($field,['photoURL','backgroundURL'],true)&&parse_url($value,PHP_URL_HOST)==='media.divinemedia.us'&&str_starts_with($path,'/videos/userPhoto/')&&!str_contains($path,'..'))$value=ltrim($path,'/');$fields[$field]=$value;}}
    $socialUpdates=[];foreach(dm_profile_social_fields() as $social){if(array_key_exists('social_'.$social,$body)){$url=trim(is_string($body['social_'.$social])?$body['social_'.$social]:'');if($url!==''&&dm_profile_url($url)==='')dm_error('Use a valid public HTTPS social link.');$socialUpdates[$social]=$url;}}
    $socialOriginal=null;if($socialUpdates){$actor=(int)User::getId();$read=$global['mysqli']->prepare('SELECT externalOptions FROM users WHERE id=?');$read->bind_param('i',$actor);$read->execute();$old=$read->get_result()->fetch_assoc();$read->close();$socialOriginal=(string)($old['externalOptions']??'');try{$fields['externalOptions']=dm_profile_social_options((string)($old['externalOptions']??''),$socialUpdates);}catch(InvalidArgumentException $e){dm_error($e->getMessage(),422);}}
    $columns=implode(',',array_map(fn($key)=>'`'.$key.'`=?',array_keys($fields)));
    $stmt=$global['mysqli']->prepare('UPDATE users SET '.$columns.' WHERE id=?'.($socialOriginal!==null?" AND COALESCE(externalOptions,'')=?":''));
    if(!$stmt)dm_error('Profile could not be saved.',503);
    $values=array_values($fields);$values[]=(int)User::getId();$types=str_repeat('s',count($fields)).'i';if($socialOriginal!==null){$values[]=$socialOriginal;$types.='s';}
    $stmt->bind_param($types,...$values);if(!$stmt->execute())dm_error('Profile could not be saved.');if($socialOriginal!==null&&$fields['externalOptions']!==$socialOriginal&&$stmt->affected_rows===0)dm_error('Social settings changed in another tab. Refresh before saving.',409);
    dm_reply(['message'=>'Profile saved.']);
}
if($action==='studio-save'){
    if(!User::canStream()){dm_error('Streaming permission required.',403);}
    AVideoPlugin::loadPluginIfEnabled('Live');require_once $root.'plugin/Live/Objects/LiveTransmition.php';
    $title=dm_text($body['title']??'',140);if($title===''){dm_error('Enter a broadcast title.');}
    $row=LiveTransmition::createTransmitionIfNeed(User::getId());$live=new LiveTransmition($row['id']);
    $live->setTitle($title);$live->setPublic(($body['visibility']??'')==='public'?1:0);
    if(!$live->save()){dm_error('Broadcast settings could not be saved.');}dm_reply(['message'=>'Broadcast settings saved.']);
}
if(in_array($action,['upload-init','upload-chunk','upload-cancel','creator-video','encoder-action'],true)){require __DIR__.'/creator.php';}
if($action==='notification-read'){require __DIR__.'/notifications.php';}

if($action==='follow'){
    $target=dm_id($body['userId']??0);
    if($target===(int)User::getId()){dm_error('You cannot follow your own channel.');}
    $u=User::getUserFromID($target);if(empty($u)||($u['status']??'')!=='a'){dm_error('Channel unavailable.',404);}
    $result=dm_native('objects/subscribe.json.php',['user_id'=>$target]);
    dm_reply(['following'=>($result['subscribe']??'')==='a','message'=>'Channel follow updated.']);
}
if($action==='playlist-order'){
    require_once $root.'objects/playlist.php';
    $p=dm_playlist(dm_id($body['playlist']??0));$ids=$body['ids']??null;
    if(!is_array($ids)||!$ids||count($ids)>100){dm_error('Invalid playlist order.');}
    $ids=array_map('dm_id',$ids);$existing=array_map('intval',PlayList::getVideosIdFromPlaylist($p->getId()));$sorted=$ids;sort($sorted);sort($existing);
    if($sorted!==$existing){dm_error('The playlist changed. Refresh before reordering.',409);}
    dm_native('objects/playlistSort.php',['playlist_id'=>$p->getId(),'list'=>$ids]);
    dm_reply(['message'=>'Playlist order saved.']);
}

if(in_array($action,['embed-preview','embed-add'],true)){require __DIR__.'/embeds.php';}

if($action==='creator-thumbnail'){require __DIR__.'/creator-details.php';}

if(in_array($action,['link-preview','link-import'],true)){require __DIR__.'/link-actions.php';}
