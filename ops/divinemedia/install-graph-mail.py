#!/usr/bin/env python3
"""Install the optional Graph mail factory without changing credentials or tenant settings."""
import argparse,datetime,hashlib,os,pathlib,shutil,tempfile
MARKER='DM_GRAPH_MAIL_FACTORY'
NEEDLE='new \\PHPMailer\\PHPMailer\\PHPMailer()'
def sha(data):return hashlib.sha256(data).hexdigest()
def install(root,source,backup,expected=None,apply=False):
 root=pathlib.Path(root).resolve();source=pathlib.Path(source).resolve();factory=root/'objects/functionsMail.php';original=factory.read_bytes();text=original.decode()
 if factory.is_symlink() or source.is_symlink():raise RuntimeError('Refusing symlinked source')
 if MARKER in text:raise RuntimeError('Factory already installed; inspect before upgrading')
 if text.count(NEEDLE)!=3:raise RuntimeError('Unexpected native mail factory shape')
 hook="<?php\n// DM_GRAPH_MAIL_FACTORY: native messages, Graph transport.\nrequire_once __DIR__.'/../divine-mail/factory.php';"
 patched=text.replace(NEEDLE,'divineCreateMailer()').replace('<?php',hook,1).encode();changes={root/'divine-mail'/name:(source/name).read_bytes()for name in ['factory.php','graph.php']};changes[factory]=patched
 plan={'nativeSha256':sha(original),'changedFiles':[str(p.relative_to(root))for p in changes],'credentialsChanged':False,'directoryMode':'0755','fileMode':'0644'}
 if not apply:return plan
 if not expected or sha(original)!=expected:raise RuntimeError('Native source hash must match the inspected version')
 stamp=datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%dT%H%M%SZ');snapshot=pathlib.Path(backup)/('graph-mail-'+stamp);snapshot.mkdir(mode=0o700,parents=True,exist_ok=False)
 target=root/'divine-mail'
 if target.is_symlink():raise RuntimeError('Refusing symlinked helper directory')
 target.mkdir(mode=0o755,exist_ok=True);target.chmod(0o755)
 for path,data in changes.items():
  if path.is_symlink():raise RuntimeError('Refusing symlinked target')
  if path.exists():dest=snapshot/path.relative_to(root);dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(path,dest)
  fd,name=tempfile.mkstemp(prefix='.dm-mail-',dir=path.parent)
  try:
   with os.fdopen(fd,'wb')as f:f.write(data);f.flush();os.fsync(f.fileno())
   os.chmod(name,0o644);os.replace(name,path)
  finally:
   if os.path.exists(name):os.unlink(name)
 return {**plan,'snapshot':str(snapshot)}
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--root',required=True);p.add_argument('--source',required=True);p.add_argument('--backup',required=True);p.add_argument('--expected-mail-sha');p.add_argument('--apply',action='store_true');a=p.parse_args();print(install(a.root,a.source,a.backup,a.expected_mail_sha,a.apply))
