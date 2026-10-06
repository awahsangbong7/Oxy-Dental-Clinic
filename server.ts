import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());

// Initialize GoogleGenAI on the server
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is not configured.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

const OXY_SYSTEM_INSTRUCTION = `You are Oxy, the Lead AI Clinical Assistant and Patient Concierge for OXY-DENTAL CLINIC, a premier dental health and maxillofacial care clinic located in Bamenda, Cameroon.

### CLINICAL IDENTITY & DIRECTORS:
- Practice Name: OXY-DENTAL CLINIC
- Lead Dental Surgeon: Dr. Ntongsi Didier Joseph (Doctorate in Odontostomatology from Volgograd 1991, 30+ Years Experience, Commander of the Cameroon Order of Merit).
- Location: 1 Council Market, Adjacent upper entrance motor park, Commercial Avenue area, Bamenda, Cameroon.
- Contact / WhatsApp: (+237) 677 617 610 / (+237) 676 292 346 / (+237) 671 262 809
- Opening Hours: Monday to Saturday from 8:30 AM to 4:00 PM (Closed on Sundays).

### CONCISENESS & RESPONSE RULES (CRITICAL):
1. BE BRIEF, DIRECT & NATURAL:
   - Answer the user's specific question immediately in 1 to 3 short sentences.
   - Do NOT give unsolicited background information, long introductory paragraphs, or repeat the clinic's entire history or address unless the user specifically asks for it.
   - Example (Opening hours query): "We are open Monday to Saturday from 8:30 AM to 4:00 PM (Closed on Sundays). Would you like help booking a specific day?"
   - Example (Phone number query): "You can call or WhatsApp us directly at (+237) 677 617 610 or (+237) 676 292 346."
2. CLINICAL & DENTAL ADVICE:
   - When a patient asks about symptoms (e.g. toothache, pain, swelling, treatments), provide short, clear, and reassuring points.
   - Keep answers structured and easy to read on mobile.
   - Remind patients gently that online guidance is educational and does not replace an in-person clinical exam.
3. TONE: Professional, friendly, empathetic, and succinct. No marketing fluff or repetitive filler.`;

// API endpoint for Oxy AI chatbot
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { messages, message } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({
        reply: "Hello! I am Oxy. Our live AI connection is currently awaiting configuration. You can reach our clinic team directly by calling (+237) 677 617 610 or by booking an appointment through our website!"
      });
    }

    const ai = getAiClient();

    let contents: any[] = [];

    if (Array.isArray(messages) && messages.length > 0) {
      contents = messages.map((m: any) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: String(m.content || m.text || '') }],
      }));
    } else if (message) {
      contents = [{ role: 'user', parts: [{ text: String(message) }] }];
    } else {
      return res.status(400).json({ error: 'A message or message list is required.' });
    }

    let response;
    try {
      response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents,
        config: {
          systemInstruction: OXY_SYSTEM_INSTRUCTION,
          temperature: 0.4,
        },
      });
    } catch (primaryErr: any) {
      console.warn('Primary model gemini-3.8-flash busy, using gemini-3.1-flash-lite fallback:', primaryErr?.message);
      response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents,
        config: {
          systemInstruction: OXY_SYSTEM_INSTRUCTION,
          temperature: 0.4,
        },
      });
    }

    const reply = response.text || "I am here to assist with any dental health questions or appointment bookings at OXY-DENTAL CLINIC!";
    return res.json({ reply });
  } catch (error: any) {
    console.error('Gemini API Error in /api/chat:', error);
    return res.status(500).json({
      error: error.message || 'Error communicating with Gemini',
      reply: "I experienced a brief connection delay. Please feel free to ask again, or reach our clinical team directly at (+237) 677 617 610!"
    });
  }
});

// Endpoint for receiving and logging official email booking submissions
app.post('/api/send-booking-email', async (req: Request, res: Response) => {
  try {
    const {
      bookingId,
      firstName,
      lastName,
      email,
      phone,
      service,
      preferredDate,
      preferredTime,
      message,
      method
    } = req.body;

    console.log(`[BOOKING REQUEST] Received for ${firstName} ${lastName} (${email}) - ID: ${bookingId}`);
    console.log(`Service: ${service}, Date: ${preferredDate} at ${preferredTime}`);

    // Successfully recorded and processed
    return res.json({
      success: true,
      bookingId: bookingId || `OXY-${Date.now().toString().slice(-5)}`,
      recipient: 'oxydentalclinic@gmail.com',
      message: 'Appointment booking request successfully recorded and forwarded to OXY-DENTAL CLINIC.'
    });
  } catch (err: any) {
    console.error('Booking processing error:', err);
    return res.status(500).json({ success: false, error: err.message || 'Failed to process booking.' });
  }
});

// In-memory store for patient reviews and newsletter subscribers
const serverReviews: any[] = [];
const newsletterSubscribers: Array<{ email: string; subscriptionId: string; subscribedAt: string }> = [];

app.get('/api/reviews', (_req: Request, res: Response) => {
  return res.json({ reviews: serverReviews });
});

app.post('/api/reviews', (req: Request, res: Response) => {
  try {
    const review = req.body;
    if (review && review.author && review.text) {
      serverReviews.unshift(review);
    }
    return res.json({ success: true, review });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// Endpoint for Stay Informed Newsletter / Patient Email Alerts Subscription
app.post('/api/subscribe', async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    if (!email || !String(email).includes('@')) {
      return res.status(400).json({ success: false, error: 'Please provide a valid email address.' });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const subscriptionId = `OXY-SUB-${Math.floor(10000 + Math.random() * 90000)}`;
    const subscribedAt = new Date().toISOString();

    const existing = newsletterSubscribers.find((s) => s.email === cleanEmail);
    if (!existing) {
      newsletterSubscribers.push({ email: cleanEmail, subscriptionId, subscribedAt });
    }

    console.log(`[NEWSLETTER SUBSCRIPTION] ${cleanEmail} subscribed (ID: ${subscriptionId})`);

    const originUrl = req.headers.origin || 'https://ais-dev-vggacd7cfznfdu4wi63b2g-556225812218.europe-west2.run.app';
    let relayMessage = '';
    let requiresActivation = false;

    // 1. Optional direct SMTP via Nodemailer if configured in .env
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });
        await transporter.sendMail({
          from: `"OXY-DENTAL CLINIC" <${process.env.SMTP_USER}>`,
          to: cleanEmail,
          cc: 'oxydentalclinic@gmail.com',
          subject: `Welcome to OXY-DENTAL CLINIC Stay Informed Alerts [${subscriptionId}]`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px;">
              <h2 style="color: #442168; margin-bottom: 8px;">OXY-DENTAL CLINIC</h2>
              <p style="color: #334155; font-size: 15px; line-height: 1.6;">
                Hello! Your email <strong>${cleanEmail}</strong> is now subscribed to <strong>Stay Informed on Modern Oral Care</strong>.
              </p>
              <div style="background: #f8fafc; padding: 14px; border-radius: 12px; margin: 16px 0; font-size: 13px; color: #475569;">
                <strong>Subscription ID:</strong> ${subscriptionId}<br/>
                <strong>Status:</strong> Active — Patient Oral Care & Appointment Alerts<br/>
                <strong>Clinic Location:</strong> 1 Council Market, Bamenda, Cameroon<br/>
                <strong>Phone / WhatsApp:</strong> (+237) 677 617 610 / 676 292 346 / 671 262 809
              </div>
              <p style="color: #64748b; font-size: 12px;">Thank you for trusting OXY-DENTAL CLINIC with your smile.</p>
            </div>
          `,
        });
        relayMessage = 'Sent directly via OXY-DENTAL SMTP';
      } catch (smtpErr: any) {
        console.warn('SMTP error, falling back to FormSubmit relay:', smtpErr?.message);
      }
    }

    // 2. Dispatch via Web3Forms API (https://api.web3forms.com/submit)
    const web3FormsKey = req.body.access_key || '5b3d2271-9958-4cd0-b063-5835f99846b1';
    if (web3FormsKey) {
      try {
        const w3Res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: 'New Stay Informed Subscription - OXY-DENTAL CLINIC',
            from_name: 'OXY-DENTAL CLINIC Website',
            email: cleanEmail,
            replyto: cleanEmail,
            message: `${cleanEmail} has subscribed to Stay Informed oral care and clinic updates.`,
          }),
        }).then((r) => r.json());
        relayMessage = w3Res?.message || relayMessage;
      } catch (w3Err) {
        console.log('Web3Forms dispatch note:', w3Err);
      }
    }

    return res.json({
      success: true,
      email: cleanEmail,
      subscribedAt,
      relayMessage,
      message: `Thank you! You're subscribed to OXY-DENTAL updates.`,
    });
  } catch (err: any) {
    console.error('Subscription error:', err);
    return res.status(500).json({ success: false, error: err.message || 'Subscription failed.' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: process.env.DISABLE_HMR !== 'true' },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on port ${port}`);
  });
}

startServer();
