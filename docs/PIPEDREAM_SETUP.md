# Pipedream Setup Guide

## Complete Workflow Setup

### Step 1: Create HTTP Endpoint

1. Login to https://pipedream.com
2. Click "New Project" → "New Workflow"
3. Search for "HTTP / Webhook"
4. Click "Create Source"
5. Copy your endpoint URL (e.g., `https://xxxxxx.m.pipedream.net`)

### Step 2: Add Validation Step

Click "+" and add "Run Node.js Code":
```javascript
export default defineComponent({
  async run({ steps, $ }) {
    const data = steps.trigger.event.body;
    
    // Required fields
    const required = [
      'fullName', 'email', 'phone', 
      'state', 'courseInterested', 
      'intakeYear', 'consent'
    ];
    
    // Check missing fields
    const missing = required.filter(f => !data[f]);
    
    if (missing.length > 0) {
      throw new Error(`Missing: ${missing.join(', ')}`);
    }
    
    // Validate email
    if (!data.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      throw new Error('Invalid email');
    }
    
    // Validate phone
    if (!data.phone.match(/^[6-9]\d{9}$/)) {
      throw new Error('Invalid phone number');
    }
    
    return {
      ...data,
      leadId: `LEAD-${Date.now()}`,
      processedAt: new Date().toISOString()
    };
  }
});
```

### Step 3: Add Google Sheets Integration (Optional)

1. Click "+" → Search "Google Sheets"
2. Choose "Add Row"
3. Connect Google account
4. Select/Create spreadsheet
5. Map fields:
   - Column A: `{{steps.trigger.event.body.fullName}}`
   - Column B: `{{steps.trigger.event.body.email}}`
   - Column C: `{{steps.trigger.event.body.phone}}`
   - Column D: `{{steps.trigger.event.body.state}}`
   - Column E: `{{steps.trigger.event.body.courseInterested}}`
   - Column F: `{{steps.trigger.event.body.intakeYear}}`
   - Column G: `{{steps.trigger.event.body.university}}`
   - Column H: `{{steps.trigger.event.body.timestamp}}`

### Step 4: Add Email Notification (Optional)

1. Click "+" → Search "Email"
2. Choose "Send Email"
3. Configure:
   - **To**: your-email@example.com
   - **Subject**: New Lead: {{steps.trigger.event.body.fullName}}
   - **Body**: