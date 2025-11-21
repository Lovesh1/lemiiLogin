
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,      
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false, 
  auth: {
    user: process.env.SMTP_USER,  
    pass: process.env.SMTP_PASS,   
  },    
});

export async function sendOTPEmail(email: string, otp: string) {
  await transporter.sendMail({
    from: `"Your App" <${process.env.SMTP_USER}>`,
    to: email,
    subject: 'Your OTP Code',
    html: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Your One-Time Password</title>
  </head>
  <body
    style="
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
        'Helvetica Neue', Arial, sans-serif;
      background-color: #f4f4f4;
      width: 100%;
    "
  >
    <table role="presentation" style="width: 100%; border-collapse: collapse">
      <tr>
        <td style="padding: 40px 0; text-align: center">
          <table
            role="presentation"
            style="
              width: 600px;
              margin: 0 auto;
              background-color: #ffffff;
              border-radius: 8px;
              box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            "
          >
            <!-- Header/Branding -->
            <tr>
              <td
                style="
                  padding: 40px 40px 20px;
                  text-align: center;
                  border-bottom: 1px solid #e0e0e0;
                "
              >
                <!-- <img
                  src="YOUR_LOGO_URL"
                  alt="Company Logo"
                  style="max-width: 180px; height: auto"
                /> -->
                <h1
                  style="
                    margin: 20px 0 0;
                    font-size: 24px;
                    color: #333333;
                    font-weight: 600;
                  "
                >
                  EUMATISE OTP Verification
                </h1>
              </td>
            </tr>
 
            <!-- OTP Content -->
            <tr>
              <td style="padding: 40px">
                <p
                  style="
                    margin: 0 0 20px;
                    font-size: 16px;
                    line-height: 1.5;
                    color: #555555;
                  "
                >
                  Hello,
                </p>
                <p
                  style="
                    margin: 0 0 30px;
                    font-size: 16px;
                    line-height: 1.5;
                    color: #555555;
                  "
                >
                  We received a request to verify your identity. Please use the
                  following One-Time Password (OTP) to complete your
                  verification:
                </p>
 
                <!-- OTP Box -->
                <div
                  style="
                    background-color: #f8f9fa;
                    border: 2px dashed #d1d5db;
                    border-radius: 8px;
                    padding: 30px;
                    text-align: center;
                    margin: 30px 0;
                  "
                >
                  <p
                    style="
                      margin: 0 0 10px;
                      font-size: 14px;
                      color: #666666;
                      text-transform: uppercase;
                      letter-spacing: 1px;
                      font-weight: 500;
                    "
                  >
                    Your OTP Code
                  </p>
                  <p
                    style="
                      margin: 0;
                      font-size: 36px;
                      font-weight: 700;
                      color: #1a1a1a;
                      letter-spacing: 8px;
                      font-family: 'Courier New', monospace;
                    "
                  >
                    ${otp}
                  </p>
                </div>
 
                <p
                  style="
                    margin: 0 0 15px;
                    font-size: 14px;
                    line-height: 1.5;
                    color: #666666;
                  "
                >
                  <strong>Important:</strong> This code will expire in
                  <strong>60 seconds</strong>.
                </p>
                <p
                  style="
                    margin: 0 0 30px;
                    font-size: 14px;
                    line-height: 1.5;
                    color: #666666;
                  "
                >
                  If you didn't request this code, please ignore this email or
                  contact our support team if you have concerns.
                </p>
 
                <!-- Optional CTA Button -->
                <!-- <div style="text-align: center; margin: 30px 0">
                  <a
                    href="{{VERIFICATION_LINK}}"
                    style="
                      display: inline-block;
                      padding: 14px 40px;
                      background-color: #2563eb;
                      color: #ffffff;
                      text-decoration: none;
                      border-radius: 6px;
                      font-size: 16px;
                      font-weight: 500;
                    "
                    >Verify Now</a
                  >
                </div> -->
              </td>
            </tr>
 
            <!-- Footer -->
            <tr>
              <td
                style="
                  padding: 30px 40px;
                  background-color: #f8f9fa;
                  border-top: 1px solid #e0e0e0;
                  border-radius: 0 0 8px 8px;
                "
              >
                <p
                  style="
                    margin: 0 0 15px;
                    font-size: 14px;
                    color: #666666;
                    text-align: center;
                  "
                >
                  Need help? Contact us at
                  <a
                    href="mailto:support@yourcompany.com"
                    style="color: #2563eb; text-decoration: none"
                    >eumetise@lemnyscate.com</a
                  >
                </p>
                <p
                  style="
                    margin: 0 0 15px;
                    font-size: 12px;
                    color: #999999;
                    text-align: center;
                    line-height: 1.5;
                  "
                >
                  This is an automated message. Please do not reply to this
                  email.
                </p>
                <p
                  style="
                    margin: 0;
                    font-size: 12px;
                    color: #999999;
                    text-align: center;
                  "
                >
                  © 2025 EUMETISE. All rights reserved.<br />
                  304 Apollo Premier, Indore, Madhya Pradesh, India
                </p>
 
                <!-- Social Links (Optional) -->
                <!-- <div style="text-align: center; margin-top: 20px">
                  <a
                    href="{{TWITTER_URL}}"
                    style="display: inline-block; margin: 0 8px"
                  >
                    <img
                      src="{{TWITTER_ICON_URL}}"
                      alt="Twitter"
                      style="width: 24px; height: 24px"
                    />
                  </a>
                  <a
                    href="{{LINKEDIN_URL}}"
                    style="display: inline-block; margin: 0 8px"
                  >
                    <img
                      src="{{LINKEDIN_ICON_URL}}"
                      alt="LinkedIn"
                      style="width: 24px; height: 24px"
                    />
                  </a>
                  <a
                    href="{{FACEBOOK_URL}}"
                    style="display: inline-block; margin: 0 8px"
                  >
                    <img
                      src="{{FACEBOOK_ICON_URL}}"
                      alt="Facebook"
                      style="width: 24px; height: 24px"
                    />
                  </a>
                </div> -->
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
 `,
  });
}


