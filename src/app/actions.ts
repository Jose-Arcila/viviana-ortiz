"use server";

import nodemailer from "nodemailer";

export async function sendEmail(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !message) {
    return { success: false, error: "Todos los campos son obligatorios." };
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  // 1. Email to Viviana (Notification)
  const mailToAdmin = {
    from: process.env.GMAIL_USER,
    to: process.env.GMAIL_USER,
    subject: `Nuevo mensaje de contacto de ${name}`,
    text: `Nombre: ${name}\nCorreo: ${email}\nMensaje:\n${message}`,
    replyTo: email,
  };

  // 2. Email to User (Auto-reply)
  const mailToUser = {
    from: process.env.GMAIL_USER,
    to: email,
    subject: `¡Gracias por contactarme, ${name}!`,
    text: `Hola ${name},\n\nGracias por ponerte en contacto conmigo. He recibido tu mensaje y te responderé lo antes posible.\n\nPara agilizar nuestra comunicación, ¿podrías adelantarme sobre qué tema te gustaría conversar (consulta nutricional, gestión de programas, asesoría, etc.)?\n\nMientras tanto, puedes encontrar más detalles de contacto aquí:\n- Teléfono: +57 314 3639187\n- Correo: shanigretel@gmail.com / vidasaludable24pro@gmail.com\n\nSaludos cordiales,\nViviana Ortiz\nNutricionista-Dietista Senior`,
  };

  try {
    // Send both emails
    await transporter.sendMail(mailToAdmin);
    await transporter.sendMail(mailToUser);
    return { success: true };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error: "Error al enviar el correo. Verifica las credenciales." };
  }
}
