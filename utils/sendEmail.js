const nodemailer = require('nodemailer');
const sgMail = require('@sendgrid/mail');

const createEtherealTransport = async () => {
  const testAccount = await nodemailer.createTestAccount();
  return nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass
    }
  });
};

const setupSendGrid = () => {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  return sgMail;
};

const sendEmail = async (options) => {
  if (process.env.NODE_ENV === 'production') {
    const sgMail = setupSendGrid();
    
    const msg = {
      to: options.email,
      from: 'verificacion@node-oauth-boilerplate.com',
      subject: options.subject,
      text: options.text,
      html: options.html
    };
    
    try {
      await sgMail.send(msg);
      console.log('📧 Email enviado vía SendGrid');
    } catch (error) {
      console.error('Error enviando con SendGrid:', error);
      throw error;
    }
  } else {
    const transporter = await createEtherealTransport();
    
    const mailOptions = {
      from: '"Node OAuth Boilerplate" <noreply@node-oauth-boilerplate.local>',
      to: options.email,
      subject: options.subject,
      text: options.text,
      html: options.html
    };
    
    const info = await transporter.sendMail(mailOptions);
    console.log('📧 Email enviado vía Ethereal. URL:', nodemailer.getTestMessageUrl(info));
    return info;
  }
};

const sendVerificationEmail = async (user, token) => {
  const verificationUrl = `${process.env.BASE_URL}/verify-email/${token}`;
  
  return sendEmail({
    email: user.email,
    subject: 'Verifica tu email - Node OAuth Boilerplate',
    text: `Bienvenido a Node OAuth Boilerplate. Verifica tu email: ${verificationUrl}`,
    html: `
      <h1>Bienvenido a Node OAuth Boilerplate</h1>
      <p>Por favor verifica tu email haciendo click en:</p>
      <a href="${verificationUrl}">${verificationUrl}</a>
    `
  });
};

module.exports = { sendEmail, sendVerificationEmail };