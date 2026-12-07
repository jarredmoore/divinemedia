<?php
require __DIR__.'/../frontend-api/catalog-core.php';
function check($v){if(!$v)throw new Exception('Contract failed');}
$input=['catalogs'=>[['id'=>'catalog-123','profile'=>['artist'=>'Samimah'],'entries'=>[['id'=>'work-1234','mediaId'=>42]]]]];
$d=DivineCatalog::normalize($input,fn($id)=>$id===42);check($d['catalogs'][0]['profile']['view']==='artist');
foreach(['artist','dj','film','photography']as $view){$input['catalogs'][0]['profile']['view']=$view;$input['catalogs'][0]['entries'][0]['portfolio']='photography';$out=DivineCatalog::normalize($input,fn()=>true);check($out['catalogs'][0]['profile']['view']===$view);check($out['catalogs'][0]['entries'][0]['portfolio']==='photography');}
$input['catalogs'][0]['profile']['view']='injected';try{DivineCatalog::normalize($input,fn()=>true);throw new Exception('Invalid view accepted');}catch(InvalidArgumentException $e){}
$input['catalogs'][0]['profile']['view']='artist';check($d['catalogs'][0]['entries'][0]['master']==='review');
try{DivineCatalog::normalize($input,fn($id)=>false);throw new Exception('Unauthorized media accepted');}catch(DomainException $e){}
$input['catalogs'][0]['profile']['website']='javascript:alert(1)';try{DivineCatalog::normalize($input,fn()=>true);throw new Exception('Unsafe URL accepted');}catch(InvalidArgumentException $e){}
$dir=sys_get_temp_dir().'/dm-catalog-test-'.bin2hex(random_bytes(5));
try{$a=DivineCatalog::save($dir,101,0,$d);check($a['revision']===1);check(DivineCatalog::read($dir,102)['catalogs']===[]);check((fileperms($dir.'/101.php')&0777)===0600);try{DivineCatalog::save($dir,101,0,$d);throw new Exception('Stale overwrite accepted');}catch(UnexpectedValueException $e){}check(DivineCatalog::read($dir,101)===$a);}finally{foreach(glob($dir.'/*')as $p)unlink($p);rmdir($dir);}echo "Catalog validation, media permissions, owner isolation and revision checks: PASS\n";
