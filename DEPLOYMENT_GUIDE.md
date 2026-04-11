# Deployment Guide for vimitdhawan.github.io

## 🎉 Your New Website is Ready!

Your modern personal website has been built and is ready to deploy. Here's everything you need to know.

## 📦 What's Been Built

### Pages Created:
1. **Home** - Blog-style homepage (Chirpy default)
2. **About** - Personal bio and story
3. **Experience** - Professional timeline (10+ years)
4. **Projects** - Technical portfolio
5. **Articles** - LinkedIn publications hub
6. **Videos** - YouTube content showcase
7. **Adventures** - Travel & activities gallery
8. **Skills & Certs** - Technical skills and certifications
9. **Contact** - All social media links

### Data Files:
- `_data/experience.yml` - Career history
- `_data/projects.yml` - Technical projects
- `_data/articles.yml` - LinkedIn articles
- `_data/videos.yml` - YouTube videos
- `_data/adventures.yml` - Adventure experiences
- `_data/certifications.yml` - Coursera certificates
- `_data/contact.yml` - Social media links

### Assets:
- Profile photo configured (`assets/img/avatar.jpg`)
- Custom CSS (`assets/css/custom.scss`)
- Favicon from old site

## 🚀 Deployment Steps

### Option 1: Push from Command Line (Recommended)

You need to authenticate with GitHub first. Choose one method:

#### Method A: GitHub CLI (Easiest)
```bash
# Install GitHub CLI if you haven't
brew install gh

# Login to GitHub
gh auth login

# Push your changes
cd ~/vimitdhawan.github.io
git push origin main
```

#### Method B: Personal Access Token
1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token with `repo` scope
3. Copy the token
4. Push with token:
```bash
cd ~/vimitdhawan.github.io
git remote set-url origin https://YOUR_TOKEN@github.com/vimitdhawan/vimitdhawan.github.io.git
git push origin main
```

#### Method C: SSH Key (Most Secure)
1. Generate SSH key:
```bash
ssh-keygen -t ed25519 -C "vimit0601@live.com"
```
2. Add to SSH agent:
```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```
3. Copy public key:
```bash
cat ~/.ssh/id_ed25519.pub
```
4. Add to GitHub → Settings → SSH and GPG keys → New SSH key
5. Push:
```bash
cd ~/vimitdhawan.github.io
git push origin main
```

### Option 2: Push from GitHub Desktop

1. Open GitHub Desktop
2. Add the repository: File → Add Local Repository
3. Browse to: `~/vimitdhawan.github.io`
4. Click "Publish branch" or "Push origin"

## ⚙️ Configure GitHub Pages

After pushing, configure GitHub Pages:

1. Go to https://github.com/vimitdhawan/vimitdhawan.github.io/settings/pages
2. **Source**: GitHub Actions (recommended)
3. The workflow will automatically build and deploy your site

**Your site will be live at**: `https://vimitdhawan.github.io`

## 🧪 Test Locally (Optional)

To preview your site before deploying:

```bash
cd ~/vimitdhawan.github.io

# Install Ruby dependencies (first time only)
bundle install

# Serve the site
bundle exec jekyll serve

# Visit http://localhost:4000
```

## ✅ Verify Deployment

After deployment (usually takes 2-5 minutes):

1. Visit https://vimitdhawan.github.io
2. Check all pages load correctly
3. Test all social media links
4. Verify images display
5. Test dark/light mode toggle
6. Try search functionality

## 📝 Making Updates

### Update Content:

**Edit YAML files:**
```bash
# Add new article
nano ~/vimitdhawan.github.io/_data/articles.yml

# Update any data file
```

**After making changes:**
```bash
cd ~/vimitdhawan.github.io
git add -A
git commit -m "update: description of changes"
git push origin main
```

---

**Your new website is completely free to host and requires zero ongoing costs!**

Enjoy your new modern personal hub! 🚀
