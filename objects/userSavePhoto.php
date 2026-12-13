<?php
// Share the authenticated, normalized image pipeline with the frontend editor.
global $global;
if (!isset($global['systemRootPath'])) {
    require __DIR__ . '/../videos/configuration.php';
}
require $global['systemRootPath'] . 'divine-api/native-profile-image.php';
