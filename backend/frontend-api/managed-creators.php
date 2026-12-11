<?php
if(!defined('DM_FRONTEND_API')){http_response_code(404);exit;}
// Native administrators manage staged identities; no impersonation or frontend role grants.
dm_require_user();if(!User::isAdmin())dm_error('Administrator access required.',403);
$file=$root.'videos/.divine-private/managed-creators.php';$guard="<?php http_response_code(404); exit; ?>\n";
if(!is_file($file))dm_reply(['artists'=>[]]);$raw=file_get_contents($file);
if(!str_starts_with($raw,$guard))dm_error('Managed roster unavailable.',503);
$registry=json_decode(substr($raw,strlen($guard)),true);
if(!is_array($registry)||(int)($registry['managerId']??0)!==(int)User::getId())dm_error('Managed roster access denied.',403);
$artists=$registry['artists']??[];
if($method==='POST'){
 $target=dm_id($body['artistId']??0);$allowed=array_filter($artists,fn($a)=>(int)$a['id']===$target);if(!$allowed)dm_error('Choose a managed artist.',403);
 $id=dm_id($body['videoId']??0);$row=Video::getVideo($id,'',false,false,false,true);
 if(!$row||(int)$row['users_id']!==(int)User::getId()||!Video::canEdit($id))dm_error('Only your own private drafts can be assigned.',403);
 if(($row['status']??'')!==Video::STATUS_INACTIVE)dm_error('Keep this media private before assigning it. Public releases require a separate ownership review.',409);
 $video=new Video('','',$id);$video->setUsers_id($target);if(!$video->save())dm_error('The draft could not be assigned.',503);
 dm_reply(['message'=>'Private draft assigned. Its media ID, files and playlist references are retained.']);
}
$out=[];foreach($artists as $slug=>$artist){$row=User::getUserFromID((int)$artist['id']);if(!$row)continue;$stmt=$global['mysqli']->prepare('SELECT id,title,status FROM videos WHERE users_id=? ORDER BY id DESC LIMIT 100');$id=(int)$artist['id'];$stmt->bind_param('i',$id);$stmt->execute();$media=[];$res=$stmt->get_result();while($v=$res->fetch_assoc())$media[]=['id'=>(int)$v['id'],'title'=>dm_text($v['title'],200),'status'=>dm_text($v['status'],10)];$out[]=['id'=>$id,'slug'=>$slug,'name'=>dm_text($row['name'],100),'username'=>dm_text($row['user'],100),'nameAliases'=>array_values(array_filter(array_map(fn($name)=>dm_text($name,140),array_slice(is_array($artist['nameAliases']??null)?$artist['nameAliases']:[],0,10)))),'status'=>$row['status']==='a'?'active':'staged','media'=>$media];}
dm_reply(['artists'=>$out,'invitationsSent'=>false]);
