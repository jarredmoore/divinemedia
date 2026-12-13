<?php
if(!defined('DM_FRONTEND_API')){http_response_code(404);exit;}
function dm_text($value, int $limit = 200): string { return mb_substr(trim(strip_tags(is_scalar($value)?(string)$value:'')),0,$limit); }
function dm_id($value): int { $id=filter_var($value,FILTER_VALIDATE_INT,['options'=>['min_range'=>1,'max_range'=>2147483647]]); if(!$id){dm_error('Invalid item identifier.');} return $id; }
function dm_require_user(): int { if(!User::isLogged()){dm_error('Sign in to continue.',401);} return (int)User::getId(); }
// Only explicitly public native fields cross the frontend boundary.
function dm_profile_url($value): string {
    if(!is_string($value)||strlen($value)>1000)return '';
    $p=parse_url($value);
    if(preg_match('/(?:[?&])(?:token|access_token|key|signature|sig|password|code)=/i',$value))return '';
    return filter_var($value,FILTER_VALIDATE_URL)&&($p['scheme']??'')==='https'&&empty($p['user'])&&empty($p['pass'])?$value:'';
}
function dm_article_text($value): string {
    $text=html_entity_decode(is_string($value)?$value:'',ENT_QUOTES|ENT_HTML5,'UTF-8');
    $text=preg_replace('~<(script|style)\b[^>]*>.*?</\1>~is','',$text);
    $text=preg_replace_callback('~<a\b[^>]*href\s*=\s*([\"\'])(.*?)\1[^>]*>(.*?)</a>~is',function($m){$label=dm_text($m[3],500);$url=dm_profile_url($m[2]);return $label.($url!==''&&$url!==$label?' ('.$url.')':'');},$text);
    $text=preg_replace('~</?(?:p|div|h[1-6]|li|br)\b[^>]*>~i',"\n\n",$text);
    return preg_replace('/\n{3,}/',"\n\n",dm_text($text,10000));
}
require_once __DIR__.'/profile-socials.php';
function dm_public_profile(array $row): array {
    $image=function($v){if(is_string($v)&&preg_match('~^videos/[A-Za-z0-9_./-]+$~D',$v)&&!str_contains($v,'..'))$v='https://media.divinemedia.us/'.$v;$url=dm_profile_url($v);$path=parse_url($url,PHP_URL_PATH)??'';$root=$GLOBALS['global']['systemRootPath']??'';if($url!==''&&$root&&str_starts_with($path,'/videos/userPhoto/')&&!str_contains($path,'..')&&parse_url($url,PHP_URL_HOST)==='media.divinemedia.us'&&is_file($root.ltrim($path,'/'))){$url.=(str_contains($url,'?')?'&':'?').'v='.filemtime($root.ltrim($path,'/'));}return $url;};
    return ['name'=>dm_text($row['name']??'',100),'channelName'=>dm_text($row['channelName']??'',100),
        'about'=>dm_text($row['about']??'',4000),'photoURL'=>$image($row['photo']??$row['photoURL']??''),
        'backgroundURL'=>$image($row['background']??$row['backgroundURL']??''),'donationLink'=>dm_profile_url($row['donationLink']??''),'socialLinks'=>dm_profile_socials($row)];
}
function dm_user(): ?array {
    if(!User::isLogged()){return null;}
    $row=User::getUserFromID(User::getId());
    return ['id'=>(int)User::getId(),'username'=>dm_text($row['user']??'',100),'name'=>dm_text($row['name']??$row['user']??'',100),
        'publicProfile'=>dm_public_profile($row),'permissions'=>['manageHomepage'=>(bool)User::isAdmin(),'embed'=>(bool)(User::canUpload()&&AVideoPlugin::loadPluginIfEnabled('BulkEmbed')&&BulkEmbed::canBulkEmbed()),'upload'=>(bool)User::canUpload(),'stream'=>(bool)User::canStream(),'comment'=>(bool)User::canComment()]];
}
function dm_native(string $path, array $data=[], bool $binary=false, bool $allowError=false): array {
    // Paths are hard-coded adapter calls, never supplied by the browser.
    $data['globalToken']=getToken(120);$data['do_not_login']=1;
    $cookie=session_name().'='.session_id();
    _session_write_close();
    $c=curl_init('https://media.divinemedia.us/'.$path);
    curl_setopt_array($c,[CURLOPT_RETURNTRANSFER=>true,CURLOPT_RESOLVE=>['media.divinemedia.us:443:127.0.0.1'],
        CURLOPT_FOLLOWLOCATION=>false,CURLOPT_CONNECTTIMEOUT=>3,CURLOPT_TIMEOUT=>20,CURLOPT_COOKIE=>$cookie,
        CURLOPT_HTTPHEADER=>['Accept: '.($binary?'image/png':'application/json'),'Origin: https://media.divinemedia.us','Referer: https://media.divinemedia.us/','X-Requested-With: XMLHttpRequest'],
        CURLOPT_USERAGENT=>$_SERVER['HTTP_USER_AGENT']??'Divine Media']);
    if($data!==[]&&!$binary){curl_setopt($c,CURLOPT_POST,true);curl_setopt($c,CURLOPT_POSTFIELDS,http_build_query($data));}
    $raw=curl_exec($c);$status=curl_getinfo($c,CURLINFO_RESPONSE_CODE);$type=curl_getinfo($c,CURLINFO_CONTENT_TYPE);curl_close($c);
    if($raw===false||$status>=400){dm_error('The platform rejected this action.', $status===403?403:502);}
    if($binary){if(!in_array(explode(';',(string)$type)[0],['image/png','image/jpeg','image/gif'],true)||strlen($raw)>150000){dm_error('Verification image unavailable.',502);}return ['image'=>'data:'.explode(';',$type)[0].';base64,'.base64_encode($raw)];}
    $result=json_decode($raw,true);
    if(!is_array($result)){dm_error('The native service returned an unexpected response.',502);}
    if(!empty($result['error'])&&!$allowError){dm_error('The platform rejected this action. Check your permissions and verification.');}
    return $result;
}
function dm_video(int $id): array {
    $row=Video::getVideo($id,Video::canEdit($id)?'':Video::SORT_TYPE_VIEWABLE,false,false,false,true);
    if(empty($row['id'])){dm_error('This title is unavailable.',404);}
    if(!Video::canEdit($id)&&!in_array($row['status']??'',[Video::STATUS_ACTIVE,Video::STATUS_UNLISTED],true)){dm_error('This title is unavailable.',404);}
    $draftPreview=($row['status']??'')===Video::STATUS_INACTIVE&&Video::canEdit($id);
    if(!$draftPreview&&!User::canWatchVideoWithAds($id,null,true)){dm_error('This title is unavailable for your account.',403);}
    $cu=AVideoPlugin::loadPluginIfEnabled('CustomizeUser');
    if(!$draftPreview&&$cu&&!CustomizeUser::videoPasswordIsGood($id)){dm_reply(['error'=>'Video password required.','code'=>'video_password_required'],403);}
    if(!$draftPreview){forbiddenPageIfCannotWatchVideo($id);}
    return $row;
}
function dm_media_url($value): ?string {
    if(!is_string($value)||$value===''){return null;}
    $value=str_replace('https://media.divinecreativegroup.com/','https://media.divinemedia.us/',$value);
    if(str_starts_with($value,'/')){$value='https://media.divinemedia.us'.$value;}
    $p=parse_url($value);
    return ($p['scheme']??'')==='https'&&($p['host']??'')==='media.divinemedia.us'&&empty($p['user'])&&empty($p['pass'])?$value:null;
}
function dm_item(array $row): array {
    $id=(int)($row['videos_id']??$row['id']??0);
    static $users=[];$uid=(int)($row['users_id']??0);
    if(!isset($users[$uid])){$users[$uid]=$uid?User::getUserFromID($uid):[];}
    $user=$users[$uid];
    $audio=($row['type']??'')==='audio';
    $draftPreview=($row['status']??'')===Video::STATUS_INACTIVE&&Video::canEdit($id);
    $allowed=$draftPreview||User::canWatchVideoWithAds($id,null,true);
    $cu=AVideoPlugin::loadPluginIfEnabled('CustomizeUser');if(!$draftPreview&&$cu&&!CustomizeUser::videoPasswordIsGood($id)){$allowed=false;}
    $embed=null;if($allowed&&($row['type']??'')==='embed'){
        require_once __DIR__.'/youtube.php';$external=DivineYouTube::source((string)($row['videoLink']??''));
        if(($external['kind']??'')==='video'){$embed=['provider'=>'youtube','id'=>$external['id'],'src'=>'https://www.youtube-nocookie.com/embed/'.$external['id'],'start'=>(int)($external['start']??0)];}
    }
    $source=$allowed&&!$embed?Video::getFirstSource($row['filename']??''):[];
    $url=dm_media_url($source['url']??$source['src']??null);
    $asset=null;$kind=$row['type']??'video';
    if($allowed&&in_array($kind,['image','pdf'],true)){
        $storage=realpath(Video::getStoragePath());$filename=$row['filename']??'';
        if($storage&&preg_match('/^[A-Za-z0-9_.-]+$/D',$filename)&&!str_contains($filename,'..')){
            foreach($kind==='pdf'?['pdf']:['png','webp','gif','jpeg','jpg']as $extension){$file=realpath(Video::getPathToFile($filename.'.'.$extension));if($file&&str_starts_with($file,$storage.'/')){$path=implode('/',array_map('rawurlencode',explode('/',substr($file,strlen($storage)+1))));$asset=['kind'=>$kind==='pdf'?'document':'image','url'=>'https://media.divinemedia.us/videos/'.$path];break;}}
        }
    }

    return ['id'=>$id,'avideoId'=>$id,'featured'=>!empty($row['isSuggested']),'channelFeatured'=>!empty($row['isChannelSuggested']),'title'=>dm_text($row['title']??'',140),'description'=>$kind==='article'?dm_article_text($row['description']??''):dm_text($row['description']??'',10000),
        'userId'=>(int)($row['users_id']??0),'creator'=>dm_text($user['channelName']??$user['name']??$user['user']??'Creator',100),'channel'=>dm_text($user['channelName']??$user['user']??'',100),
        'categoryId'=>(int)($row['categories_id']??0),'image'=>dm_media_url(Video::getPoster($id)),'img'=>dm_media_url(Video::getPoster($id))??'/placeholder.svg',
        'type'=>$audio?'Listen':'Watch','tag'=>dm_text($row['category']??($audio?'AUDIO':'VIDEO'),100),'duration'=>dm_text($row['duration']??'',30),
        'videoUrl'=>$audio?null:$url,'audioUrl'=>$audio?$url:null,'embed'=>$embed,'asset'=>$asset,'sharingAllowed'=>!array_key_exists('can_share',$row)||!empty($row['can_share']),'downloadUrl'=>($allowed&&!$embed&&$cu&&method_exists('CustomizeUser','canDownloadVideosFromVideo')&&CustomizeUser::canDownloadVideosFromVideo($id))?($asset['url']??$url):null,'mediaKind'=>($row['type']??'video'),'watchUrl'=>'https://divinemedia.us/watch/'.$id];
}
function dm_playlist(int $id): PlayList {
    require_once $GLOBALS['global']['systemRootPath'].'objects/playlist.php'; AVideoPlugin::loadPlugin('PlayLists');
    $p=new PlayList($id);
    if(!$p->getId()||!PlayLists::canManagePlaylist($id)){dm_error('Playlist access denied.',403);}
    return $p;
}
function dm_playlist_items(int $id): array {
    require_once $GLOBALS['global']['systemRootPath'].'objects/playlist.php';
    if(!PlayList::canSee($id,User::getId())){dm_error('Playlist access denied.',403);}
    // Read native membership before visibility filtering; the native convenience listing hides inactive drafts.
    $table=PlayList::getTableName().'_has_videos';
    if(!preg_match('/^[a-zA-Z0-9_]+$/D',$table)){dm_error('Playlist storage unavailable.',503);}
    $stmt=$GLOBALS['global']['mysqli']->prepare('SELECT videos_id FROM '.$table.' WHERE playlists_id=? ORDER BY `order`,videos_id LIMIT 100');
    $stmt->bind_param('i',$id);$stmt->execute();$members=$stmt->get_result()->fetch_all(MYSQLI_ASSOC);$stmt->close();
    $out=[];foreach($members as $row){
        $videoId=(int)$row['videos_id'];
        // Editors can preview their inactive media; other viewers keep native visibility filtering.
        $video=Video::getVideo($videoId,Video::canEdit($videoId)?'':Video::SORT_TYPE_VIEWABLE,false,false,false,true);
        if(!empty($video['id'])){$out[]=dm_item($video);}
    }return $out;
}
function dm_encoder(string $op, array $data=[]): array {
    dm_require_user();
    $actor=['userId'=>(int)User::getId(),'username'=>(string)User::getUserName(),'canUpload'=>(bool)User::canUpload(),'isAdmin'=>(bool)User::isAdmin()];
    if(in_array($op,['enqueue','import'],true)){$actor['credential']=(string)User::getUserPass();$actor['allowedResolutions']=UserGroups::getAllowedResolutionsForUser(User::getId());}
    _session_write_close();
    $pipes=[];$process=proc_open(['/usr/bin/php',__DIR__.'/encoder-worker.php'],[0=>['pipe','r'],1=>['pipe','w'],2=>['file','/dev/null','a']],$pipes);
    if(!is_resource($process)){dm_error('Encoder service unavailable.',503);}
    fwrite($pipes[0],json_encode(['actor'=>$actor,'op'=>$op,'data'=>$data]));fclose($pipes[0]);unset($actor);
    stream_set_timeout($pipes[1],20);$output=stream_get_contents($pipes[1],1024*1024);$meta=stream_get_meta_data($pipes[1]);fclose($pipes[1]);if(!empty($meta['timed_out'])){proc_terminate($process);}proc_close($process);
    $result=json_decode((string)$output,true);if(!is_array($result)){dm_error('Encoder service unavailable.',502);}if(!empty($result['error'])){dm_error(dm_text($result['error'],180),403);}
    return $result;
}

function dm_player_preferences(): array {
    $seekEnabled=AVideoPlugin::isEnabledByName('SeekButton');
    $seek=$seekEnabled?AVideoPlugin::getObjectData('SeekButton'):null;
    $floatEnabled=AVideoPlugin::isEnabledByName('FloatVideo');
    $float=$floatEnabled?AVideoPlugin::getObjectData('FloatVideo'):null;
    return ['seek'=>['enabled'=>(bool)$seekEnabled,'back'=>max(1,min(300,(int)($seek->back??10))),'forward'=>max(1,min(300,(int)($seek->forward??30))),'hideOnMobile'=>(bool)($seek->hideOnMobile??true)],
        'hotkeys'=>(bool)AVideoPlugin::isEnabledByName('Hotkeys'),'theater'=>(bool)AVideoPlugin::isEnabledByName('TheaterButton'),
        'miniPlayer'=>(bool)$floatEnabled&&empty($float->doNotFloatVideo)];
}
