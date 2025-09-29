import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch";

const app = express();
app.use(bodyParser.json());

// Configura tus credenciales de Meta
const VERIFY_TOKEN = "faby123"; // token de verificación
const ACCESS_TOKEN = "EAA5smOduSY4BPiAlqmYLfSfg34lRVZAIZBin7nqYiljneY2Jg49V3pnYIH6aEiC5gdSimULnZCZBUyFlaQo7akXvysvKdETUHHab8fjUr1E9CcESbDXNjnI6mYpPqiFgXcwcZBYcelpxOnKXpK5KLFOZBDgZChAaLdUZBLQwf1cLKB4ojuQ7R71ZCUA9hMIQTAupgFchjKMXEwsZCCwpFZBPG2EeZBJTX2eZAZCpHThN9QAEotl0r6hAZDZD";
const PHONE_NUMBER_ID = "782325608302340";

// Endpoint para validación del webhook
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token === VERIFY_TOKEN) {
    console.log("Webhook verificado!");
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// Endpoint para recibir mensajes
app.post("/webhook", async (req, res) => {
  const entry = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

  if (entry && entry.text) {
    const from = entry.from; // número del cliente
    const msg = entry.text.body; // mensaje del cliente
    console.log(`Mensaje de ${from}: ${msg}`);

    // Respuesta personalizada
    const respuesta = `Hola! Recibí tu mensaje: "${msg}"`;

    // Enviar respuesta a WhatsApp
    await fetch(`https://graph.facebook.com/v19.0/${PHONE_NUMBER_ID}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: from,
        type: "text",
        text: { body: respuesta }
      })
    });
  }

  res.sendStatus(200);
});

// Inicia servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});
