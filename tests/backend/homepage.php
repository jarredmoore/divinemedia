<?php
function dm_error($m,$s=400){throw new RuntimeException($m,$s);}function dm_reply($d){throw new LogicException('reply');}
function check($v){if(!$v)throw new RuntimeException('Homepage contract failed');}
class User{static bool $admin=true;static function isLogged(){return true;}static function getId(){return 1;}static function isAdmin(){return self::$admin;}}
define('DM_FRONTEND_API',true);require $argv[1].'/native.php';
class Statement{public $values;function bind_param($t,&...$v){$this->values=$v;}function execute(){return true;}}
class DB{public $sql;public $statement;function prepare($sql){$this->sql=$sql;return $this->statement=new Statement();}}
$global=['mysqli'=>new DB()];$method='POST';$body=['id'=>20,'kind'=>'featured','enabled'=>true,'status'=>'a','users_id'=>99];
User::$admin=false;try{require $argv[1].'/homepage.php';throw new Exception('Missing denial');}catch(RuntimeException $e){check($e->getCode()===403);}
User::$admin=true;try{require $argv[1].'/homepage.php';}catch(LogicException $e){}
check($global['mysqli']->sql==="UPDATE videos SET isSuggested=? WHERE id=? AND status='a'");check($global['mysqli']->statement->values===[1,20]);
$body['kind']='status';try{require $argv[1].'/homepage.php';throw new Exception('Invalid column accepted');}catch(RuntimeException $e){check($e->getCode()===400);}
echo "Admin-only access, column whitelist and public-only feature update: PASS\n";
