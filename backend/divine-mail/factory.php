<?php
// Minimal native mail factory. Deleting the private Graph config restores native transport.
function divineCreateMailer(){
    global $global;$path=$global['systemRootPath'].'videos/.divine-private/mail/graph.php';
    if(is_file($path)){require_once __DIR__.'/graph.php';return new DivineGraphMailer($path);}
    return new \PHPMailer\PHPMailer\PHPMailer();
}
