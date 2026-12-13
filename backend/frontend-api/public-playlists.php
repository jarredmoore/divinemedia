<?php
if(!defined('DM_FRONTEND_API')){http_response_code(404);exit;}
require_once $root.'objects/playlist.php';
function dm_public_playlist(array $row): array {
    if(($row['status']??'')!=='public')dm_error('Public playlist unavailable.',404);
    $owner=User::getUserFromID((int)$row['users_id']);
    if(($owner['status']??'')!=='a')dm_error('Public playlist unavailable.',404);
    $id=(int)$row['id'];if(!PlayList::canSee($id,User::getId()))dm_error('Public playlist unavailable.',404);
    $stmt=$GLOBALS['global']['mysqli']->prepare('SELECT p.videos_id FROM playlists_has_videos p JOIN videos v ON v.id=p.videos_id WHERE p.playlists_id=? AND v.status=\'a\' ORDER BY p.`order`,p.videos_id LIMIT 100');
    $stmt->bind_param('i',$id);$stmt->execute();$members=$stmt->get_result()->fetch_all(MYSQLI_ASSOC);$stmt->close();$items=[];
    foreach($members as $member){$video=Video::getVideo((int)$member['videos_id'],Video::SORT_TYPE_VIEWABLE,false,false,false,true);if(!$video||($video['status']??'')!=='a'||!User::canWatchVideoWithAds((int)$member['videos_id'],null,true))continue;$items[]=dm_item($video);}
    return ['id'=>$id,'name'=>html_entity_decode(dm_text($row['name']??'',140),ENT_QUOTES,'UTF-8'),'visibility'=>'public','ownerId'=>(int)$row['users_id'],'homepage'=>!empty($row['showOnFirstPage']),'modified'=>dm_text($row['modified']??'',40),'href'=>'/playlists/'.$id,'items'=>$items,'cover'=>$items[0]['img']??'/placeholder.svg'];
}
function dm_public_playlists(int $owner=0,bool $homepage=false): array {
    $sql="SELECT id,name,users_id,status,showOnFirstPage,modified FROM playlists WHERE status='public'";
    if($owner)$sql.=' AND users_id='.(int)$owner;if($homepage)$sql.=' AND showOnFirstPage<>0';$sql.=' ORDER BY showOnFirstPage DESC,modified DESC,id DESC LIMIT 20';
    $rows=$GLOBALS['global']['mysqli']->query($sql);$out=[];while($r=$rows->fetch_assoc()){if((User::getUserFromID((int)$r['users_id'])['status']??'')!=='a'||!PlayList::canSee((int)$r['id'],User::getId()))continue;$out[]=dm_public_playlist($r);}return $out;
}
if($action==='public-playlist'){
    $id=dm_id($query['id']??0);$stmt=$global['mysqli']->prepare("SELECT id,name,users_id,status,showOnFirstPage,modified FROM playlists WHERE id=? AND status='public'");$stmt->bind_param('i',$id);$stmt->execute();$r=$stmt->get_result()->fetch_assoc();$stmt->close();if(!$r)dm_error('Public playlist unavailable.',404);dm_reply(dm_public_playlist($r));
}
