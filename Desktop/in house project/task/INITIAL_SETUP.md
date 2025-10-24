# Initial Setup for GitHub Hosting

This guide will help you set up your Sensokart ecommerce platform on GitHub Pages for the first time.

## Step 1: Verify Your Current Setup

First, let's check if Git is already initialized in your project:

```bash
cd "c:\Users\asthi\Desktop\in house project\task"
git status
```

If you see "fatal: not a git repository", proceed to Step 2.
If Git is already initialized, skip to Step 3.

## Step 2: Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit - Sensokart Ecommerce Platform"
```

## Step 3: Connect to Your GitHub Repository

```bash
git branch -M main
git remote add origin https://github.com/Asthikshetty123/tesk.git
```

## Step 4: Push to GitHub

```bash
git push -u origin main
```

## Step 5: Enable GitHub Pages

1. Go to https://github.com/Asthikshetty123/tesk
2. Click "Settings" tab
3. Scroll down to "Pages" section in the left sidebar
4. Under "Source", select "Deploy from a branch"
5. Select "main" branch and "/ (root)" folder
6. Click "Save"

## Step 6: Access Your Live Site

After a few minutes, your site will be available at:
```
https://Asthikshetty123.github.io/tesk/
```

## Verification Steps

1. Check that all pages load correctly
2. Test the business template switching
3. Verify the visual setup tool works
4. Try the contact form (may need external service)
5. Check mobile responsiveness

## Making Updates

For future updates, use the deployment scripts:

### Windows:
```cmd
deploy.bat
```

### Mac/Linux:
```bash
./deploy.sh
```

### Or manually:
```bash
git add .
git commit -m "Description of changes"
git push origin main
```

## Troubleshooting

### If you get authentication errors:
1. Use GitHub CLI to authenticate:
   ```bash
   gh auth login
   ```

2. Or create a Personal Access Token on GitHub and use it instead of your password

### If pages don't update:
1. Check GitHub Actions status in your repository
2. Verify files are in the main branch
3. Check the Pages build log in repository settings

### If site looks broken:
1. Check browser console for errors
2. Verify all file paths are correct
3. Ensure all required files are committed

## Need Help?

Refer to these documents for more detailed information:
- [GITHUB_HOSTING_GUIDE.md](file:///C:/Users/asthi/Desktop/in%20house%20project/task/GITHUB_HOSTING_GUIDE.md) - Complete hosting guide
- [HOSTING_SUMMARY.md](file:///C:/Users/asthi/Desktop/in%20house%20project/task/HOSTING_SUMMARY.md) - Hosting overview
- [DEVELOPER_GUIDE.md](file:///C:/Users/asthi/Desktop/in%20house%20project/task/DEVELOPER_GUIDE.md) - Platform customization guide

Your Sensokart ecommerce platform is now ready for the world to see!