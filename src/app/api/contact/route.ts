import { transporter } from "@/utils/nodemailer";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function field(formData: FormData, key: string, max: number): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  const formData = await request.formData();

  // Honeypot: people never see this field, robots fill it in.
  if (field(formData, "website", 200) !== "") {
    return Response.json({ message: "Thanks, we will be in touch shortly." });
  }

  const rawName = field(formData, "name", 100).replace(/[\r\n"<>]/g, " ");
  const rawEmail = field(formData, "email", 200);
  const rawMessage = field(formData, "message", 5000);
  if (!rawName || !rawMessage || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(rawEmail)) {
    return Response.json(
      { error: "Please fill in your name, a valid email and a message." },
      { status: 400 },
    );
  }

  const firstName = escapeHtml(rawName.split(" ")[0]);
  const name = escapeHtml(rawName);
  const email = escapeHtml(rawEmail);
  const company = escapeHtml(field(formData, "company", 200));
  const phoneNumber = escapeHtml(field(formData, "phoneNumber", 50));
  const message = escapeHtml(rawMessage).replace(/\n/g, "<br>");

  try {
    const tandemEmail = await transporter.sendMail({
      from: `${rawName} <websiteform@runintandem.com>`,
      to: "Max <max@runintandem.com>, Jack <jack@runintandem.com>",
      subject: `${rawName.split(" ")[0]} wants to get in touch`,
      headers: {
        "List-Unsubscribe": `<mailto:hello@runintandem.com?subject=Unsubscribe>, <https://runintandem.com/unsubscribe>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      },
      html: `
        <!DOCTYPE html>
        <html>
        <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Contact Form Submission</title>
        <style>
            body { font-family: Arial, sans-serif; background-color: #f5f5f5; margin: 0; padding: 20px; }
            .container { max-width: 600px; margin: auto; background: #ffffff; padding: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
            h2 { color: #333; }
            p { color: #555; font-size: 16px; line-height: 1.5; }
            .details { background: #f0f0f0; padding: 15px; border-radius: 5px; margin-top: 10px; }
            .footer { font-size: 14px; color: #777; text-align: center; margin-top: 20px; }
        </style>
        </head>
        <body>
        <div class="container">
            <h2>New Contact Form Submission</h2>
            <p>Someone has submitted a contact form on the Tandem website. Here are the details:</p>
            <div class="details">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Company:</strong> ${company}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Phone Number:</strong> ${phoneNumber}</p>
            <p><strong>Message:</strong><br> ${message}</p>
            </div>
            <p>Please reach out to them within 2 working days.</p>
            <p><strong>- Tandem Website Notification</strong></p>
            <div class="footer">
            <p>&copy; ${new Date().getFullYear()} Tandem | Internal Use Only</p>
            </div>
        </div>
        </body>
        </html>
        `,
    });

    const userEmail = await transporter.sendMail({
      from: `Tandem Creative Dev <${process.env.EMAIL_USER}>`,
      to: `${rawName} <${rawEmail}>`,
      subject: `Hi ${rawName.split(" ")[0]}, thanks for getting in touch`,
      headers: {
        "List-Unsubscribe": `<mailto:hello@runintandem.com?subject=Unsubscribe>, <https://runintandem.com/unsubscribe>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      },
      html: `
        <!DOCTYPE html>
        <html>
        <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Thank You for Contacting Tandem</title>
        <style>
            body { font-family: Arial, sans-serif; background-color: #f5f5f5; margin: 0; padding: 20px; }
            .container { max-width: 600px; margin: auto; background: #ffffff; padding: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
            h2 { color: #333; }
            p { color: #555; font-size: 16px; line-height: 1.5; }
            .details { background: #f0f0f0; padding: 15px; border-radius: 5px; margin-top: 10px; }
            .footer { font-size: 14px; color: #777; text-align: center; margin-top: 20px; }
        </style>
        </head>
        <body>
        <div class="container">
            <h2>Thank You, <span style="color: #0073e6;">${firstName}</span>!</h2>
            <p>We’ve received your message and appreciate you reaching out. One of our team members will be in touch within 2 working days.</p>
            <p>For your records, here are the details you submitted:</p>
            <div class="details">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Company:</strong> ${company}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone Number:</strong> ${phoneNumber}</p>
            <p><strong>Message:</strong><br> ${message}</p>
            </div>
            <p>If you need to reach us sooner, feel free to reply to this email.</p>
            <p>Looking forward to speaking with you!</p>
            <p>Best,<br><strong>The Tandem Team</strong></p>
            <div class="footer">
            <p>&copy; ${new Date().getFullYear()} Tandem | All Rights Reserved</p>
            </div>
        </div>
        </body>
        </html>
        `,
    });
    console.log("Email sent to Tandem: %s", tandemEmail.messageId);
    console.log("Email sent to user: %s", userEmail.messageId);
    return Response.json(
      { message: `Thanks ${firstName}, we will be in touch shortly.` },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "An error occurred while sending the email" },
      { status: 500 }
    );
  }
}
