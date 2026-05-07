import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/book", async (req, res) => {
    const { name, address, mobile, date, time, slotType } = req.body;

    console.log("New Booking Received:", { name, address, mobile, date, time, slotType });

    try {
      // Setup email transporter if credentials exist, otherwise just log
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        const transporter = nodemailer.createTransport({
          host: process.env.EMAIL_HOST || "smtp.gmail.com",
          port: parseInt(process.env.EMAIL_PORT || "587"),
          secure: false,
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        const mailOptions = {
          from: `"Doyen Gym Booking" <${process.env.EMAIL_USER}>`,
          to: process.env.GYM_OWNER_EMAIL || "doyeamin@yahoo.com",
          subject: `New Appointment: ${slotType} - ${name}`,
          text: `
            New Booking Details:
            - Client Name: ${name}
            - Mobile: ${mobile}
            - Address: ${address}
            - Appointment: ${slotType}
            - Date: ${date}
            - Time: ${time}
          `,
          html: `
            <h3>New Booking Details</h3>
            <ul>
              <li><strong>Client Name:</strong> ${name}</li>
              <li><strong>Mobile:</strong> ${mobile}</li>
              <li><strong>Address:</strong> ${address}</li>
              <li><strong>Appointment:</strong> ${slotType}</li>
              <li><strong>Date:</strong> ${date}</li>
              <li><strong>Time:</strong> ${time}</li>
            </ul>
          `,
        };

        await transporter.sendMail(mailOptions);
        console.log("Email sent successfully");
      } else {
        console.warn("EMAIL_USER or EMAIL_PASS not set. Email not sent. Logging data instead.");
      }

      res.status(200).json({ success: true, message: "Booking received successfully" });
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ success: false, message: "Error processing booking" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
