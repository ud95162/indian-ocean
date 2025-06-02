import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const { name, contactNo, email, message } = await request.json();

    // Create a transporter using Hostinger SMTP
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      }
    });

    // Email content
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: process.env.ADMIN_EMAIL,
      subject: 'New Partner Inquiry',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .email-container {
              background-color: #ffffff;
              border-radius: 8px;
              padding: 30px;
              box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            }
            .header {
              background-color: rgba(0, 21, 57, 0.95);
              color: white;
              padding: 20px;
              text-align: center;
              border-radius: 8px 8px 0 0;
              margin: -30px -30px 20px -30px;
            }
            .header h2 {
              margin: 0;
              font-size: 24px;
            }
            .content {
              background-color: #f9f9f9;
              padding: 20px;
              border-radius: 4px;
            }
            .field {
              margin-bottom: 15px;
            }
            .field strong {
              color: rgba(0, 21, 57, 0.95);
              display: block;
              margin-bottom: 5px;
            }
            .field p {
              margin: 0;
              padding: 10px;
              background-color: white;
              border-radius: 4px;
              border: 1px solid #eee;
            }
            .footer {
              text-align: center;
              margin-top: 20px;
              padding-top: 20px;
              border-top: 1px solid #eee;
              color: #666;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="email-container">
            <div class="header">
              <h2>New Partner Inquiry</h2>
            </div>
            <div class="content">
              <div class="field">
                <strong>Name</strong>
                <p>${name}</p>
              </div>
              <div class="field">
                <strong>Contact Number</strong>
                <p>${contactNo}</p>
              </div>
              <div class="field">
                <strong>Email</strong>
                <p>${email}</p>
              </div>
              <div class="field">
                <strong>Message</strong>
                <p>${message}</p>
              </div>
            </div>
            <div class="footer">
              <p>This email was sent from the Partner Inquiry form on Indian Ocean website.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ 
      success: true, 
      message: 'Email sent successfully' 
    });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to send email' 
      },
      { status: 500 }
    );
  }
} 