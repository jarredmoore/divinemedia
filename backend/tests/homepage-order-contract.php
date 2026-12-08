<?php
require __DIR__.'/../frontend-api/homepage-order.php';
function check($v){if(!$v)throw new Exception('Order contract failed');}
$dir=sys_get_temp_dir().'/dm-homepage-test-'.bin2hex(random_bytes(5));
try{
 check(DivineHomepageOrder::read($dir)===['revision'=>0,'ids'=>[]]);
 foreach([[1,1],['2'],[-1],array_fill(0,501,1)]as $bad){try{DivineHomepageOrder::ids($bad);throw new Exception('Invalid IDs accepted');}catch(InvalidArgumentException $e){}}
 $one=DivineHomepageOrder::save($dir,0,[89,84,19]);check($one['revision']===1);check(DivineHomepageOrder::read($dir)['ids']===[89,84,19]);check((fileperms($dir.'/spotlight-order.php')&0777)===0600);check(str_starts_with(file_get_contents($dir.'/spotlight-order.php'),DivineHomepageOrder::GUARD));
 try{DivineHomepageOrder::save($dir,0,[19,84,89]);throw new Exception('Stale revision accepted');}catch(UnexpectedValueException $e){}
 check(DivineHomepageOrder::read($dir)===$one);check(DivineHomepageOrder::save($dir,1,[19,84,89])['revision']===2);
}finally{foreach(glob($dir.'/*')as $f)unlink($f);if(is_dir($dir))rmdir($dir);}echo "Homepage order validation, guarded storage, persistence and revision checks: PASS\n";
