# Deployment Guide

## Prerequisites
- Node.js 18+ installed
- Git installed
- Pipedream account (free)
- Vercel/Netlify account (free)

## Step 1: Setup Pipedream

### Create Workflow
1. Go to https://pipedream.com
2. Click "New Workflow"
3. Choose "HTTP / Webhook" trigger
4. Copy your endpoint URL

### Configure Workflow
Add this code to your workflow:
```javascript
export default defineComponent({
  async run({ steps, $ }) {
    const leadData = steps.trigger.event.body;
    
    // Validate
    if (!leadData.fullName || !leadData.email) {
      return $.flow.exit("Missing fields");
    }
    
    // Respond
    await $.respond({
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      },
      body: {
        success: true,
        message: "Lead submitted successfully",
        leadId: `LEAD-${Date.now()}`
      }
    });
  }
});
```

## Step 2: Update Code

Open `src/App.jsx` and update line 110:
```javascript
const response = await fetch('YOUR_PIPEDREAM_URL', {
```

Replace with your actual Pipedream URL.

## Step 3: Deploy to Vercel

### Method 1: GitHub Integration (Recommended)
1. Push code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

2. Go to https://vercel.com
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

### Method 2: Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

## Step 4: Deploy to Netlify (Alternative)
```bash
# Build
npm run build

# Deploy
npm i -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

## Step 5: Test Deployment

1. Visit your live URL
2. Test form submission
3. Check Pipedream logs
4. Verify on mobile devices

## Post-Deployment

### Custom Domain (Optional)
1. Go to your hosting dashboard
2. Add custom domain
3. Update DNS records
4. SSL is automatic

### Monitoring
- Check Pipedream logs for form submissions
- Monitor Vercel/Netlify analytics
- Test regularly on different devices

## Troubleshooting

### CORS Error
Add to Pipedream:
```javascript
headers: {
  "Access-Control-Allow-Origin": "*"
}
```

### Build Fails
```bash
# Clear cache
rm -rf node_modules
npm install
npm run build
```

### Form Not Submitting
- Verify Pipedream URL is correct
- Check browser console for errors
- Test Pipedream endpoint with Postman