<?php
require __DIR__.'/../frontend-api/google-core.php';
require __DIR__.'/../media-delivery/core.php';
function ok($v){if(!$v)throw new RuntimeException('LinkedIn contract failed');}
function denied($f){try{$f();}catch(DomainException $e){return;}throw new RuntimeException('Unsafe LinkedIn operation allowed');}
$p=(object)['identifier'=>'12345','email'=>'artist@example.test','emailVerified'=>'artist@example.test','displayName'=>'Artist','photoURL'=>'https://example.test/photo.jpg'];$p->emailVerified=true;$profile=DivineGoogle::linkedInProfile($p);$false=clone $p;$false->emailVerified=false;denied(fn()=>DivineGoogle::linkedInProfile($false));$string=clone $p;$string->emailVerified='true';denied(fn()=>DivineGoogle::linkedInProfile($string));ok($profile['subject']==='12345');$bad=clone $p;$bad->emailVerified='';denied(fn()=>DivineGoogle::profile($bad));
$flow=['state'=>str_repeat('a',64),'sessionProof'=>hash('sha256','browser1'),'csrfProof'=>hash('sha256','csrf1'),'actor'=>7];DivineGoogle::assertFlow($flow,'browser1','csrf1',7,str_repeat('a',64));foreach([['browser2','csrf1',7,str_repeat('a',64)],['browser1','csrf2',7,str_repeat('a',64)],['browser1','csrf1',0,str_repeat('a',64)],['browser1','csrf1',7,str_repeat('b',64)]] as $args)denied(fn()=>DivineGoogle::assertFlow($flow,...$args));
$root=sys_get_temp_dir().'/dm-google-'.bin2hex(random_bytes(6));$identities=new DivineGoogleIdentities($root,'LinkedIn');$creates=0;$create=function()use(&$creates){$creates++;return 9;};$active=fn($id)=>in_array($id,[7,9],true);
try{
 denied(fn()=>$identities->resolve($profile,0,fn()=>true,$create,$active));ok($creates===0);
 ok($identities->resolve($profile,7,fn()=>true,$create,$active)===7);ok($creates===0);
 ok($identities->resolve($profile,0,fn()=>true,$create,$active)===7);
 denied(fn()=>$identities->resolve($profile,9,fn()=>true,$create,$active));
 denied(fn()=>$identities->resolve($profile,0,fn()=>false,$create,fn()=>false));
 $other=[...$profile,'subject'=>'67890'];denied(fn()=>$identities->resolve($other,7,fn()=>true,$create,$active));
 ok($identities->resolve($other,0,fn()=>false,$create,$active)===9);ok($creates===1);
 foreach(glob($root.'/*.php') as $file){ok(str_starts_with(file_get_contents($file),'<?php http_response_code(404); exit; ?>'));ok((fileperms($file)&0777)===0600);}
 $store=new DivineDeliveryStore($root.'/handoffs');$code=$store->issue('grant',['flow'=>$flow],time()+30);ok($store->read('grant',$code,time(),true)['flow']===$flow);try{$store->read('grant',$code,time(),true);throw new LogicException('Replay allowed');}catch(RuntimeException $e){}$expired=$store->issue('grant',[],time()-1);try{$store->read('grant',$expired,time(),true);throw new LogicException('Expiry allowed');}catch(RuntimeException $e){}
 echo "LinkedIn verified identity, explicit linking, shared-email denial, inactive account, session/state binding, single-use/expiry and guarded storage: PASS\n";
}finally{foreach(glob($root.'/handoffs/*')?:[] as $f)unlink($f);if(is_dir($root.'/handoffs'))rmdir($root.'/handoffs');foreach(glob($root.'/*.php')?:[] as $f)unlink($f);if(is_file($root.'/.lock'))unlink($root.'/.lock');rmdir($root);}
