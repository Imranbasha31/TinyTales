import sgMail from '@sendgrid/mail';

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  if (!process.env.SENDGRID_API_KEY) {
    console.warn('SENDGRID_API_KEY not configured, skipping email');
    return false;
  }

  try {
    await sgMail.send({
      to: options.to,
      from: process.env.EMAIL_FROM || 'noreply@tinytales.in',
      subject: options.subject,
      html: options.html,
      text: options.text,
    });
    return true;
  } catch (error) {
    console.error('Email send failed:', error);
    return false;
  }
}

export function getEmailTemplate(title: string, content: string, cta?: { text: string; url: string }): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #FFF9F0;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <tr>
      <td style="background-color: #FFFFFF; border-radius: 16px; padding: 40px; box-shadow: 0 4px 20px rgba(52, 68, 92, 0.08);">
        <!-- Logo -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 32px;">
          <tr>
            <td style="text-align: center;">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#F8C8DC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: inline-block; vertical-align: middle;">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22l-6.18-6L4.82 22l-6-10.87L9.06 8.26 12 2z" />
                <path d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
              </svg>
              <span style="font-family: 'Plus Jakarta Sans', sans-serif; font-size: 24px; font-weight: 700; color: #34445C; margin-left: 8px; vertical-align: middle;">TinyTales</span>
            </td>
          </tr>
        </table>
        
        <!-- Title -->
        <h1 style="font-family: 'Plus Jakarta Sans', sans-serif; font-size: 28px; font-weight: 700; color: #34445C; margin: 0 0 16px; text-align: center; line-height: 1.3;">
          ${title}
        </h1>
        
        <!-- Content -->
        <div style="font-size: 16px; line-height: 1.7; color: #4A5A6C; text-align: center;">
          ${content}
        </div>
        
        ${cta ? `
        <!-- CTA Button -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top: 32px;">
          <tr>
            <td style="text-align: center;">
              <a href="${cta.url}" style="display: inline-block; background-color: #F8C8DC; color: #34445C; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 600; text-decoration: none; padding: 16px 32px; border-radius: 10px; transition: background-color 0.2s;">
                ${cta.text}
              </a>
            </td>
          </tr>
        </table>
        ` : ''}
        
        <!-- Footer -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top: 40px; padding-top: 24px; border-top: 1px solid #EAE9EC;">
          <tr>
            <td style="font-size: 14px; color: #8A94A6; text-align: center; line-height: 1.6;">
              <p style="margin: 0 0 8px;">Little Things, Big Smiles!</p>
              <p style="margin: 0;">TinyTales &copy; ${new Date().getFullYear()}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

export function getVerificationEmail(verificationUrl: string): string {
  return getEmailTemplate(
    'Verify Your Email',
    'Welcome to TinyTales! Please verify your email address to activate your account.',
    { text: 'Verify Email', url: verificationUrl }
  );
}

export function getPasswordResetEmail(resetUrl: string): string {
  return getEmailTemplate(
    'Reset Your Password',
    'You requested to reset your password. Click the button below to create a new password. This link expires in 1 hour.',
    { text: 'Reset Password', url: resetUrl }
  );
}

export function getOrderConfirmationEmail(orderNumber: string, orderUrl: string): string {
  return getEmailTemplate(
    'Order Confirmed!',
    `Thank you for your order <strong>${orderNumber}</strong>. We\'ll start preparing your items right away.`,
    { text: 'View Order', url: orderUrl }
  );
}

export function getPaymentConfirmationEmail(orderNumber: string, orderUrl: string): string {
  return getEmailTemplate(
    'Payment Received',
    `We\'ve received your payment for order <strong>${orderNumber}</strong>. Your order is now being processed.`,
    { text: 'View Order', url: orderUrl }
  );
}

export function getOrderShippedEmail(orderNumber: string, trackingUrl: string): string {
  return getEmailTemplate(
    'Your Order Has Shipped!',
    `Great news! Your order <strong>${orderNumber}</strong> is on its way. Track your delivery below.`,
    { text: 'Track Order', url: trackingUrl }
  );
}

export function getOrderDeliveredEmail(orderNumber: string): string {
  return getEmailTemplate(
    'Order Delivered',
    `Your order <strong>${orderNumber}</strong> has been delivered. We hope your little one loves their new items!`
  );
}

export function getOrderCancelledEmail(orderNumber: string): string {
  return getEmailTemplate(
    'Order Cancelled',
    `Your order <strong>${orderNumber}</strong> has been cancelled. If you didn\'t request this, please contact support.`
  );
}