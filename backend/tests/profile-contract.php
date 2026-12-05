<?php
// Isolated adapter contract: no live account, media or credentials required.
define('DM_FRONTEND_API',true);
require __DIR__.'/../frontend-api/native.php';
function check($ok){if(!$ok)throw new RuntimeException('Profile contract failed');}
$profile=dm_public_profile(['name'=>'<b>Creator</b>','channelName'=>'creator','about'=>'Public bio','photoURL'=>'videos/userPhoto/photo1.png','email'=>'private','password'=>'secret','externalOptions'=>'private']);
check(array_keys($profile)===['name','channelName','about','photoURL','backgroundURL','donationLink']);
check($profile['name']==='Creator'&&$profile['photoURL']==='https://media.divinemedia.us/videos/userPhoto/photo1.png');
foreach(['javascript:alert(1)','http://example.com','https://user:pass@example.com','https://example.com?token=secret'] as $url)check(dm_profile_url($url)==='');
check(dm_profile_url('https://divinecreativegroup.com/')==='https://divinecreativegroup.com/');
class User{static function getId(){return 7;}}
class ProfileReply extends Exception{}
function dm_reply($data){throw new ProfileReply();}
function dm_error($message,$status=400){throw new RuntimeException('Unexpected rejection');}
class ProfileStatement{
 public array $bound=[];
 function bind_param($types,&...$values){$this->bound=$values;}
 function execute(){return true;}
}
class ProfileDB{
 public string $sql='';public ProfileStatement $stmt;
 function prepare($sql){$this->sql=$sql;return $this->stmt=new ProfileStatement();}
}
$global=['mysqli'=>new ProfileDB()];$action='profile';
$body=['name'=>'Creator','about'=>'Bio','photoURL'=>'https://example.com/avatar.jpg','userId'=>1,'id'=>1,'isAdmin'=>'true','password'=>'bad','channelName'=>'hijacked','email'=>'bad'];
try{require __DIR__.'/../frontend-api/write.php';}catch(ProfileReply $e){}
check($global['mysqli']->sql==='UPDATE users SET `name`=?,`about`=?,`photoURL`=? WHERE id=?');
check($global['mysqli']->stmt->bound===['Creator','Bio','https://example.com/avatar.jpg',7]);
echo "Public whitelist, HTTPS validation, actor ownership and restricted update: PASS\n";
