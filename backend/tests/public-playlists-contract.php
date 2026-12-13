<?php
const DM_FRONTEND_API=true;
require __DIR__.'/../frontend-api/native.php';
function dm_error($message,$status=400){throw new RuntimeException($message,$status);}
class User{static function getId(){return 0;}static function getUserFromID($id){return ['status'=>$id===1?'a':'i','channelName'=>'Creator'];}static function canWatchVideoWithAds($id,$unused,$public){return $id!==4;}}
class PlayList{static function canSee($id,$user){return $id!==9;}}
class AVideoPlugin{static function loadPluginIfEnabled($name){return false;}}
class Video{const SORT_TYPE_VIEWABLE='viewable',STATUS_INACTIVE='i';static function canEdit($id){return false;}static function getFirstSource($file){return [];}static function getPoster($id){return 'https://media.divinemedia.us/videos/cover.jpg';}static function getVideo($id,...$args){return ['id'=>$id,'users_id'=>1,'title'=>'Public title','status'=>[1=>'a',2=>'i',3=>'u',4=>'a'][$id]];}}
class Result{function fetch_all($mode){return array_map(fn($id)=>['videos_id'=>$id],[1,2,3,4]);}}
class Statement{function bind_param($types,&...$values){}function execute(){}function get_result(){return new Result();}function close(){}}
class DB{function prepare($sql){return new Statement();}}
// Only this contract substitutes record serialization; source permissions are checked first.
// The native serializer itself is covered by its existing permission contracts.
$root=sys_get_temp_dir().'/dm-playlist-contract-'.bin2hex(random_bytes(4)).'/';mkdir($root.'objects',0700,true);file_put_contents($root.'objects/playlist.php','<?php');
$action='contract';$global=['mysqli'=>new DB()];
// dm_item calls native globals for real records, so exercise denial paths without touching them.
try{require __DIR__.'/../frontend-api/public-playlists.php';foreach([['id'=>1,'users_id'=>1,'status'=>'private'],['id'=>1,'users_id'=>1,'status'=>'unlisted'],['id'=>1,'users_id'=>2,'status'=>'public'],['id'=>9,'users_id'=>1,'status'=>'public']] as $row){try{dm_public_playlist($row);throw new LogicException('Private or unavailable playlist accepted');}catch(RuntimeException $e){if($e->getCode()!==404)throw $e;}}$list=dm_public_playlist(['id'=>7,'users_id'=>1,'status'=>'public','name'=>'Public collection','showOnFirstPage'=>1]);if(array_column($list['items'],'id')!==[1]||!$list['homepage'])throw new LogicException('Private, unlisted or denied member leaked');echo "Public playlist status, owner, native access, and draft/unlisted/member filtering: PASS\n";}finally{unlink($root.'objects/playlist.php');rmdir($root.'objects');rmdir($root);}
