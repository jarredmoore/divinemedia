<?php
define('DM_FRONTEND_API',true);
class Reply extends Exception {public $data;public $status;function __construct($data,$status){$this->data=$data;$this->status=$status;}}
function dm_reply($d){throw new Reply($d,200);}function dm_error($d,$s=400){throw new Reply($d,$s);}function dm_require_user(){if(!User::$logged)dm_error('login',401);}function dm_id($v){return (int)$v;}
class User {static $logged=true,$admin=true,$id=1;static function isAdmin(){return self::$admin;}static function getId(){return self::$id;}}
class Video {const STATUS_INACTIVE='i';static $row=['users_id'=>1,'status'=>'i'];static $saved=false,$owner;static function getVideo(...$a){return self::$row;}static function canEdit($id){return true;}function __construct(...$a){}function setUsers_id($id){self::$owner=$id;}function save(){self::$saved=true;return true;}}
$root=sys_get_temp_dir().'/dm-managed-'.bin2hex(random_bytes(5)).'/';mkdir($root.'videos/.divine-private',0700,true);$file=$root.'videos/.divine-private/managed-creators.php';file_put_contents($file,"<?php http_response_code(404); exit; ?>\n".json_encode(['managerId'=>1,'artists'=>['artist'=>['id'=>7]]]));$method='POST';$body=['artistId'=>7,'videoId'=>42];
function callManaged(){global $root,$method,$body;try{include __DIR__.'/../frontend-api/managed-creators.php';}catch(Reply $r){return $r->status;}}
function check($v){if(!$v)throw new RuntimeException('Managed creator contract failed');}
User::$logged=false;check(callManaged()===401);User::$logged=true;User::$admin=false;check(callManaged()===403);User::$admin=true;User::$id=2;check(callManaged()===403);User::$id=1;
$body['artistId']=999;check(callManaged()===403);$body['artistId']=7;Video::$row['users_id']=3;check(callManaged()===403);Video::$row['users_id']=1;Video::$row['status']='a';check(callManaged()===409);check(!Video::$saved);Video::$row['status']='i';check(callManaged()===200&&Video::$owner===7&&Video::$saved);
unlink($file);rmdir(dirname($file));rmdir($root.'videos');rmdir($root);echo "Managed artist permissions, target allowlist and private-only reassignment: PASS\n";
