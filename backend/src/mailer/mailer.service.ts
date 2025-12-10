import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailerService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com', // Replace with your SMTP host
      port: 587, // Replace with your SMTP port
      secure: false, // Use 'true' if your SMTP server uses SSL/TLS
      auth: {
        user: 'kingiconz2002@gmail.com', // Replace with your email
        pass: 'sjnk maws ixew ssum', // Replace with your email password
      },
    });
  }

  async sendEmail(to: string, subject: string, html: string) {
    await this.transporter.sendMail({
      from: 'kingiconz2002@gmail.com', // Replace with your sender email
      to,
      subject,
      html,
    });
  }
}