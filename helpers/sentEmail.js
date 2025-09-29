const nodemailer = require("nodemailer");
const ejs = require("ejs");

const sentEmail = async ({ view, data, from, to, subject }) => {
  try {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const datastring = await ejs.renderFile(`./views/${view}.ejs`, data);

    const info = await transport.sendMail({
      from,
      to,
      subject,
      html: datastring,
    });

    console.log("Message sent: %s", info.messageId);
  } catch (e) {
    throw new Error(e);
  }
};

module.exports = sentEmail;
