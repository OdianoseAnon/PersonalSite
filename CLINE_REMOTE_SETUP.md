Cline Remote Setup
recorded 2026-12-23, Windows, Windows PowerShell 5.1

objective
     give Cline, running inside VS Code on this machine, working access to this project's GitHub remote
     as OdianoseAnon, so it can read, commit, and push without being driven step by step.

     context:
          account         OdianoseAnon      https://github.com/OdianoseAnon
          account id      232438192
          remote          https://github.com/OdianoseAnon/PersonalSite.git
          workspace       c:\Users\YMMSW\OneDrive\Documents\Programming files\Projects\PersonalSite
          shell           Windows PowerShell 5.1, the VS Code integrated terminal
          on the remote   main sits level with origin/main at commit 0fe2494

     status, every line below checked on this machine:
          ✅ git                 2.56.1.windows.2   C:\Program Files\Git\cmd\git.exe
          ✅ gh                  2.108.0            C:\Program Files\GitHub CLI\gh.exe
          ✅ gh sign in          keyring            OdianoseAnon, scopes gist read:org repo workflow
          ✅ python              3.15.3             Microsoft Store build
          ✅ node                26.15.1            fnm 1.39.0, on the path through the PowerShell profile
          ✅ npm                 11.21.3
          ✅ script policy       RemoteSigned       current user
          ✅ git identity        OdianoseAnon       232438192+OdianoseAnon@users.noreply.github.com
          ✅ remote              origin             main in sync, last commit 0fe2494
          ⚠️ workspace           inside OneDrive    OneDrive can lock files under .git mid operation

     task: read what the first audit found
          steps
               this was the state on 2026-12-23, before anything was installed
                    ✅ winget              C:\Users\YMMSW\AppData\Local\Microsoft\WindowsApps\winget.exe
                    ❌ git                 not installed, not on the path
                    ❌ gh                  not installed, not in C:\Program Files\GitHub CLI
                    ❌ node and npm        not installed, only needed if the site has a build step
                    ⚠️ python              a Microsoft Store stub only
                    ⚠️ script policy       Undefined at every scope, which behaves like Restricted
                    ❌ ssh keys            C:\Users\YMMSW\.ssh does not exist
                    ❌ gh sign in          not signed in anywhere
                    ✅ stored credential   found on the second pass, Credential Manager held git:https://github.com
          note:
               the script policy is what broke Cline's terminal
               VS Code loads a helper called shellIntegration.ps1 to read command output
               VS Code ships that helper inside its own installation folder
               with scripts blocked the helper never starts
               Cline then reports Command completion could not be observed

     task: follow how this machine got here
          steps
               2026-12-23   git 2.56.1.windows.2, gh 2.108.0, python 3.15.3 and node 26.15.1 installed
               2026-12-23   VS Code restarted, so git and gh became visible to the terminal
               2026-12-23   script policy set to RemoteSigned for the current user
               2026-12-23   git identity written, credential helper set to manager
               2026-12-23   PowerShell profile created, fnm env runs there, node and npm resolve
               2026-12-23   repository started with git init -b main, origin attached, .gitignore added
               2026-12-23   first commit 49f1a24 pushed, author and committer both resolve to OdianoseAnon
               2026-12-23   fa68f55 and 0fe2494 pushed after it
               2026-12-23   gh auth login done by hand, keyring sign in, scopes gist read:org repo workflow
               2026-12-23   repositories listed through gh, 24 owned, 4 as collaborator, 28 in reach

     task: install the tooling
          steps
               1  install git
                    winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements
               2  let PowerShell run local scripts for the current user
                    Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
               3  install the github cli
                    winget install --id GitHub.cli -e --source winget --accept-package-agreements --accept-source-agreements
               4  install node, only if the site needs a build step or a dev server
                    winget install --id OpenJS.NodeJS.LTS -e --source winget --accept-package-agreements --accept-source-agreements
               5  close every VS Code window and reopen the folder
                    a new binary only reaches a terminal path in a new process
               6  check what landed
                    git --version
                    gh --version
                    node -v
                    npm -v
          note:
               open the folder in VS Code first, then the integrated terminal with ctrl and the backtick key
               -e keeps winget on an exact id match, so it cannot pick a look alike package
               gh installs into C:\Program Files\GitHub CLI and raises a UAC prompt, click yes
               winget list --id GitHub.cli should show GitHub CLI, GitHub.cli, 2.108.0
               the script policy change needs no admin rights
               RemoteSigned allows local scripts and still blocks unsigned downloads
               if a restart is impossible, refresh the current session instead
                    $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
               without winget, gh still installs by hand
                    download gh_<version>_windows_amd64.msi from https://github.com/cli/cli/releases/latest
                    run it, next, install, finish, yes at the UAC prompt
                    open a new terminal, the installer appends C:\Program Files\GitHub CLI to the machine path
                    use the arm64 build on ARM machines
               a portable zip works too, no installer and no admin
                    unzip gh_<version>_windows_amd64.zip into C:\Users\YMMSW\AppData\Local\Programs\GitHub CLI
                    add that folder to the user path in System Properties, Environment Variables

     task: sign in as OdianoseAnon
          before you start:
               Cline's terminal is not interactive
               it cannot answer a prompt and it cannot finish a browser flow
               run this task yourself in the VS Code terminal, then tell Cline the sign in is done
          steps
               7  start the sign in
                    gh auth login
               8  answer the prompts in this order
                    What account do you want to log into            GitHub.com
                    preferred protocol for Git operations          HTTPS
                    Authenticate Git with your GitHub credentials  Yes
                    how you would like to authenticate             Login with a web browser
               9  copy the eight character code shown, press enter, then paste it at https://github.com/login/device
                    sign in as OdianoseAnon and approve
               10 confirm
                    gh auth status
                    git config --global --get credential.helper
          note:
               answering Yes to the Git question runs gh auth setup-git, which is what wires the helper
               expect ✓ logged in to github.com account OdianoseAnon, backed by the Windows keyring
               expect credential.helper to read manager, or gh auth git-credential
               the token is short lived, gh refreshes it before it expires, nothing to do by hand
          alternative, a personal access token, for when the browser flow is blocked:
               create a fine grained token at https://github.com/settings/personal-access-tokens/new
               scope it to OdianoseAnon/PersonalSite and give it Contents, Read and write
               add Workflows only if Actions will be added
               feed it in from memory so it never lands in shell history
                    $sec  = Read-Host -AsSecureString 'PAT'
                    $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec)
                    $tok  = [Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
                    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
                    $tok | gh auth login --with-token
                    Remove-Variable tok, sec, bstr
               never paste a token into chat and never commit one
               storage afterwards belongs to Credential Manager and the gh config, not to this repository

     task: set the commit identity
          steps
               git config --global user.name  OdianoseAnon
               git config --global user.email 232438192+OdianoseAnon@users.noreply.github.com
               git config --global credential.helper manager
               git config --global init.defaultBranch main
               git config --global core.autocrlf true
               git config --global pull.ff only
               git config --global core.editor "code --wait"
          note:
               the email must be verified on the account, or use the noreply form
               the public profile email is empty, so this document uses 232438192+OdianoseAnon@users.noreply.github.com
               with that form GitHub links the commit to OdianoseAnon, which is how 49f1a24 shows on the site
               the identity is only a label, the sign in is what proves the account

     task: connect this folder to the remote
          steps
               11 attach the folder to the remote, the folder was empty at the time
                    git clone https://github.com/OdianoseAnon/PersonalSite.git .
               12 or link it without cloning
                    git init -b main
                    git remote add origin https://github.com/OdianoseAnon/PersonalSite.git
                    git fetch origin
               13 check the wiring
                    git remote -v
                    git status
                    git ls-remote origin
               14 make the first commit
                    git add -A
                    git commit -m "chore: initialize PersonalSite repository"
               15 push and record the upstream
                    git push -u origin main
               16 confirm the push landed as OdianoseAnon
                    git log -1 --format='%an <%ae>%n%h %s'
                    gh repo view OdianoseAnon/PersonalSite --json defaultBranchRef,url
                    gh api repos/OdianoseAnon/PersonalSite/commits --jq '.[0] | {sha: .sha, author: .commit.author.name}'
          note:
               cloning into a dot works while the folder is empty
               git answers warning: You appear to have cloned an empty repository, that is expected
               the clone leaves .git in place with origin set and the branch already named main
               git ls-remote origin is the cheapest sign in test
               an empty answer with exit code 0 means the credentials were accepted
               a 403 or Authentication failed means run gh auth login again
               -u records origin/main as the upstream, so later pushes are just git push

     task: know what Cline can and cannot do
          steps
               ✅ Cline runs winget install, it only needs your click on the UAC prompt
               ✅ Cline runs git status, git diff, git log, gh repo view
               ✅ Cline runs git add, git commit, git push, git pull once the sign in exists
               ❌ Cline cannot run gh auth login, the device code flow needs a person
               ❌ Cline cannot type a personal access token into a prompt
               ❌ Cline cannot approve a UAC elevation prompt

     task: drive Cline well
          steps
               do the sign in yourself, then tell Cline it is done
                    Cline confirms with gh auth status and git ls-remote origin
               restart VS Code after a winget install, so a terminal picks up the new path
               keep commands short
                    a long single line made the terminal echo endlessly in this session and the output was lost
                    when Cline reports Command completion could not be observed, split the command up
                    or send the output to a file and read the file
                         git status | Set-Content out.txt
               never let a token reach the repository
                    keep secrets in Credential Manager or a user environment variable
               watch OneDrive
                    this workspace lives inside OneDrive, under Documents
                    OneDrive can lock files in .git mid operation and cause index.lock
                    exclude .git from sync, or move the repository out of OneDrive

     task: keep the repository clean
          steps
               a .gitignore sits at the root, it keeps build output and secrets out of the history
                    node_modules/
                    dist/
                    build/
                    .vscode/*
                    !.vscode/extensions.json
                    .env
                    .env.*
                    *.log
                    .DS_Store
                    Thumbs.db
          note:
               .vscode/extensions.json is kept on purpose, it recommends saoudrizwan.claude-dev

     task: repeat the whole thing on a fresh machine
          steps
               install the tooling
                    winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements
                    winget install --id GitHub.cli -e --source winget --accept-package-agreements --accept-source-agreements
               optionally install node, only for a Javascript build toolchain
                    winget install --id OpenJS.NodeJS.LTS -e --source winget --accept-package-agreements --accept-source-agreements
               allow local scripts, this is the fix for Cline losing command output
                    Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
               restart VS Code, reopen the folder, then check
                    git --version
                    gh --version
               sign in, this one is yours
                    gh auth login
               set the identity
                    git config --global user.name OdianoseAnon
                    git config --global user.email 232438192+OdianoseAnon@users.noreply.github.com
                    git config --global credential.helper manager
                    git config --global init.defaultBranch main
                    git config --global core.autocrlf true
                    git config --global pull.ff only
               attach the folder to the remote
                    git clone https://github.com/OdianoseAnon/PersonalSite.git .
               confirm
                    gh auth status
                    git remote -v
                    git ls-remote origin
               commit and push, Cline can run these
                    git add -A
                    git commit -m "chore: initialize PersonalSite repository"
                    git push -u origin main
          note:
               do not push before gh auth status comes back clean
               git no longer accepts an account password over https
               an unauthenticated push fails with Support for password authentication was removed
               an empty repository answers the clone with empty repository warnings, that is expected

     task: fix common problems
          steps
               symptom: git is not recognized as the name of a cmdlet
                    cause: git is missing, or this VS Code process still holds an old path
                    fix: install Git.Git, then restart VS Code fully
               symptom: shellIntegration.ps1 cannot be loaded because running scripts is disabled
                    cause: the script policy is Undefined, which behaves like Restricted
                    fix: Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
               symptom: Cline says Command completion could not be observed
                    cause: the shell helper above failed, or the command line was too long
                    fix: apply the script policy, keep commands short, send output to a file and read it
               symptom: fatal: Authentication failed for https://github.com
                    cause: no credentials, or the token expired
                    fix: gh auth login, then gh auth setup-git
               symptom: remote: Support for password authentication was removed
                    cause: an account password was used
                    fix: gh auth login or a personal access token, never the password
               symptom: src refspec main does not match any
                    cause: nothing has been committed yet
                    fix: git add -A, then git commit -m "message"
               symptom: warning: You appear to have cloned an empty repository
                    cause: the remote had no commits
                    fix: none, make a commit and push
               symptom: fatal: unable to access, 403 on push
                    cause: the token lacks write scope
                    fix: grant Contents, Read and write, or run gh auth login again
               symptom: fatal: Unable to create .git/index.lock, File exists
                    cause: OneDrive or a second git process holds the lock
                    fix: close other git and VS Code windows, delete the stale index.lock, exclude .git from sync
               symptom: commits show the wrong author
                    cause: user.name or user.email was never set
                    fix: set both, then git commit --amend --reset-author for the last commit

     task: confirm everything works
          steps
               ✅ git --version                   2.56.1.windows.2
               ✅ gh --version                    2.108.0, dated 2026-12-16
               ✅ gh auth status                  logged in to github.com account OdianoseAnon, keyring
                                                  scopes gist read:org repo workflow
               ✅ git config --global user.name   OdianoseAnon
               ✅ git remote -v                   origin https://github.com/OdianoseAnon/PersonalSite.git
                                                  listed for both fetch and push
               ✅ git ls-remote origin            exit 0, answers 0fe2494 refs/heads/main
               ✅ git push -u origin main         first push created branch main and set the upstream
               ✅ node -v                         26.15.1
               ✅ npm -v                          11.21.3
               ✅ Get-ExecutionPolicy -List       CurrentUser RemoteSigned
          note:
               author and committer on all three commits resolve to OdianoseAnon, seen on github.com

appendix a, node through fnm

objective
     explain why node can be installed and still answer not recognized, and record the fix.

     context:
          installed by     winget id Schniz.fnm, fnm 1.39.0
          fnm list         * v26.15.1 default
          node binary      C:\Users\YMMSW\AppData\Roaming\fnm\node-versions\v26.15.1\installation\node.exe
          fnm binary       C:\Users\YMMSW\AppData\Local\Microsoft\WinGet\Packages\Schniz.fnm_Microsoft.Winget.Source_8wekyb3d8bbwe\fnm.exe

     task: put node on the path in every PowerShell session
          steps
               the fix that is in place
                    $PROFILE is C:\Users\YMMSW\OneDrive\Documents\WindowsPowerShell\Microsoft.PowerShell_profile.ps1
                    that file holds one line
                         if (Get-Command fnm -ErrorAction SilentlyContinue) { fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression }
                    a new terminal now reports node 26.15.1 and npm 11.21.3
               to reproduce it on another machine
                    New-Item -ItemType File -Path $PROFILE -Force
                    Add-Content -Path $PROFILE -Value 'if (Get-Command fnm -ErrorAction SilentlyContinue) { fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression }'
               then check
                    node -v
                    npm -v
                    fnm list
          note:
               fnm keeps node off the path on purpose, it injects one version per shell
               the user path already held the fnm folder, but with no profile nothing ever ran fnm env
               a profile only loads when the script policy allows it, so set RemoteSigned first
               restart VS Code after writing the profile
               node then resolves through fnm_multishells, that is expected

     task: choose between fnm and a system wide node
          steps
               option one, keep fnm and the profile line above
               option two, drop fnm and let winget install node system wide
                    winget install --id OpenJS.NodeJS.LTS -e --source winget --accept-package-agreements --accept-source-agreements
               pick one, not both
          note:
               the system wide install writes to C:\Program Files\nodejs and adds it to the machine path
               with both in place an fnm managed node can shadow the system one

     task: switch node on for one session only
          steps
               & "$env:LOCALAPPDATA\Microsoft\WinGet\Packages\Schniz.fnm_Microsoft.Winget.Source_8wekyb3d8bbwe\fnm.exe" env --use-on-cd --shell powershell | Out-String | Invoke-Expression
               node -v
          note:
               fine for a quick test, but it has to be repeated in every new terminal

appendix b, repository inventory and how access was proven

objective
     list every repository the account can reach, and say which check actually proves access.

     task: prove access
          steps
               the check that proves almost nothing
                    the public api answers for anyone and shows public repositories only
               the listing that proves access, run with gh signed in
                    gh auth status
                    gh api user --jq .login
                    gh repo list OdianoseAnon --limit 300 --json name,visibility,primaryLanguage,updatedAt,description,stargazerCount,isFork,isEmpty,diskUsage
                    gh api "user/repos?per_page=100&affiliation=owner,collaborator,organization_member&sort=updated" --paginate
               the proof that matters
                    a successful git push
          note:
               gh auth status and git push have both succeeded here, so the access is real
               gh api user answers login OdianoseAnon, id 232438192, name Odianose Anon, public_repos 19
               the account is on the free plan, 19 public and 5 private repositories
               no repository is a fork, none is empty, every one has zero stars
               gh api user/orgs answers 0, and with read:org granted that answer is authoritative
               so the access to CS495-498 and code50 below is per repository collaboration, not membership
               PersonalSite reports diskUsage 0 KB even with commits, GitHub rounds small repositories
               isEmpty false is the field that matters

     task: read the inventory collected 2026-12-23
          steps
               owned, 24 in total:
                    ✅ PersonalSite                     public    none        2026-12-14     0 KB    this workspace
                                                                                                 49f1a24, fa68f55, 0fe2494
                    🔒 VSTOR-RLA-tool-Static.           private   HTML        2026-09-17   128 KB    the current static site
                    ✅ Auditing-Reported-Confidence-in-Large-Language-Models-Demographic-Sensitivity-Rerun-Variability-a
                                                                          public    Python      2026-09-07  27.8 MB
                                                                          research datasets, api scripts, notebooks
                    ✅ Tabletdoom                       public    JavaScript  2026-04-18    96 KB
                    ✅ Personal-website                 public    Svelte      2026-04-17   7.8 MB    the earlier personal site
                    ✅ SimpleRetrievalEngine            public    Python      2026-04-16     2 KB
                    ✅ Grubhunter-pt3                   public    TypeScript  2026-04-15   156 KB
                    🔒 doomgs-shell-0329-0215           private   JavaScript  2026-04-11   339 KB
                    🔒 WYCD                             private   HTML        2026-04-07     6 KB
                    ✅ Grubhunter-pt2                   public    TypeScript  2026-04-03     9 KB
                    🔒 fyp-engine                       private   TypeScript  2026-03-29  12.8 MB
                    ✅ SimpleJest                       public    HTML        2026-03-23   124 KB
                    ✅ SimpleMongoose                   public    TypeScript  2026-02-18     9 KB
                    ✅ simple-graphql                   public    TypeScript  2026-02-10    79 KB
                    ✅ TSIntro                          public    TypeScript  2026-02-05    68 KB
                    ✅ Simple-typescript                public    JavaScript  2026-01-28    17 KB
                    ✅ Simple-express-server            public    JavaScript  2026-01-18    15 KB    an assignment,
                                                                                                 route.js and index.js
                    ✅ Simple-jenkins-pipeline-for-simple-pytest   public   none     2026-01-02     2 KB
                                                                          a pipeline built to test ops.py
                    ✅ Simple-Pytest                    public    Python      2026-01-02     2 KB
                    🔒 Yonose-Realm                     private   none        2025-12-10   106 KB    Obsidian notes
                    ✅ PostgresCapitalProject           public    CSS         2025-11-07   2.8 MB    a capitals quiz game
                    ✅ DG-Library                       public    CSS         2025-10-27     5 KB
                    ✅ BSUBlogPage                      public    EJS         2025-10-22  14.4 MB    Express, Node and EJS blog
                    ✅ Temp                             public    Vue         2025-10-22  15.2 MB    kept to learn forking
               reachable as a collaborator, 4 more:
                    🔒 CS495-498/VSTOP-RLA-Tool                     private   JavaScript  2026-12-08
                    🔒 adithyakulkarni-bsu/PeaceBridge_AI           private   JavaScript  2026-12-23
                    🔒 code50/232438192                             private   C           2026-08-27
                    ✅ JaxT05/CS416-Project1-Ethernet-Switching     public    Java        2026-03-30
               28 in reach in total, 24 owned and 4 shared
          note:
               read the columns as visibility, language, last push, size, then any remark
               🔒 marks private, ✅ marks public

     task: understand why gh once said not signed in while git push worked
          context:
               git and gh read separate credential stores
               git reads Windows Credential Manager, under git:https://github.com
               gh reads %APPDATA%\GitHub CLI\hosts.yml
               2026-12-23 started with the first store present and the second missing
               git credential fill answered username 232438192 and a 40 character gho_ token
               that token carried read:user, repo, user:email and workflow, no read:org
          steps
               so a push worked while gh auth status answered, not logged into any GitHub hosts
               solved the same day
                    gh auth login created hosts.yml and a keyring entry
                    gh auth status now answers, logged in as OdianoseAnon, keyring
                    the token expires 2026-12-24T00:39Z, gh refreshes it with a token valid to 2027-06-23T16:39Z
               if the same gap appears on another machine, two ways out
                    sign in with gh, which also installs gh as the git helper
                         gh auth login
                         gh auth status
                         gh auth setup-git
                    or hand the stored token to gh for one session, in memory only
                         $fill = "protocol=https`nhost=github.com`n`n" | git credential fill
                         $tok  = ($fill | Where-Object { $_ -like 'password=*' }) -replace '^password=',''
                         $env:GH_TOKEN = $tok
                         gh auth status
                         Remove-Item Env:\GH_TOKEN
          note:
               PowerShell 5.1 mangles a double quote inside an argument to a native program
               so a jq expression that needs quotes fails with failed to parse jq expression
               use single quotes inside the jq, or drop jq and pipe the json into ConvertFrom-Json

this document
     written in the human centric format described in docs/templates/humanCentricFormatting.txt
     no headings, no code fences, no tables, structure carried by indentation alone
     5 spaces per level, every line short enough to read without a ruler
     a line ending in a colon introduces the lines under it
     glyphs carry the colour, ✅ done, ❌ missing, ⚠️ watch, 🔒 private
     examples of the format belong in docs/humanexample
     earlier versions of this file are in the git history, the previous layout sits at commit 0fe2494
