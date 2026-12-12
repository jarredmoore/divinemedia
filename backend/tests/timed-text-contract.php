<?php
require __DIR__.'/../frontend-api/timed-text-core.php';
function check($ok){if(!$ok)throw new RuntimeException('Timed text contract failed');}
$dir=sys_get_temp_dir().'/dm-timed-'.bin2hex(random_bytes(6));$v=DivineTimedText::save($dir,42,0,['lyrics'=>'[00:01.00] Line <tag>']);check(!str_contains(substr(file_get_contents($dir.'/42.php'),strlen(DivineTimedText::GUARD)),'<tag>'));check($v['revision']===1&&$v['tracks']['captions']==='');check(substr(file_get_contents($dir.'/42.php'),0,strlen(DivineTimedText::GUARD))===DivineTimedText::GUARD);check((fileperms($dir.'/42.php')&0777)===0600);check(DivineTimedText::read($dir.'/42.php')['tracks']['lyrics']==='[00:01.00] Line <tag>');
try{DivineTimedText::save($dir,42,0,[]);throw new RuntimeException('Stale write accepted');}catch(DomainException $e){}
foreach([['lyrics'=>'Untimed text'],['lyrics'=>str_repeat('x',120001)]]as$bad){try{DivineTimedText::normalize($bad);throw new RuntimeException('Invalid track accepted');}catch(InvalidArgumentException $e){}}
unlink($dir.'/42.php');unlink($dir.'/42.php.lock');rmdir($dir);echo "Timed text validation, guarded persistence, permissions and revision conflicts: PASS\n";
define('DM_FRONTEND_API',true);
class TimedReply extends Exception{public int $status;function __construct(int $s){$this->status=$s;}}
class Video{static bool $editable=false;static function canEdit($id){return self::$editable;}}
$authenticated=false;
function dm_error($message,$status=400){throw new TimedReply($status);}function dm_reply($data){throw new TimedReply(200);}function dm_id($v){return (int)$v;}function dm_require_user(){global $authenticated;if(!$authenticated)dm_error('login',401);}function dm_video($id){if($id===99)dm_error('private',403);}
$root=sys_get_temp_dir().'/dm-timed-auth-'.bin2hex(random_bytes(5)).'/';$method='POST';$query=['id'=>42];$body=['id'=>42,'revision'=>0,'tracks'=>['lyrics'=>'[00:01.00] Test']];
function timedCall(){global $root,$method,$query,$body;try{include __DIR__.'/../frontend-api/timed-text.php';}catch(TimedReply $e){return $e->status;}}
check(timedCall()===401);$authenticated=true;check(timedCall()===403);$method='GET';$query['id']=99;check(timedCall()===403);$query['id']=42;check(timedCall()===200);echo "Native media gate runs before read; anonymous and non-editor writes denied: PASS\n";
