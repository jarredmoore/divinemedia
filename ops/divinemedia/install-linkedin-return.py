#!/usr/bin/env python3
"""Install the LinkedIn return beside Google; hash-guard native sources and back up first."""
import argparse, hashlib, os, shutil
from pathlib import Path
HOOK=b'''
// DM_LINKEDIN_FRONTEND_CALLBACK: only session-bound frontend LinkedIn flows.
if (($_GET['type'] ?? '') === 'LinkedIn') {
    global $global;
    $_REQUEST['do_not_login'] = 1;
    if (empty($global['systemRootPath'])) require_once __DIR__ . '/../videos/configuration.php';
    _session_start();
    if (!empty($_SESSION['dm_linkedin_flow'])) {
        require $global['systemRootPath'] . 'divine-api/linkedin-entry.php';
        exit;
    }
}
'''
def patched(data):
    if b'DM_LINKEDIN_FRONTEND_CALLBACK' in data:return data
    if not data.startswith(b'<?php') or b'DM_FACEBOOK_FRONTEND_CALLBACK' not in data or b'declare(strict_types' in data:raise RuntimeError('Review native callback structure')
    return data.replace(b'<?php',b'<?php'+HOOK,1)
def main():
    p=argparse.ArgumentParser();p.add_argument('--source-root',type=Path,required=True);p.add_argument('--application-root',type=Path,required=True);p.add_argument('--expected',type=Path,required=True);p.add_argument('--backup',type=Path,required=True);p.add_argument('--apply',action='store_true');a=p.parse_args()
    import json
    for name,digest in json.loads(a.expected.read_text()).items():
        if hashlib.sha256((a.application_root/name).read_bytes()).hexdigest()!=digest:raise RuntimeError('Native source changed: '+name)
    files={a.application_root/'divine-api'/n:(a.source_root/n).read_bytes() for n in ['google-core.php','google-native.php','linkedin-native.php','linkedin-actions.php','linkedin-entry.php','index.php']}
    login=a.application_root/'objects/login.json.php';files[login]=patched(login.read_bytes())
    if not a.apply:print('Plan: LinkedIn adapters and callback only; preserve accounts, secrets and media');return
    a.backup.mkdir(mode=0o700,parents=True,exist_ok=False)
    for target,data in files.items():
        if target.exists():shutil.copy2(target,a.backup/(target.name+'.before'))
        tmp=target.with_name('.'+target.name+'.linkedin');tmp.write_bytes(data);tmp.chmod(0o644);os.replace(tmp,target)
    print('LinkedIn return installed; native source backup: '+str(a.backup))
if __name__=='__main__':main()
