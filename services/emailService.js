const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    auth: {
        user: process.env.EMAIL_SENDER,
        pass: process.env.EMAIL_PASSWORD
    }
});

const TEST_EMAIL = process.env.TEST_EMAIL || "tu-correo-admin@gmail.com";

exports.sendTaskCompletionEmail = async (task) => {

  const mailOptions = {
    from: `"Notificador de Tareas" <${process.env.EMAIL_SENDER}>`,
    to: TEST_EMAIL,
    subject: `Tarea Completada: ${task.name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px;">
        
        <!-- Header simple -->
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #27ae60; margin: 0; font-size: 24px;">Tarea Completada!!!!!!</h1>
        </div>

        <!-- Contenido principal -->
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; border-left: 4px solid #27ae60;">
          <p style="margin: 0 0 15px 0; color: #2c3e50; font-size: 16px;">
            <strong>Se ha completado la tarea:</strong>
          </p>
          <p style="background: white; padding: 15px; border-radius: 6px; margin: 0; font-size: 18px; color: #2c3e50;">
            "${task.name}"
          </p>
        </div>

        <!-- Mensaje de felicitación -->
        <div style="text-align: center; margin: 25px 0;">
          <p style="color: #7f8c8d; font-style: italic;">
            ¡Excelente trabajo! Sigue así.
          </p>
        </div>

        <!-- Footer minimalista -->
        <div style="border-top: 1px solid #ecf0f1; padding-top: 20px; text-align: center;">
          <p style="color: #95a5a6; font-size: 12px; margin: 0;">
            Sistema de Gestión de Tareas • ${new Date().getFullYear()}
          </p>
        </div>

      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Correo de tarea completada enviado para ID: ${task.id}`);
  } catch (error) {
    console.error("Error al enviar el correo de tarea:", error);
  }
};