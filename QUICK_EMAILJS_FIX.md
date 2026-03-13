# Quick Fix: Invalid Public Key Error

## The Problem
You're getting: "The Public Key is invalid"

## Solution: Get Your Correct Public Key

### Step 1: Get Your Public Key from EmailJS

1. Go to: https://dashboard.emailjs.com/admin/account
2. OR go to: https://www.emailjs.com/ → Login → Account → General
3. Look for **"Public Key"** or **"API Keys"** section
4. Copy the Public Key (it looks like: `abcdefghijklmnop` or `user_xxxxxxxxxxxxx`)

### Step 2: Update Your .env File

Open the file: `portfolio/.env`

Replace the placeholder values with your actual EmailJS credentials:

```
REACT_APP_EMAILJS_SERVICE_ID=service_xxxxxxxxx
REACT_APP_EMAILJS_TEMPLATE_ID=template_xxxxxxxxx
REACT_APP_EMAILJS_PUBLIC_KEY=your_actual_public_key_here
```

**Important:**
- NO quotes around the values
- NO spaces before or after the = sign
- Use your ACTUAL values from EmailJS dashboard

### Step 3: Where to Find Each Value

**Service ID:**
- Dashboard → Email Services → Click on your service
- Look for "Service ID" (starts with `service_`)

**Template ID:**
- Dashboard → Email Templates → Click on your template
- Look for "Template ID" (starts with `template_`)

**Public Key:**
- Dashboard → Account → General → Public Key
- OR: https://dashboard.emailjs.com/admin/account

### Step 4: Restart Your Server

**IMPORTANT:** After updating .env, you MUST restart:

1. Stop the server: Press `Ctrl+C` in the terminal
2. Start again: `npm start`

The .env file is only read when the server starts!

### Step 5: Test Again

Try submitting the contact form again. It should work now!

## Common Mistakes to Avoid

❌ Don't include quotes: `REACT_APP_EMAILJS_PUBLIC_KEY="key"`
✅ Do this: `REACT_APP_EMAILJS_PUBLIC_KEY=key`

❌ Don't include spaces: `REACT_APP_EMAILJS_PUBLIC_KEY = key`
✅ Do this: `REACT_APP_EMAILJS_PUBLIC_KEY=key`

❌ Don't forget to restart the server after updating .env

## Still Not Working?

1. Double-check you copied the Public Key correctly (no extra spaces)
2. Make sure you restarted the server
3. Check browser console for any other error messages
4. Verify all three values (Service ID, Template ID, Public Key) are correct
