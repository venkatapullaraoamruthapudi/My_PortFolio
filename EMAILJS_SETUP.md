# EmailJS Setup Guide

This guide will help you set up EmailJS to receive contact form messages via email.

## Step 1: Create an EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (allows 200 emails/month)
3. Verify your email address

## Step 2: Add an Email Service

1. In your EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions:
   - For Gmail: You'll need to connect your Gmail account
   - For other providers: Follow their specific instructions
5. Note your **Service ID** (e.g., `service_xxxxxxx`)

## Step 3: Create an Email Template

1. Go to **Email Templates** in your EmailJS dashboard
2. Click **Create New Template**
3. Use this template structure:

**Template Name:** Contact Form

**Subject:** New Contact Form Message from {{name}}

**Content:**
```
Hello,

You have received a new message from your portfolio contact form.

From: {{name}}
Email: {{email}}
Subject: {{subject}}

Message:
{{message}}

---
This message was sent from your portfolio website.
```

4. Click **Save**
5. Note your **Template ID** (e.g., `template_xxxxxxx`)

## Step 4: Get Your Public Key

1. Go to **Account** → **General** in your EmailJS dashboard
2. Find your **Public Key** (also called API Key)
3. Copy it (e.g., `xxxxxxxxxxxxxxxx`)

## Step 5: Configure Your Portfolio

### Option 1: Using Environment Variables (Recommended)

1. Create a file named `.env` in the `portfolio` folder (same level as `package.json`)
2. Add these lines to the `.env` file:

```
REACT_APP_EMAILJS_SERVICE_ID=your_service_id_here
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id_here
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key_here
```

3. Replace the values with your actual EmailJS credentials
4. **Important:** Add `.env` to your `.gitignore` file to keep your keys secure
5. Restart your development server

### Option 2: Direct Configuration (Not Recommended for Production)

If you don't want to use environment variables, you can directly edit `src/components/Contact.js` and replace:
- `YOUR_SERVICE_ID` with your Service ID
- `YOUR_TEMPLATE_ID` with your Template ID
- `YOUR_PUBLIC_KEY` with your Public Key

## Step 6: Test Your Setup

1. Start your development server: `npm start`
2. Navigate to the Contact section
3. Fill out the form and submit
4. Check your email inbox - you should receive the message!

## Troubleshooting

### Emails not being received?
- Check your spam/junk folder
- Verify your EmailJS service is connected properly
- Check the browser console for any error messages
- Make sure your Public Key is correct

### Getting errors?
- Verify all three credentials (Service ID, Template ID, Public Key) are correct
- Check that your email service is active in EmailJS dashboard
- Ensure your template uses the correct variable names: `{{name}}`, `{{email}}`, `{{subject}}`, `{{message}}`

## Security Note

⚠️ **Important:** Never commit your `.env` file or EmailJS credentials to GitHub or any public repository. Always use environment variables for sensitive information.

## Free Tier Limits

- EmailJS free tier: 200 emails per month
- If you need more, consider upgrading to a paid plan

## Need Help?

- EmailJS Documentation: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- EmailJS Support: Check their website for support options
