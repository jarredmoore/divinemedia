#!/usr/bin/env python3
"""Hash-guarded Google frontend callback hook; default is a read-only deployment plan."""
import argparse, hashlib, os, shutil
from pathlib import Path
MARKER=b'DM_GOOGLE_FRONTEND_CALLBACK'
HOOK=b'''\n// DM_GOOGLE_FRONTEND_CALLBACK: native Google OAuth keeps its registered callback URI.
if (($_GET['type'] ?? '') === 'Google') {
    global $global;
    $_REQUEST['do_not_login'] = 1;
    if (empty($global['systemRootPath'])) require_once __DIR__ . '/../videos/configuration.php';
    _session_start();
    if (!empty($_SESSION['dm_google_flow'])) {
        require $global['systemRootPath'] . 'divine-api/google-entry.php';
        exit;
    }
}
'''
def patched(data,expected):
    if hashlib.sha256(data).hexdigest()!=expected:raise RuntimeError('Native Google callback source changed; review before installation')
    if MARKER in data:return data
    if not data.startswith(b'<?php') or b'declare(strict_types' in data:raise RuntimeError('Native callback structure requires review')
    return data.replace(b'<?php',b'<?php'+HOOK,1)
def main():
    p=argparse.ArgumentParser();p.add_argument('--source-root',type=Path,required=True);p.add_argument('--application-root',type=Path,required=True);p.add_argument('--backup',type=Path,required=True);p.add_argument('--expected-login-sha',required=True);p.add_argument('--expected-index-sha',required=True);p.add_argument('--apply',action='store_true');a=p.parse_args()
    root=a.application_root;login=root/'objects/login.json.php';index=root/'divine-api/index.php'
    if hashlib.sha256(index.read_bytes()).hexdigest()!=a.expected_index_sha:raise RuntimeError('Frontend adapter source changed; review before installation')
    files={root/'divine-api'/n:(a.source_root/n).read_bytes() for n in ['google-core.php','google-native.php','google-actions.php','google-entry.php','index.php']};files[login]=patched(login.read_bytes(),a.expected_login_sha)
    if not a.apply:print('Plan: install Google-only native return hook and adapters; preserve credentials, accounts, media and other providers');return
    a.backup.mkdir(parents=True,mode=0o700,exist_ok=False)
    for target,data in files.items():
        if target.exists():shutil.copy2(target,a.backup/(target.name+'.before'))
        temporary=target.with_name('.'+target.name+'.google');temporary.write_bytes(data);temporary.chmod(0o644);os.replace(temporary,target)
    print('Google return adapters installed with native callback backup; no provider credentials or account records changed')
if __name__=='__main__':main()
