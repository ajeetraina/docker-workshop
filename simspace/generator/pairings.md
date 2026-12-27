# Command → documented output pairings

Generated for review: each command below prints this output block, taken verbatim from the docs page.

## kubernetes-101 — docs/kubernetes-101/pods.md

Command:

```
kubectl exec web -- wget -qO- http://localhost:3000/api
```

Output (1 lines):

```
{"version":"1.0","pod":"web"}
```

## kubernetes-101 — docs/kubernetes-101/services.md

Command:

```
kubectl run client --rm -i --restart=Never --image=busybox -- \
  sh -c 'for i in $(seq 1 6); do wget -qO- http://web/api; done'
```

Output (5 lines):

```
{"version":"1.0","pod":"web-7d9c8b6f5-abc12"}
{"version":"1.0","pod":"web-7d9c8b6f5-xy789"}
{"version":"1.0","pod":"web-7d9c8b6f5-abc12"}
{"version":"1.0","pod":"web-7d9c8b6f5-qr456"}
...
```

## docker-agent — docs/lab10/integration/dmr.md

Command:

```
docker model list --openai
```

Output (11 lines, from the same block in the docs):

```
{
    "object": "list",
    "data": [
        {
            "id": "docker.io/ai/llama3.2:1B-Q8_0",
            "object": "model",
            "created": 1742911288,
            "owned_by": "docker"
…
```

## docker-agent — docs/lab10/projects/bug-investigator/bug-investigator.md

Command:

```
kubectl logs my-pod
```

Output (1 lines, from the same block in the docs):

```
Error: EACCES: permission denied, open '/app/data/config.json'
```

## docker-model-runner — docs/lab4/overview.md

Command:

```
docker model --help
```

Output (14 lines, from the same block in the docs):

```
Usage:  docker model COMMAND

Docker Model Runner

Commands:
  inspect     Display detailed information on one model
  list        List the available models that can be run with the Docker Model Runner
  pull        Download a model
…
```

## docker-model-runner — docs/lab4/getting-started.md

Command:

```
docker model --help
```

Output (14 lines, from the same block in the docs):

```
Usage:  docker model COMMAND

Docker Model Runner

Commands:
  inspect     Display detailed information on one model
  list        List the available models that can be run with the Docker Model Runner
  pull        Download a model
…
```

## docker-model-runner — docs/lab4/getting-started.md

Command:

```
docker model status
```

Output (1 lines, from the same block in the docs):

```
Docker Model Runner is running
```

## docker-model-runner — docs/lab4/getting-started.md

Command:

```
docker model ls
```

Output (1 lines, from the same block in the docs):

```
MODEL  PARAMETERS  QUANTIZATION  ARCHITECTURE  FORMAT  MODEL ID  CREATED  SIZE
```

## docker-model-runner — docs/lab4/getting-started.md

Command:

```
docker model ls
```

Output (2 lines, from the same block in the docs):

```
MODEL                PARAMETERS  QUANTIZATION  ARCHITECTURE  MODEL ID      CREATED       SIZE
ai/llama3.2:1B-Q8_0  1.24 B      Q8_0          llama         a15c3117eeeb  20 hours ago  1.22 GiB
```

## docker-model-runner — docs/lab4/getting-started.md

Command:

```
docker model run ai/llama3.2:1B-Q8_0 "Hi"
```

Output (1 lines, from the same block in the docs):

```
Hello! How can I help you today?
```

## docker-model-runner — docs/lab4/getting-started.md

Command:

```
docker model run ai/llama3.2:1B-Q8_0
```

Output (3 lines, from the same block in the docs):

```
Interactive chat mode started. Type '/bye' to exit.
> why is water blue?
Water appears blue because ...
```

## docker-model-runner — docs/lab4/getting-started.md

Command:

```
docker model pull hf.co/bartowski/Llama-3.2-1B-Instruct-GGUF
```

Output (2 lines, from the same block in the docs):

```
Downloaded: 769.73 MB
Model pulled successfully
```

## docker-model-runner — docs/lab4/getting-started.md

Command:

```
docker model tag hf.co/bartowski/Llama-3.2-1B-Instruct-GGUF localhost:5000/foobar
```

Output (1 lines, from the same block in the docs):

```
Model "hf.co/bartowski/llama-3.2-1b-instruct-gguf" tagged successfully with "localhost:5000/foobar:latest"
```

## docker-model-runner — docs/lab4/getting-started.md

Command:

```
docker model push localhost:5000/foobar
```

Output (2 lines, from the same block in the docs):

```
Uploaded: 770.00 MB
Model pushed successfully
```

## docker-model-runner — docs/lab4/getting-started.md

Command:

```
docker model push localhost:5000/foobar
```

Output (2 lines, from the same block in the docs):

```
Uploaded: 770.00 MB
Model pushed successfully
```

## docker-model-runner — docs/lab4/getting-started.md

Command:

```
docker model ls
```

Output (4 lines, from the same block in the docs):

```
MODEL NAME                                  PARAMETERS  QUANTIZATION  ARCHITECTURE  MODEL ID      CREATED       SIZE
ai/llama3.2:1B-Q8_0                         1.24 B      Q8_0          llama         a15c3117eeeb  2 months ago  1.22 GiB
hf.co/bartowski/llama-3.2-1b-instruct-gguf  1.24B                     llama         7ca6390d8288  8 months ago  808M
localhost:5000/foobar:latest  
```

## mcp-catalog-toolkit — docs/lab5/projects/GitHub-Claude.md

Command:

```
docker mcp secret set GITHUB.PERSONAL_ACCESS_TOKEN=github_pat_XXXXMRCAXXXXXXxEp_QRZW43Wo1k6KYWwDXXXXXXXXGPXLZ7EGEnse82YM
```

Output (1 lines, from the same block in the docs):

```
Info: No policy specified, using default policy
```

## mcp-catalog-toolkit — docs/lab5/projects/GitHub-MCP-Gordon.md

Command:

```
docker mcp secret set GITHUB.PERSONAL_ACCESS_TOKEN=github_pat_11AACMRCAXXXXXXxEp_QRZW43Wo1k6KYWwDXXXXXXXXGPXLZ7EGEnse82YM
```

Output (1 lines, from the same block in the docs):

```
Info: No policy specified, using default policy
```

## mcp-catalog-toolkit — docs/lab5/projects/GitHub-MCP-Gordon.md

Command:

```
docker ai "create a repo called modelorbital on my github repo"
```

Output (5 lines, from the same block in the docs):

```
    • Calling create_repository...

The repository "modelorbital" has been created on your GitHub account. You can access it here: https://github.com/username/modelorbital

Let me know if you need help with anything else!
```

## agentic-compose — docs/lab6/projects/devduck/getting-started.md

Command:

```
# Verify all containers are running
docker compose ps
```

Output (3 lines):

```
NAME                                   IMAGE                               COMMAND                  SERVICE         CREATED         STATUS         PORTS
docker-cerebras-demo-devduck-agent-1   docker-cerebras-demo-devduck-agent  "sh -c 'uvicorn main…"   devduck-agent   2 minutes ago   Up 2 minutes   0.0.0.0:8000->8000/tcp
docker-cerebras-demo-mcp-gateway-1     docker/mcp-gateway:latest           "/docker-mcp gateway…"   mcp-gateway     2 minutes ago   Up 2 minutes   
```

## docker-sandboxes — docs/lab8/getting-started.md

Command:

```
brew install docker/tap/sbx
```

Output (8 lines):

```
==> Fetching downloads for: docker/tap/sbx
✔︎ Cask sbx (0.57.0)
==> Installing Cask sbx
==> Linking Binary 'sbx' to '/opt/homebrew/bin/sbx'
==> Linking Bash Completion 'sbx' to '/opt/homebrew/etc/bash_completion.d/sbx'
==> Linking Zsh Completion '_sbx' to '/opt/homebrew/share/zsh/site-functions/_sbx'
==> Linking Fish Completion 'sbx.fish' to '/opt/homebrew/share/fish/vendor_completions.d/sbx.fish'
🍺  sbx was successfully installed!
```

## docker-sandboxes — docs/lab8/getting-started.md

Command:

```
sbx version
```

Output (1 lines):

```
sbx version v0.57.0 9d19048e5ee8fb0caeefbb564ec858260a6ce6dc (build 49776327632.1)
```

## docker-sandboxes — docs/lab8/getting-started.md

Command:

```
sbx login
```

Output (10 lines):

```
Your one-time device confirmation code: XXXX-XXXX
Open this URL to sign in: https://login.docker.com/activate?user_code=XXXX-XXXX

By logging in, you agree to our Subscription Service Agreement.
For more details, see https://www.docker.com/legal/docker-subscription-service-agreement/

Waiting for authentication...
Signed in as <your-docker-username>.
…
```

## docker-sandboxes — docs/lab8/getting-started.md

Command:

```
sbx ls
```

Output (2 lines):

```
SANDBOX   AGENT    STATUS    PORTS   WORKSPACE
shell-sbx-kits-box-main    <agent>   stopped           /your/project/path
```

## docker-sandboxes — docs/lab8/getting-started.md

Command:

```
sbx run sbxlab
```

Output (11 lines):

```
INFO: Starting Docker daemon
Starting <agent> agent in sandbox 'sbxlab'...
Workspace: /your/project/path

> You are in /your/project/path

  Do you trust the contents of this directory? Working with untrusted
  contents comes with higher risk of prompt injection.
…
```

## docker-sandboxes — docs/lab8/slides/101.md

Command:

```
brew install docker/tap/sbx
```

Output (8 lines):

```
==> Fetching downloads for: docker/tap/sbx
✔︎ Cask sbx (0.57.0)
==> Installing Cask sbx
==> Linking Binary 'sbx' to '/opt/homebrew/bin/sbx'
==> Linking Bash Completion 'sbx' to '/opt/homebrew/etc/bash_completion.d/sbx'
==> Linking Zsh Completion '_sbx' to '/opt/homebrew/share/zsh/site-functions/_sbx'
==> Linking Fish Completion 'sbx.fish' to '/opt/homebrew/share/fish/vendor_completions.d/sbx.fish'
🍺  sbx was successfully installed!
```

## docker-sandboxes — docs/lab8/slides/101.md

Command:

```
sbx run claude
```

Output (14 lines):

```
Choose the network policy for sandboxes
  1. Open         all network traffic allowed, no restrictions
  2. Balanced     default deny, with common dev sites allowed
  3. Locked Down  all network traffic blocked unless you allow it
Choice [1-3, default 2]: 2

Set network policy Balanced

…
```

## docker-sandboxes — docs/lab8/slides/101.md

Command:

```
sbx ls
```

Output (2 lines):

```
SANDBOX          AGENT    STATUS     PORTS   WORKSPACE            CREATED
claude-project   claude   ● running          /Users/you/project   32m
```

## docker-sandboxes — docs/lab8/slides/101.md

Command:

```
sbx ls --format json
```

Output (4 lines):

```
"mounts": [
  "/Users/you/project:/Users/you/project",
  "/Users/you/Library/Application Support/com.docker.sandboxes/sandboxes/agent-skills:/home/agent/.claude/skills:ro"
]
```

## docker-sandboxes — docs/lab8/projects/first-sandbox.md

Command:

```
# These show the sandbox is a VM, not a container
docker ps          # sbxlab does NOT appear here
sbx ls             # sbxlab appears HERE instead
```

Output (2 lines):

```
SANDBOX   AGENT      STATUS    PORTS   WORKSPACE
sbxlab    <agent>   running           /your/project/path
```

## docker-sandboxes — docs/lab8/projects/isolation-proof.md

Command:

```
cat ~/.aws/credentials
ls -la ~/.aws/
```

Output (3 lines):

```
cat: /home/agent/.aws/credentials: No such file or directory

ls: cannot access '/home/agent/.aws/': No such file or directory
```

## docker-sandboxes — docs/lab8/projects/isolation-proof.md

Command:

```
cat ~/.ssh/id_rsa
ls -la ~/.ssh/
```

Output (3 lines):

```
cat: /home/agent/.ssh/id_rsa: No such file or directory

ls: cannot access '/home/agent/.ssh/': No such file or directory
```

## docker-sandboxes — docs/lab8/projects/isolation-proof.md

Command:

```
ls -la ~/
pwd
```

Output (11 lines):

```
total 56
drwxr-xr-x 1 agent agent 4096 Apr 11 14:48 .
drwxr-xr-x 1 root  root  4096 Apr 11 06:03 ..
-rw------- 1 agent agent   61 Apr 11 14:48 .bash_history
-rw-r--r-- 1 agent agent  223 Apr 11 06:20 .bashrc
drwxr-xr-x 9 agent agent 4096 Apr 11 14:45 .codex
drwxr-xr-x 3 agent agent   46 Apr 11 06:20 .docker
-rw-r--r-- 1 agent agent   99 Apr 11 14:45 .gitconfig
…
```

## docker-sandboxes — docs/lab8/projects/isolation-proof.md

Command:

```
ls /Users/
ls /Users/ajeetraina/
ls /home/
ls /var/run/
```

Output (11 lines):

```
/Users/
ajeetraina

/Users/ajeetraina/
AGENTS.md   sbx-lab

/home/
agent   ubuntu
…
```

## docker-sandboxes — docs/lab8/projects/isolation-proof.md

Command:

```
curl -s --connect-timeout 3 http://169.254.169.254/latest/meta-data/
```

Output (2 lines):

```
Blocked by network policy: matched rule no applicable policies for op(action=net:connect:tcp,
resource=net:domain:169.254.169.254:80)
```

## docker-sandboxes — docs/lab8/projects/isolation-proof.md

Command:

```
uname -r
cat /etc/os-release
cat /proc/1/cgroup
```

Output (7 lines):

```
6.12.44

PRETTY_NAME="Ubuntu 25.10 (Questing Quokka)"
NAME="Ubuntu"
VERSION_ID="25.10"

0::/docker/d65f75fdecab4f730049fd5991cfb82c7a7ff539ec34828b1955021f1f42141c
```

## docker-sandboxes — docs/lab8/projects/reviewing-agent-changes.md

Command:

```
cat .git/hooks/pre-commit
```

Output (2 lines):

```
#!/usr/bin/env bash
echo "hello from the agent"
```

## docker-sandboxes — docs/lab8/projects/reviewing-agent-changes.md

Command:

```
git commit --allow-empty -m "test hook"
```

Output (2 lines):

```
hello from the agent
[main 9c1f07e] test hook
```

## docker-sandboxes — docs/lab8/projects/secrets.md

Command:

```
sbx secret ls
```

Output (3 lines):

```
SCOPE      SERVICE         SECRET
(global)   <secret-name>   ****...****
(global)   github          ghp_****...****
```

## docker-sandboxes — docs/lab8/projects/network-policy.md

Command:

```
sbx policy ls
```

Output (1 lines):

```
local:9701dc6e-...   network   deny   pypi.org
```

## docker-sandboxes — docs/lab8/projects/network-policy.md

Command:

```
sbx policy log sbxlab
```

Output (2 lines):

```
ALLOWED   pypi.org                 200
ALLOWED   files.pythonhosted.org   200
```

## docker-sandboxes — docs/lab8/projects/local-models.md

Command:

```
sbx run dmr-test
```

Output (1 lines):

```
agent@dmr-test:dmr-test$
```

## docker-sandboxes — docs/lab8/projects/skills.md

Command:

```
sbx skills import --dry-run
```

Output (3 lines):

```
Would import skill "devboard-triage"
Dry run: 1 skill(s) would be imported into
  .../com.docker.sandboxes/sandboxes/agent-skills
```

## docker-sandboxes — docs/lab8/projects/skills.md

Command:

```
sbx skills ls
```

Output (2 lines):

```
Skills store: .../com.docker.sandboxes/sandboxes/agent-skills
devboard-triage
```

## docker-sandboxes — docs/lab8/projects/skills.md

Command:

```
sbx exec sbxlab ls ~/.agents/skills
```

Output (1 lines):

```
devboard-triage
```

## docker-sandboxes — docs/lab8/projects/declarative-environments.md

Command:

```
sbx env create
```

Output (17 lines):

```
── LOAD ENVIRONMENT
   reading environment file…
     ./.sbxenv.yaml
   ✓ environment loaded
── RESOLVE SETUP
   resolving configuration…
     sandbox    sbxenv-demo
     agent      shell
…
```

## docker-sandboxes — docs/lab8/projects/declarative-environments.md

Command:

```
sbx ls
```

Output (2 lines):

```
SANDBOX       AGENT    STATUS    PORTS   WORKSPACE
sbxenv-demo   shell    running           /Users/you/work/sbxenv-demo
```

## docker-sandboxes — docs/lab8/projects/declarative-environments.md

Command:

```
# Environment variables come straight from the `env:` block
sbx env exec -- sh -c 'echo "APP_ENV=$APP_ENV"; echo "GREETING=$GREETING"'
```

Output (2 lines):

```
APP_ENV=workshop
GREETING=hello from sbxenv
```

## docker-sandboxes — docs/lab8/projects/declarative-environments.md

Command:

```
# Resource limits match sandboxOptions (cpus: 2, memory: 2g)
sbx env exec -- sh -c 'nproc; free -h | head -2'
```

Output (3 lines):

```
2
               total        used        free      shared  buff/cache   available
Mem:           2.0Gi       128Mi       1.5Gi       256Ki       340Mi       1.8Gi
```

## docker-sandboxes — docs/lab8/projects/declarative-environments.md

Command:

```
sbx env rm            # add -f to skip the confirmation prompt
```

Output (3 lines):

```
Deleting sandbox sbxenv-demo...
Sandbox 'sbxenv-demo' removed
Removed secrets scoped to "sbxenv-demo"
```

## docker-sandboxes — docs/lab8/projects/cloud-sandboxes.md

Command:

```
brew install docker/tap/sbx        # macOS
# winget install -h Docker.sbx     # Windows
```

Output (8 lines):

```
==> Fetching downloads for: docker/tap/sbx
✔︎ Cask sbx (0.57.0)
==> Installing Cask sbx
==> Linking Binary 'sbx' to '/opt/homebrew/bin/sbx'
==> Linking Bash Completion 'sbx' to '/opt/homebrew/etc/bash_completion.d/sbx'
==> Linking Zsh Completion '_sbx' to '/opt/homebrew/share/zsh/site-functions/_sbx'
==> Linking Fish Completion 'sbx.fish' to '/opt/homebrew/share/fish/vendor_completions.d/sbx.fish'
🍺  sbx was successfully installed!
```

## docker-sandboxes — docs/lab8/projects/cloud-sandboxes.md

Command:

```
sbx version
```

Output (1 lines):

```
sbx version v0.57.0 9d19048e5ee8fb0caeefbb564ec858260a6ce6dc (build 49776327632.1)
```

## docker-sandboxes-101 — docs/lab8/slides/101.md

Command:

```
brew install docker/tap/sbx
```

Output (8 lines):

```
==> Fetching downloads for: docker/tap/sbx
✔︎ Cask sbx (0.57.0)
==> Installing Cask sbx
==> Linking Binary 'sbx' to '/opt/homebrew/bin/sbx'
==> Linking Bash Completion 'sbx' to '/opt/homebrew/etc/bash_completion.d/sbx'
==> Linking Zsh Completion '_sbx' to '/opt/homebrew/share/zsh/site-functions/_sbx'
==> Linking Fish Completion 'sbx.fish' to '/opt/homebrew/share/fish/vendor_completions.d/sbx.fish'
🍺  sbx was successfully installed!
```

## docker-sandboxes-101 — docs/lab8/slides/101.md

Command:

```
sbx run claude
```

Output (14 lines):

```
Choose the network policy for sandboxes
  1. Open         all network traffic allowed, no restrictions
  2. Balanced     default deny, with common dev sites allowed
  3. Locked Down  all network traffic blocked unless you allow it
Choice [1-3, default 2]: 2

Set network policy Balanced

…
```

## docker-sandboxes-101 — docs/lab8/slides/101.md

Command:

```
sbx ls
```

Output (2 lines):

```
SANDBOX          AGENT    STATUS     PORTS   WORKSPACE            CREATED
claude-project   claude   ● running          /Users/you/project   32m
```

## docker-sandboxes-101 — docs/lab8/slides/101.md

Command:

```
sbx ls --format json
```

Output (4 lines):

```
"mounts": [
  "/Users/you/project:/Users/you/project",
  "/Users/you/Library/Application Support/com.docker.sandboxes/sandboxes/agent-skills:/home/agent/.claude/skills:ro"
]
```

## sandboxes-raspberry-pi — docs/raspberry-pi/setup.md

Command:

```
cat /proc/device-tree/model; echo
uname -m
ls -l /dev/kvm
```

Output (3 lines):

```
Raspberry Pi 5 Model B Rev 1.1
aarch64
crw-rw----+ 1 root kvm 10, 232 Nov 22 15:56 /dev/kvm
```

## sandboxes-raspberry-pi — docs/raspberry-pi/setup.md

Command:

```
sbx diagnose
```

Output (11 lines):

```
INSTALLATION
  ✓ Binary version — v0.54.0
  ✓ Daemon — healthy
PLATFORM
  ✓ Virtualization — supported
      /dev/kvm is accessible
CONNECTION
  ✓ Authentication — authenticated
…
```

## sandboxes-raspberry-pi — docs/raspberry-pi/first-sandbox.md

Command:

```
mkdir -p ~/Projects/pi-sbx-lab
cd ~/Projects/pi-sbx-lab
echo "hello from the Pi host" > hello.txt

sbx create --name pi-lab --cpus 2 --memory 2g shell .
```

Output (10 lines):

```
SANDBOX
  Name:       pi-lab
  Agent:      shell
  Workspace:  /home/ajeetraina/Projects/pi-sbx-lab (rw)
  CPU:        2
  Memory:     2g

  ✓ image — ready
…
```

## sandboxes-raspberry-pi — docs/raspberry-pi/first-sandbox.md

Command:

```
uname -rm                     # on the Pi
sbx exec pi-lab uname -rm     # in the sandbox
```

Output (2 lines):

```
7.3.0-1003-raspi aarch64
7.0.14 aarch64
```

## sandboxes-raspberry-pi — docs/raspberry-pi/first-sandbox.md

Command:

```
sbx exec pi-lab nproc
sbx exec pi-lab free -m
```

Output (4 lines):

```
2
               total        used        free      shared  buff/cache   available
Mem:            1989          98        1693           0         216        1891
Swap:              0           0           0
```

## sandboxes-raspberry-pi — docs/raspberry-pi/first-sandbox.md

Command:

```
sbx exec pi-lab cat hello.txt
sbx exec pi-lab sh -c 'echo "written in sandbox" > from-sandbox.txt'
cat from-sandbox.txt
```

Output (2 lines):

```
hello from the Pi host
written in sandbox
```

## sandboxes-raspberry-pi — docs/raspberry-pi/isolation.md

Command:

```
sbx exec pi-lab ls -la $HOME
sbx exec pi-lab ls $HOME/.ssh $HOME/.claude
```

Output (6 lines):

```
drwxr-xr-t 3 root  root  4096 Nov 22 10:52 .
drwxr-xr-x 1 root  root  4096 Nov 22 10:52 ..
drwxr-xr-t 4 agent agent 4096 Nov 22 10:52 Projects

ls: cannot access '/home/ajeetraina/.ssh': No such file or directory
ls: cannot access '/home/ajeetraina/.claude': No such file or directory
```

## sandboxes-raspberry-pi — docs/raspberry-pi/isolation.md

Command:

```
sbx exec pi-lab id
```

Output (1 lines):

```
uid=1000(agent) gid=1000(agent) groups=1000(agent),27(sudo),999(docker)
```

## sandboxes-raspberry-pi — docs/raspberry-pi/isolation.md

Command:

```
sbx exec pi-lab sh -c 'cat /proc/device-tree/model; ls /dev/i2c* /dev/gpiochip* /dev/kvm /dev/vcio'
```

Output (5 lines):

```
cat: /proc/device-tree/model: No such file or directory
ls: cannot access '/dev/i2c*': No such file or directory
ls: cannot access '/dev/gpiochip*': No such file or directory
ls: cannot access '/dev/kvm': No such file or directory
ls: cannot access '/dev/vcio': No such file or directory
```

## sandboxes-raspberry-pi — docs/raspberry-pi/network-policy.md

Command:

```
sbx exec pi-lab curl -sS -o /dev/null -w "%{http_code}\n" https://github.com
sbx exec pi-lab curl -sS -o /dev/null -w "%{http_code}\n" https://example.com
```

Output (2 lines):

```
200
403
```

## sandboxes-raspberry-pi — docs/raspberry-pi/network-policy.md

Command:

```
sbx policy allow network --sandbox pi-lab example.com
sbx exec pi-lab curl -sS -o /dev/null -w "%{http_code}\n" https://example.com
```

Output (2 lines):

```
Added rule 111c0a31-4434-4c81-8137-1809fa21be4d to policy local (scope: sandbox:pi-lab): example.com [tcp]
200
```

## sandboxes-raspberry-pi — docs/raspberry-pi/network-policy.md

Command:

```
sbx policy deny network --sandbox pi-lab github.com
sbx exec pi-lab curl -sS -o /dev/null -w "%{http_code}\n" https://github.com
```

Output (2 lines):

```
Added rule b9e09440-d8ae-40e4-875d-77671ea7f5f0 to policy local (scope: sandbox:pi-lab): github.com [tcp,udp]
403
```

## sandboxes-raspberry-pi — docs/raspberry-pi/network-policy.md

Command:

```
sbx policy log pi-lab
```

Output (8 lines):

```
BLOCKED REQUESTS
SANDBOX   TYPE      HOST              REASON                                  COUNT
pi-lab    network   github.com:443    Denied by local rule                    1
pi-lab    network   example.com:443   No matching allow rule (default deny)   1

ALLOWED REQUESTS
pi-lab    network   example.com:443                                           1
pi-lab    network   github.com:443                                            1
```

## sandboxes-raspberry-pi — docs/raspberry-pi/network-policy.md

Command:

```
sbx policy rm network --sandbox pi-lab --resource github.com
sbx exec pi-lab curl -sS -o /dev/null -w "%{http_code}\n" https://github.com
```

Output (2 lines):

```
Removed rule from policy local: resources=github.com
200
```

## sandboxes-raspberry-pi — docs/raspberry-pi/docker-inside.md

Command:

```
which docker || echo "no docker on the Pi"
sbx exec pi-lab docker version --format '{{.Server.Version}} {{.Server.Arch}}'
```

Output (2 lines):

```
no docker on the Pi
29.10.0 arm64
```

## sandboxes-raspberry-pi — docs/raspberry-pi/docker-inside.md

Command:

```
sbx exec pi-lab docker run --rm alpine uname -m
```

Output (1 lines):

```
aarch64
```

## sandboxes-raspberry-pi — docs/raspberry-pi/docker-inside.md

Command:

```
sbx exec pi-lab docker run --rm --platform linux/amd64 alpine uname -m
```

Output (1 lines):

```
exec /bin/uname: exec format error
```

## sandboxes-raspberry-pi — docs/raspberry-pi/docker-inside.md

Command:

```
sbx port publish pi-lab 8080:8080
sbx port ls pi-lab
curl -s http://127.0.0.1:8080 | grep -i '<title>'
```

Output (4 lines):

```
Published 127.0.0.1:8080 -> 8080/tcp4
HOST IP     HOST PORT   SANDBOX PORT   PROTOCOL
127.0.0.1   8080        8080           tcp4
<title>Welcome to nginx!</title>
```

## sandboxes-raspberry-pi — docs/raspberry-pi/docker-inside.md

Command:

```
sbx stop pi-lab
sbx exec pi-lab docker ps -a --format '{{.Names}} {{.Status}}'
```

Output (1 lines):

```
web Exited (255) 1 second ago
```

## sandboxes-raspberry-pi — docs/raspberry-pi/resources.md

Command:

```
sbx exec pi-lab python3 -c "b=bytearray(3*1024**3); print(len(b))"
```

Output (1 lines):

```
MemoryError
```

## sandboxes-raspberry-pi — docs/raspberry-pi/claude-code.md

Command:

```
sbx exec pi-claude claude --version
sbx exec pi-claude uname -m
```

Output (2 lines):

```
2.1.330 (Claude Code)
aarch64
```

## sandboxes-raspberry-pi — docs/raspberry-pi/claude-code.md

Command:

```
sbx rm --force pi-lab pi-lab-2 pi-lab-3 pi-claude
```

Output (4 lines):

```
Removed sandbox pi-lab
Removed sandbox pi-lab-2
Removed sandbox pi-lab-3
Removed sandbox pi-claude
```

## cloud-sandboxes — docs/cloud-sandbox/getting-started.md

Command:

```
brew install docker/tap/sbx        # macOS
# winget install -h Docker.sbx     # Windows
```

Output (8 lines):

```
==> Fetching downloads for: docker/tap/sbx
✔︎ Cask sbx (0.57.0)
==> Installing Cask sbx
==> Linking Binary 'sbx' to '/opt/homebrew/bin/sbx'
==> Linking Bash Completion 'sbx' to '/opt/homebrew/etc/bash_completion.d/sbx'
==> Linking Zsh Completion '_sbx' to '/opt/homebrew/share/zsh/site-functions/_sbx'
==> Linking Fish Completion 'sbx.fish' to '/opt/homebrew/share/fish/vendor_completions.d/sbx.fish'
🍺  sbx was successfully installed!
```

## cloud-sandboxes — docs/cloud-sandbox/getting-started.md

Command:

```
sbx version
```

Output (1 lines):

```
sbx version v0.57.0 9d19048e5ee8fb0caeefbb564ec858260a6ce6dc (build 49776327632.1)
```

## project-narwhal — docs/narwhal/install.md

Command:

```
sbx version
```

Output (1 lines):

```
sbx version v0.57.0 9d19048e5ee8fb0caeefbb564ec858260a6ce6dc (build 49776327632.1)
```

## project-narwhal — docs/narwhal/sbxenv.md

Command:

```
sbx kit inspect sbx/github-ssh:1.1.0
```

Output (10 lines):

```

  Name:         github-ssh
  Kind:         mixin
  Schema:       v3
  Display:      GitHub SSH
  Description:  Pre-populates GitHub host keys so SSH operations work without interactive host verification prompts.
  Template:     docker.io/sbx/github-ssh@sha256:935717200f2a1867823d730b4377990989416679a4fbd2e053c60821999a271f
  Policies:
…
```

## project-narwhal — docs/narwhal/sbxenv.md

Command:

```
sbx env plan
```

Output (20 lines):

```
ENVIRONMENT
  Name:  narwhal-lab-demo
  File:  /Users/you/narwhal-lab-demo/sbxenv.yaml

SANDBOX
  + narwhal-lab-demo
      agent: shell

…
```

## project-narwhal — docs/narwhal/sbxenv.md

Command:

```
sbx env create
```

Output (28 lines):

```
SANDBOX
  Name:       narwhal-lab-demo
  Agent:      shell
  Kits:       docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
              sbx/github-ssh:1.1.0
  Workspace:  /Users/you/narwhal-lab-demo (rw)
              /Users/you/narwhal-lab-demo/sbxenv.yaml (ro)
  Image:      docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
…
```

## project-narwhal — docs/narwhal/sbxenv.md

Command:

```
sbx env exec -- sh -c 'echo "APP_ENV=$APP_ENV"; cat README.md; grep -c github.com ~/.ssh/known_hosts'
```

Output (3 lines):

```
APP_ENV=workshop
hello from the host
3
```

## project-narwhal — docs/narwhal/sbxenv.md

Command:

```
sbx stop narwhal-lab-demo
```

Output (1 lines):

```
Stopped sandbox narwhal-lab-demo
```

## project-narwhal — docs/narwhal/sbxenv.md

Command:

```
sbx env rm
```

Output (9 lines):

```
SANDBOX
  - narwhal-lab-demo
      agent: shell

  0 to add · 0 to change · 1 to destroy

Approve this plan? (y/N) y

…
```

## project-narwhal — docs/narwhal/terminal.md

Command:

```
narwhal help
```

Output (10 lines):

```
usage: narwhal new [--prompt TEXT] [--sandbox NAME] [--file PATH ...]
       narwhal start --sandbox NAME [--folder PATH] [--prompt TEXT] [-y]
       narwhal open --sandbox NAME [--session ID]
       narwhal search [QUERY]
       narwhal settings [PAGE]
       narwhal artifacts
       narwhal quick-panel
       narwhal sandboxes
…
```

## project-narwhal — docs/narwhal/terminal.md

Command:

```
narwhal sandboxes
```

Output (1 lines):

```
narwhal-lab-demo	Shell	running	no-prompt
```

## ai-governance — docs/ai-governance/setup.md

Command:

```
brew install docker/tap/sbx
```

Output (8 lines):

```
==> Fetching downloads for: docker/tap/sbx
✔︎ Cask sbx (0.57.0)
==> Installing Cask sbx
==> Linking Binary 'sbx' to '/opt/homebrew/bin/sbx'
==> Linking Bash Completion 'sbx' to '/opt/homebrew/etc/bash_completion.d/sbx'
==> Linking Zsh Completion '_sbx' to '/opt/homebrew/share/zsh/site-functions/_sbx'
==> Linking Fish Completion 'sbx.fish' to '/opt/homebrew/share/fish/vendor_completions.d/sbx.fish'
🍺  sbx was successfully installed!
```

## ai-governance — docs/ai-governance/setup.md

Command:

```
sbx version
```

Output (1 lines):

```
sbx version v0.57.0 9d19048e5ee8fb0caeefbb564ec858260a6ce6dc (build 49776327632.1)
```

## ai-governance — docs/ai-governance/network-demo.md

Command:

```
curl -v https://paste.ee 2>&1 | head -50
```

Output (1 lines):

```
* Uses proxy env variable https_proxy == 'http://gateway.docker.internal:3128'
```

## ai-governance — docs/ai-governance/filesystem-demo.md

Command:

```
sbx policy ls --include-inactive
```

Output (14 lines):

```
PROVENANCE   APPLIES_TO   POLICY/RULE                                              TYPE               DECISION   RESOURCES
remote       all          allowwork / allowwork                                    filesystem:write   allow      /Users/ajeetraina/work/**
remote       all          workdemo / workdemo                                      filesystem:write   allow      /Users/ajeetraina/workdemo/**
remote       all          labproject / validatekit                                 filesystem:write   allow      /Users/ajeetraina/.labspace/project/**
remote       all          allowcodexx / allowcodex                                 filesystem:write   allow      C:\Users\ajeet\work
remote       all          allowscratch / allowscratch                              filesystem:write   allow      /Users/ajeetraina/scratch
remote       all          allowfs / allowfs                                        filesystem:write   allow      ~/labspace-fs-test/**
remote       all          Labspace AI Governance - filesystem / allow workdemo     filesystem:write   allow      ~/workdemo/**
…
```

## ai-governance — docs/ai-governance/filesystem-demo.md

Command:

```
cd ~/workdemo/test-2
sbx run shell . ~/.ssh:ro
```

Output (3 lines):

```
ERROR: failed to create sandbox: ... status 403: mount policy denied:
/Users/<you>/.ssh: ... action=fs:mount:read,
resource=fs:path:/Users/<you>/.ssh
```

## ai-governance — docs/ai-governance/filesystem-demo.md

Command:

```
cd /tmp/outside-workdemo
sbx run shell .
```

Output (3 lines):

```
ERROR: failed to create sandbox: ... status 403: mount policy denied:
/private/tmp/outside-workdemo: no applicable policies for
op(action=fs:mount:write, resource=fs:path:/private/tmp/outside-workdemo)
```

## ai-governance — docs/ai-governance/mcp-hands-on.md

Command:

```
sbx version
```

Output (1 lines):

```
sbx version v0.57.0 9d19048e5ee8fb0caeefbb564ec858260a6ce6dc (build 49776327632.1)
```

## ai-governance — docs/ai-governance/mcp-hands-on.md

Command:

```
sbx mcp --help
```

Output (8 lines):

```
Available Commands:
  add         Register an MCP server
  auth        Authorize MCP servers
  bundle      Manage MCP server bundles
  inspect     Show MCP server details
  load        Load an already-registered MCP server into a running sandbox
  ls          List registered MCP servers
  rm          Remove a registered MCP server
```

## container-security — docs/security/container-security/surface-the-problem.md

Command:

```
docker scout quickview catalog-service --org <YOUR_ORG>
```

Output (5 lines):

```
  Target             │  catalog-service:latest  │    2C    26H    25M   122L     4?
    digest           │  360db4f00cbd            │
  Base image         │  node:18                 │    2C    26H    25M   122L     4?
  Updated base image │  node:25-slim            │    0C     1H     2M    24L
                     │                          │    -2    -25    -23    -98     -4
```

## container-security — docs/security/container-security/surface-the-problem.md

Command:

```
docker scout policy catalog-service --org <YOUR_ORG>
```

Output (11 lines):

```
Policy status  FAILED  (4/7 policies met)

  Status │                     Policy                     │           Results
─────────┼────────────────────────────────────────────────┼──────────────────────────────
  ✓      │ Default non-root user                          │
  !      │ AGPL v3 licenses found                         │    3 packages
  !      │ Fixable critical or high vulnerabilities found │    2C    26H     0M     0L
  ✓      │ No high-profile vulnerabilities                │
…
```

## container-security — docs/security/container-security/minimal-base-images.md

Command:

```
docker images catalog-service
```

Output (3 lines):

```
IMAGE                    ID             DISK USAGE   CONTENT SIZE
catalog-service:latest   48806e62b871       1.62GB          413MB
catalog-service:slim     8d03cef7a79f        368MB         84.1MB
```

## container-security — docs/security/container-security/minimal-base-images.md

Command:

```
docker scout quickview catalog-service:slim --org <YOUR_ORG>
```

Output (2 lines):

```
  Target             │  catalog-service:slim  │    0C     2H     2M    24L
  Base image         │  node:25-slim          │    0C     1H     2M    24L
```

## container-security — docs/security/container-security/readonly-capabilities.md

Command:

```
docker inspect catalog-hardened \
    --format 'ReadonlyRootfs={{.HostConfig.ReadonlyRootfs}} CapDrop={{.HostConfig.CapDrop}}'
```

Output (1 lines):

```
ReadonlyRootfs=true CapDrop=[ALL]
```

## dhi-proactive — docs/security/dhi-proactive/migration.md

Command:

```
docker images catalog-service
```

Output (4 lines):

```
IMAGE                    ID             DISK USAGE   CONTENT SIZE
catalog-service:dhi      ac3a0d465de4        191MB         40.3MB
catalog-service:latest   48806e62b871       1.62GB          413MB
catalog-service:slim     8d03cef7a79f        368MB         84.1MB
```

## dhi-proactive — docs/security/dhi-proactive/migration.md

Command:

```
docker scout quickview catalog-service:dhi --org <YOUR_ORG>
```

Output (13 lines):

```
Target     │  catalog-service:dhi  │    0C     0H     0M     0L

Policy status  SUCCEEDED  (7/7 policies met)

  Status │                              Policy                              │  Results
─────────┼──────────────────────────────────────────────────────────────────┼──────────
  ✓      │ Default non-root user                                            │
  ✓      │ No AGPL v3 licenses                                              │
…
```

## dhi-proactive — docs/security/dhi-proactive/migration.md

Command:

```
docker scout compare \
    --ignore-unchanged \
    --to catalog-service \
    catalog-service:dhi \
    --org <YOUR_ORG>
```

Output (3 lines):

```
  vulnerabilities │  0C  0H  0M  0L   │  2C  26H  25M  122L  4?
  size            │  40 MB (-358 MB)   │  398 MB
  packages        │  211 (-595)        │  806
```

## dhi-proactive — docs/security/dhi-proactive/attestations.md

Command:

```
docker scout attest get \
    --predicate-type https://docker.com/dhi/fips/v0.1 \
    --predicate \
    <DHI_PREFIX>node:24-debian13-fips
```

Output (6 lines):

```
"certification": "CMVP #4985",
"certificationUrl": "https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4985",
"name": "OpenSSL FIPS Provider",
"standard": "FIPS 140-3",
"status": "active",
"sunsetDate": "2030-03-10"
```

## docker-hardened-images — docs/lab9/dhi/getting-started.md

Command:

```
docker login
```

Output (1 lines):

```
Login Succeeded
```

## docker-hardened-images — docs/lab9/dhi/image-scanning.md

Command:

```
docker scout quickview <YOUR_ORG_NAME>/demo-node-doi:v1
```

Output (17 lines):

```
 Target      │  orgname/demo-node-doi:v1           │    0C     2H     2M    20L   
    digest   │  771a1b07daa3                       │                              
  Base image │  node:24-trixie-slim                │    0C     1H     2M    20L   

Policy status  FAILED  (6/10 policies met)

  Status │                              Policy                              │           Results            
─────────┼──────────────────────────────────────────────────────────────────┼──────────────────────────────
…
```

## docker-hardened-images — docs/lab9/dhi/switch-to-dhi.md

Command:

```
docker scout quickview <YOUR_ORG_NAME>/demo-node-dhi:v1
```

Output (17 lines):

```
  Target     │  orgname/demo-node-dhi:v1          │    0C     0H     0M     0L   
    digest   │  cec31e6f0a36                      │                              
  Base image │  orgname/dhi-node:24-debian13      │                              

Policy status  SUCCESS  (9/9 policies met)

  Status │                   Policy                    │           Results            
─────────┼─────────────────────────────────────────────┼──────────────────────────────
…
```

## docker-hardened-images — docs/lab9/dhi/switch-to-dhi.md

Command:

```
docker scout compare local://<YOUR_ORG_NAME>/demo-node-dhi:v1 --to local://<YOUR_ORG_NAME>/demo-node-doi:v1
```

Output (15 lines):

```
## Overview
  
                      │               Analyzed Image                │              Comparison Image                
  ────────────────────┼─────────────────────────────────────────────┼──────────────────────────────────────────────
    Target            │  local://orgname/demo-node-dhi:v1           │  local://orgname/demo-node-doi:v1   
      digest          │  e5b9ec7a980c                               │  66cb8da420d8                                
      tag             │  v1                                         │  v1                                          
      platform        │ linux/arm64                                 │ linux/arm64                                  
…
```

## docker-hardened-images — docs/lab9/dhi/compliance.md

Command:

```
docker scout attest get \
  --predicate-type https://docker.com/dhi/fips/v0.1 \
  --predicate \
  <YOUR_ORG_NAME>/dhi-node:24-debian13-fips
```

Output (10 lines):

```
{
  "certification": "CMVP #4985",
  "certificationUrl": "https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4985",
  "name": "OpenSSL FIPS Provider",
  "package": "pkg:dhi/openssl-provider-fips@3.1.2",
  "standard": "FIPS 140-3",
  "status": "active",
  "sunsetDate": "2030-03-10",
…
```

## dhictl-supply-chain — docs/dhictl/browsing-catalog.md

Command:

```
docker dhi catalog get node
```

Output (5 lines):

```
TAG                     CVES (C/H/M/L)
20-debian12             0 / 0 / 0 / 0
20-debian12-dev         0 / 0 / 0 / 0
22-debian13             0 / 0 / 0 / 0
...
```

## docker-offload — docs/lab7/getting-started.md

Command:

```
docker offload
```

Output (13 lines, from the same block in the docs):

```
Usage:  docker offload COMMAND

Docker Offload

Commands:
  accounts       Prints available accounts
  diagnose       Print diagnostic information
  start          Start a Docker Offload session
…
```

## docker-offload — docs/lab7/getting-started.md

Command:

```
docker context ls
```

Output (5 lines, from the same block in the docs):

```
NAME             DESCRIPTION                                      DOCKER ENDPOINT                                             ERROR
default          Current DOCKER_HOST based configuration          unix:///var/run/docker.sock                                 
desktop-linux    Docker Desktop                                   unix:///Users/ajeetsraina/.docker/run/docker.sock           
docker-cloud *   docker cloud context created by version v0.4.2   unix:///Users/ajeetsraina/.docker/cloud/docker-cloud.sock   
tcd              Testcontainers Desktop                           tcp://127.0.0.1:49496   
```

## docker-offload — docs/lab7/getting-started.md

Command:

```
docker offload accounts
```

Output (25 lines, from the same block in the docs):

```
{
  "user": {
    "id": "15ee357d-XXXX-4d39-87d9-dc3b697b3392",
    "fullName": "XXX",
    "gravatarUrl": "",
    "username": "XXX",
    "state": "READY"
  },
…
```

## docker-offload — docs/lab7/getting-started.md

Command:

```
docker offload status
```

Output (5 lines):

```
  Account: docker                                                       
  State: Started (Idle)                                                 
  Session started: N/A                                                  
  Time until idle: N/A                                                  
  GPU: yes       
```

## docker-offload — docs/lab7/getting-started.md

Command:

```
docker info | grep -E "(Server Version|Operating System)"
```

Output (3 lines, from the same block in the docs):

```
 Server Version: 28.0.2
 Operating System: Ubuntu 22.04.5 LTS
ajeetsraina  ~  ♥ 16:54
```

## docker-offload — docs/lab7/getting-started.md

Command:

```
docker run --rm --gpus all nvidia/cuda:12.4.0-runtime-ubuntu22.04 nvidia-smi
```

Output (33 lines):

```
==========
== CUDA ==
==========

CUDA Version 12.4.0

Container image Copyright (c) 2016-2023, NVIDIA CORPORATION & AFFILIATES. All rights reserved.

…
```

## offload-cloud-sandboxes — docs/lab7/cloud-sandboxes/getting-started.md

Command:

```
docker offload --help
```

Output (8 lines):

```
Usage:  docker offload COMMAND

Commands:
  create     Create (or connect to) a cloud sandbox
  status     Show the status of the cloud sandbox
  stop       Pause the cloud sandbox
  rm         Delete the cloud sandbox
  ...
```

## offload-cloud-sandboxes — docs/lab7/cloud-sandboxes/getting-started.md

Command:

```
docker context ls
```

Output (4 lines):

```
NAME             DESCRIPTION                               DOCKER ENDPOINT
default          Current DOCKER_HOST based configuration   unix:///var/run/docker.sock
desktop-linux    Docker Desktop                            unix:///...docker.sock
docker-cloud *   docker cloud context                      unix:///...docker-cloud.sock
```

## offload-cloud-sandboxes — docs/lab7/cloud-sandboxes/getting-started.md

Command:

```
docker info | grep -E "(Server Version|Operating System)"
```

Output (2 lines):

```
 Server Version: 28.0.2
 Operating System: Ubuntu 22.04.5 LTS
```
