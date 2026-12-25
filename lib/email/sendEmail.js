import Mailjet from "node-mailjet";

function getMailjetClient() {
  const apiKey = process.env.MAIL_API_TOKEN;
  const apiSecret = process.env.MAIL_SECRET_TOKEN;
  if (!apiKey || !apiSecret) {
    return null;
  }
  try {
    return new Mailjet({
      apiKey,
      apiSecret,
    });
  } catch (err) {
    console.warn("Failed to initialize Mailjet client:", err.message);
    return null;
  }
}

/**
 * @param {Array} recipientEmails array of objects
 * @example
  recipientEmails: [{
    Email: "email@mail.com",
    Name: "name" //optional
}]
 * @param {String} subject
 * @param {String} body
*/
async function sendEmail(recipientEmails = [], subject = "", body) {
  const mailjet = getMailjetClient();
  if (!mailjet) {
    console.warn("Mailjet credentials not configured. Skipping email send.");
    return { success: false, message: "Mailjet credentials not configured" };
  }

  try {
    await mailjet.post("send", { version: "v3.1" }).request({
      Messages: [
        {
          From: {
            Email: process.env.MAIL_SENDER_EMAIL || "noreply@matsonsafaris.com",
            Name: "Matson Safaris",
          },
          To: recipientEmails,
          Subject: subject,
          HTMLPart: body,
        },
      ],
    });
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export default sendEmail;
