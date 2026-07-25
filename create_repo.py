import json, urllib.request, subprocess, sys

# Get GitHub token from git credential manager
proc = subprocess.run(['git', 'credential-manager', 'get'], 
                      input='protocol=https\nhost=github.com\n', 
                      capture_output=True, text=True)
token = ''
for line in proc.stdout.split('\n'):
    if line.startswith('password='):
        token = line.split('=', 1)[1].strip()
        break

print(f'Token found: {len(token)} chars', flush=True)

# Create repo
data = json.dumps({
    'name': 'dtb-b2-trainer',
    'description': 'DTB B2 interactive exam preparation trainer',
    'private': False,
    'auto_init': False
}).encode()

req = urllib.request.Request('https://api.github.com/user/repos')
req.add_header('Authorization', f'token {token}')
req.add_header('Content-Type', 'application/json')

try:
    resp = urllib.request.urlopen(req, data)
    result = json.loads(resp.read())
    print(f'OK: {result.get("clone_url", "")}')
    print(f'REPO_NAME: {result.get("full_name", "")}')
except urllib.error.HTTPError as e:
    body = e.read().decode()
    print(f'ERROR: {e.code} - {body}')
    if 'already exists' in body:
        print('REPO_EXISTS: true')
    sys.exit(1)
