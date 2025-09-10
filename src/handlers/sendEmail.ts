import nodemailer from 'nodemailer'
import * as path from 'path'
import logger from './logger'

const smtpConfig = {
  host: 'mail.t-bell.com.mx',
  port: 587,
  secure: false,
  auth: {
    user: 'example@t-bell.com.mx',
    pass: 'examplepassword',
  },
  tls: {
    rejectUnauthorized: false,
  },
}

/**
 * Class responsible for sending emails with PDF attachments.
 */
export class PDFEmailSender {
  /**
   * @private
   * @type {nodemailer.Transporter} transporter - Nodemailer transporter for sending emails.
   */
  private transporter: nodemailer.Transporter

  /**
   * Initializes the PDFEmailSender and configures the SMTP transporter.
   */
  constructor() {
    // Configurar el transporte de correo electrónico con las credenciales SMTP
    this.transporter = nodemailer.createTransport(smtpConfig)
  }

  /**
   * Sends an email with PDF attachments.
   *
   * @param {string[]} pdfBytes - Array of PDF filenames to be attached to the email.
   * @param {string} device - The device name or ID related to the report.
   * @param {string|string[]} recipient - The email address or array of email addresses to send the report to.
   * @returns {Promise<void>} Sends the email and logs the result.
   */
  async sendEmailWithPDFAttachment(
    pdfBytes: string[],
    device: string,
    recipient: string | string[],
  ) {
    const attachments = pdfBytes.map((pdfFile) => ({
      filename: pdfFile, // Nombre del archivo
      path: path.join(__dirname, `./../../output/${pdfFile}`), // Ruta del archivo
      contentType: 'application/pdf', // Tipo de contenido del archivo
    }))

    // Generar el PDF en memoria

    // Configurar el objeto de opciones del correo
    const mailOptions = {
      from: "'Avint Reports 🖥' <example@t-bell.com.mx>",
      to: recipient,
      subject: 'Site Monitor Report',
      text: `Reporte diario del dispositivo: ${device}`,
      attachments: attachments,
      // attachments: [
      //   {
      //     filename: pdfBytes,
      //     path: path.join(__dirname, `./../../output/${pdfBytes}`),
      //     contentType: 'application/pdf',
      //   },
      // ],
    }

    // Enviar el correo electrónico
    this.transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.log('Error al enviar el correo:', error)
      } else {
        // console.log('Correo enviado:', info)
        logger.info(`Correo enviado correctamente | ${info.messageId}`)
      }
    })
  }
}

// Ejemplo de uso
// const smtpConfig = {
//   service: 'Gmail',
//   auth: {
//     user: 'tucorreo@gmail.com',
//     pass: 'tucontraseña',
//   },
// };

// const emailSender = new PDFEmailSender(smtpConfig);

// Aquí proporciona tus bytes de PDF y el destinatario del correo
// const pdfBytes = await generatePDFInMemory();
// const recipient = 'destinatario@gmail.com';

// emailSender.sendEmailWithPDFAttachment(pdfBytes, recipient);
