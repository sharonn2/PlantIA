// ============================================================
//  PlantIA — server.js
//  Servidor proxy que conecta el frontend con Claude (Anthropic)
// ============================================================
 
const express = require('express');
const cors    = require('cors');
const path    = require('path');
require('dotenv').config();
 
const app  = express();
const PORT = process.env.PORT || 3000;
 
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname)));
 
// ── Identificar planta con Claude Vision ─────
app.post('/api/identificar', async (req, res) => {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'Falta ANTHROPIC_API_KEY en .env' });
 
  const { imageBase64, mimeType } = req.body;
  if (!imageBase64) return res.status(400).json({ error: 'Falta imageBase64' });
 
  try {
    const { default: fetch } = await import('node-fetch');
 
    const body = {
      model: 'claude-opus-4-5',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: mimeType || 'image/jpeg',
                data: imageBase64
              }
            },
            {
              type: 'text',
              text: `Identifica esta planta. Responde SOLO con JSON válido, sin texto extra, sin markdown, sin bloques de código:
{
  "nombre": "nombre común en español",
  "cientifico": "nombre científico",
  "confianza": "Alta",
  "esPlanta": true
}
Si no es una planta, responde: {"esPlanta": false, "nombre": "", "cientifico": "", "confianza": "Baja"}`
            }
          ]
        }
      ]
    };
 
    const respuesta = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type':      'application/json',
        'x-api-key':         apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(body)
    });
 
    const datos = await respuesta.json();
 
    if (!respuesta.ok) {
      console.error('Error de Anthropic:', JSON.stringify(datos));
      return res.status(respuesta.status).json({ error: datos.error?.message || 'Error de la API' });
    }
 
    const texto  = datos.content?.[0]?.text?.trim();
    if (!texto) return res.status(500).json({ error: 'Respuesta vacía de Claude' });
 
    const limpio = texto.replace(/```json|```/g, '').trim();
    const json   = JSON.parse(limpio);
    res.json(json);
 
  } catch (err) {
    console.error('Error:', err.message);
    res.status(500).json({ error: 'Error interno: ' + err.message });
  }
});
 
// ── Iniciar ──────────────────────────────────
app.listen(PORT, '0.0.0.0', () => {
  console.log('');
  console.log('  🌿 PlantIA servidor iniciado (Claude IA)');
  console.log('  🌐 Abre en tu navegador: http://localhost:' + PORT);
  console.log('');
});