# Meditation Classes Landing Page

A beautiful, serene landing page for meditation class registrations with integrated form handling and WhatsApp contact functionality.

## Features

- **Netlify Forms Integration**: Automatic form handling when deployed on Netlify
- **Google Sheets Integration**: Ready for Zapier webhook integration
- **WhatsApp Contact**: Direct messaging functionality
- **Responsive Design**: Mobile-first approach with calming aesthetics
- **Easy Content Management**: Centralized event data for monthly updates

## Setup Instructions

### 1. Netlify Forms (Automatic)
When you deploy to Netlify, forms will automatically work. No additional setup required!

### 2. Google Sheets Integration via Zapier
1. Create a Zapier account at zapier.com
2. Create a new Zap with "Webhooks by Zapier" as trigger
3. Copy the webhook URL
4. In `src/components/RegistrationForm.tsx`, uncomment and update the Zapier webhook code:
   ```javascript
   const zapierWebhookUrl = 'YOUR_ZAPIER_WEBHOOK_URL_HERE';
   ```
5. Connect the Zap to Google Sheets as the action

### 3. WhatsApp Setup
Update the WhatsApp number in `src/data/eventData.ts`:
```javascript
whatsappNumber: "1234567890" // Your country code + number (no spaces or symbols)
```

### 4. Monthly Content Updates
Edit `src/data/eventData.ts` to update:
- Event title, date, time, location
- Event description
- Pricing and capacity information
- Contact details

## Deployment

### Deploy to Netlify
1. Connect your GitHub repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Forms will automatically work once deployed

### Environment Variables (Optional)
For advanced integrations, you can add:
- `ZAPIER_WEBHOOK_URL`: For Google Sheets integration
- `WHATSAPP_NUMBER`: For dynamic WhatsApp number

## Form Data Structure

The registration form collects:
- Full Name (required)
- Email Address (required)
- Phone Number (optional)
- Meditation Experience Level
- Additional Notes/Questions

## Customization

### Colors
The design uses a sage green color palette. Modify `tailwind.config.js` to change colors.

### Content
All event-specific content is in `src/data/eventData.ts` for easy monthly updates.

### Styling
The design emphasizes tranquility with:
- Soft gradients and earth tones
- Generous white space
- Subtle animations and hover effects
- Clean typography

## Support

For technical support or customization requests, contact via the WhatsApp button on the site.