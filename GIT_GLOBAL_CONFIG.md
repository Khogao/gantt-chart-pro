# 🔧 Git Global Configuration - Saved!

## ✅ What Has Been Configured (October 8, 2025)

Your Git is now configured globally. You **won't need to repeat** these steps for future projects!

---

## 📋 Current Global Settings

```bash
# User Identity
user.name=Khogao
user.email=khogao@github.com

# Authentication (GitHub CLI)
credential.https://github.com.helper=!gh auth git-credential
credential.helper=cache --timeout=31536000  # Cache for 1 year

# Default Branch
init.defaultbranch=main  # New repos will use 'main' by default

# UI & Cross-Platform
color.ui=auto            # Colored output
core.autocrlf=true       # Handle Windows/Unix line endings

# Git LFS (Large File Storage)
filter.lfs.clean=git-lfs clean -- %f
filter.lfs.smudge=git-lfs smudge -- %f
filter.lfs.process=git-lfs filter-process
filter.lfs.required=true
```

---

## 🚀 What This Means For You

### ✅ Authentication
- **GitHub CLI** (`gh`) is now your default Git credential helper
- You're already logged in as **Khogao**
- Credentials cached for **1 year** (365 days)
- No more username/password prompts!

### ✅ New Projects
When you create a new project, just run:
```powershell
# Initialize repo
git init

# Your identity is already set!
# Default branch is already 'main'!

# Add files
git add .
git commit -m "Initial commit"

# Create repo on GitHub + push (ONE COMMAND!)
gh repo create my-project --public --source=. --push
```

**That's it!** No more manual setup! 🎉

---

## 🔐 GitHub CLI Authentication Status

```bash
# Check if you're logged in
gh auth status

# Should show:
# ✓ Logged in to github.com account Khogao (keyring)
# ✓ Git operations configured to use HTTPS protocol
# ✓ Token scopes: admin:public_key, gist, read:org, repo, workflow
```

---

## 📁 Config File Location

Your global Git config is stored at:
```
C:\Users\<YourUsername>\.gitconfig
```

You can edit it directly or use `git config --global` commands.

---

## 🛠️ Useful Git Commands (Now Available Globally)

### Create & Push New Repo
```powershell
# One-liner to create repo + push
gh repo create project-name --public --source=. --push

# Or step by step
git init
git add .
git commit -m "Initial commit"
gh repo create project-name --public
git remote add origin https://github.com/Khogao/project-name.git
git push -u origin main
```

### Check Status
```powershell
gh auth status          # GitHub CLI login status
git config --list       # All Git settings
git config --global -l  # Global settings only
```

### Update Settings
```powershell
# Change email
git config --global user.email "newemail@example.com"

# Change name
git config --global user.name "New Name"

# Change default branch name
git config --global init.defaultBranch main
```

### Credential Management
```powershell
# Re-login to GitHub CLI
gh auth login

# Logout
gh auth logout

# Check token scopes
gh auth status

# Refresh token
gh auth refresh -s repo,workflow
```

---

## 🎯 Quick Reference: Common Workflows

### Workflow 1: New Project from Scratch
```powershell
# 1. Create project folder
mkdir my-new-project
cd my-new-project

# 2. Initialize Git
git init

# 3. Create files
echo "# My Project" > README.md

# 4. Commit
git add .
git commit -m "Initial commit"

# 5. Create GitHub repo + push (ONE COMMAND!)
gh repo create my-new-project --public --source=. --push
```

### Workflow 2: Push Existing Project
```powershell
# 1. Go to project folder
cd "path/to/project"

# 2. Initialize Git (if not already)
git init

# 3. Add files
git add .
git commit -m "Initial commit"

# 4. Create & push
gh repo create project-name --public --source=. --push
```

### Workflow 3: Clone & Contribute
```powershell
# 1. Clone repo
gh repo clone username/repo-name

# 2. Make changes
cd repo-name
# ... edit files ...

# 3. Commit & push
git add .
git commit -m "Fix: something"
git push
```

---

## 🔧 Advanced Configuration (Optional)

### Git Aliases
Add shortcuts for common commands:
```powershell
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
git config --global alias.visual 'log --oneline --graph --decorate --all'

# Now you can use:
git st          # Instead of: git status
git co main     # Instead of: git checkout main
git visual      # Pretty git log
```

### Better Diff Tool
```powershell
git config --global diff.tool vscode
git config --global difftool.vscode.cmd 'code --wait --diff $LOCAL $REMOTE'
git config --global merge.tool vscode
git config --global mergetool.vscode.cmd 'code --wait $MERGED'
```

### Auto-Prune Remote Branches
```powershell
git config --global fetch.prune true
```

### GPG Signing (Optional - For Verified Commits)
```powershell
# Generate GPG key
gpg --gen-key

# List keys
gpg --list-secret-keys --keyid-format LONG

# Configure Git to use GPG
git config --global user.signingkey <YOUR_KEY_ID>
git config --global commit.gpgsign true

# Add GPG key to GitHub
gpg --armor --export <YOUR_KEY_ID>
# Copy output and add to: https://github.com/settings/keys
```

---

## 🆘 Troubleshooting

### Problem: "gh: command not found"
**Solution**: Restart PowerShell or run:
```powershell
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
```

### Problem: "Authentication failed"
**Solution**: Re-login to GitHub CLI:
```powershell
gh auth logout
gh auth login
```

### Problem: "Permission denied (publickey)"
**Solution**: Switch to HTTPS authentication:
```powershell
gh auth login
# Choose: HTTPS (not SSH)
```

### Problem: Git asks for password
**Solution**: Make sure GitHub CLI is the credential helper:
```powershell
git config --global credential.https://github.com.helper "!gh auth git-credential"
```

### Problem: Wrong default branch name
**Solution**: 
```powershell
git config --global init.defaultBranch main
```

---

## 📊 Configuration Summary

| Setting | Value | Purpose |
|---------|-------|---------|
| `user.name` | Khogao | Your GitHub username |
| `user.email` | khogao@github.com | Your commit email |
| `credential.helper` | GitHub CLI | Auto-login to GitHub |
| `init.defaultBranch` | main | New repos use 'main' |
| `color.ui` | auto | Colored terminal output |
| `core.autocrlf` | true | Handle line endings (Windows) |
| Cache timeout | 1 year | Don't ask password for 365 days |

---

## 🎉 Benefits

✅ **No more manual authentication** - GitHub CLI handles it  
✅ **No more username/password prompts** - Cached for 1 year  
✅ **No more 'master' vs 'main' confusion** - Always 'main'  
✅ **No more line ending issues** - Auto-handled on Windows  
✅ **Faster repo creation** - One command with `gh repo create`  
✅ **Works across all projects** - Global settings apply everywhere  

---

## 📖 Learn More

- **GitHub CLI Docs**: https://cli.github.com/manual/
- **Git Config Docs**: https://git-scm.com/docs/git-config
- **GitHub Docs**: https://docs.github.com/

---

## 🔄 Backup Your Config

To backup your Git config:
```powershell
# View config
git config --global --list > my-git-config-backup.txt

# Or copy the file
copy C:\Users\<YourUsername>\.gitconfig git-config-backup.txt
```

To restore:
```powershell
# Import from backup
git config --global --file git-config-backup.txt
```

---

## ✅ Verification Checklist

Run these commands to verify everything works:

```powershell
# 1. Check Git identity
git config user.name      # Should show: Khogao
git config user.email     # Should show: khogao@github.com

# 2. Check GitHub CLI
gh auth status            # Should show: ✓ Logged in as Khogao

# 3. Check credential helper
git config credential.https://github.com.helper
# Should show: !gh auth git-credential

# 4. Check default branch
git config init.defaultBranch  # Should show: main
```

**If all checks pass, you're ready to go!** ✅

---

## 🚀 Next Project Setup (Simplified)

For your next project, it's now just **3 commands**:

```powershell
# 1. Create project
mkdir my-project && cd my-project

# 2. Initialize & commit
git init
echo "# My Project" > README.md
git add .
git commit -m "Initial commit"

# 3. Push to GitHub (creates repo automatically!)
gh repo create my-project --public --source=. --push
```

**Done!** No authentication needed, no configuration needed! 🎊

---

*Configuration Date: October 8, 2025*  
*GitHub Account: Khogao*  
*Status: ✅ ACTIVE*  
*Credentials Valid Until: October 7, 2026*
