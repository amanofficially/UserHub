import nodemailer from "nodemailer";

// Transporter ko lazily banate hain (pehli call pe), taaki import-order chahe kuch bhi ho,
// process.env.SMTP_* values tab tak guaranteed load ho chuki hon. Ek baar ban jaye to reuse hota hai.
let transporter = null;

const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return transporter;
};

const sendEmail = async ({ to, subject, html }) => {
  await getTransporter().sendMail({
    from: `"userHub" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html,
  });
};

export default sendEmail;
