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

const CORS_HEADERS = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

export const handler = async (event, context) => {
  // Handle CORS preflight request
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: CORS_HEADERS,
      body: '',
    };
  }

  // Accept only POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: CORS_HEADERS,
      body: JSON.stringify({ error: 'Method Not Allowed. Please send a POST request.' }),
    };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      statusCode: 500,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        error: 'GEMINI_API_KEY is not configured in Netlify environment variables.',
        reply: "Hello! I am Oxy. Our live Gemini connection is currently awaiting configuration. You can reach our clinic team directly by calling (+237) 677 617 610 or by booking an appointment through our Contact page!"
      }),
    };
  }

  try {
    let payload = {};
    if (event.body) {
      try {
        payload = JSON.parse(event.body);
      } catch (e) {
        return {
          statusCode: 400,
          headers: CORS_HEADERS,
          body: JSON.stringify({ error: 'Invalid JSON request body.' }),
        };
      }
    }

    const { messages, message } = payload;
    let contents = [];

    if (Array.isArray(messages) && messages.length > 0) {
      contents = messages.map((m) => ({
        role: m.role === 'assistant' || m.role === 'model' ? 'model' : 'user',
        parts: [{ text: String(m.content || m.text || '') }],
      }));
    } else if (message) {
      contents = [{ role: 'user', parts: [{ text: String(message) }] }];
    } else {
      return {
        statusCode: 400,
        headers: CORS_HEADERS,
        body: JSON.stringify({ error: 'A "message" string or "messages" array is required.' }),
      };
    }

    // Call official Gemini REST API using fetch
    const model = 'gemini-3.8-flash';
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const requestBody = {
      system_instruction: {
        parts: [{ text: OXY_SYSTEM_INSTRUCTION }],
      },
      contents: contents,
      generationConfig: {
        temperature: 0.4,
      },
    };

    const response = await fetch(geminiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Gemini REST API error response:', response.status, errText);
      return {
        statusCode: response.status,
        headers: CORS_HEADERS,
        body: JSON.stringify({
          error: `Gemini API returned status ${response.status}`,
          reply: "I experienced a brief connection glitch. Please feel free to ask again, or call our care team directly at (+237) 677 617 610!"
        }),
      };
    }

    const data = await response.json();
    const candidateText =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "I'm here to help with any dental health questions you might have!";

    return {
      statusCode: 200,
      headers: CORS_HEADERS,
      body: JSON.stringify({ reply: candidateText }),
    };
  } catch (error) {
    console.error('Netlify function error:', error);
    return {
      statusCode: 500,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        error: error.message || 'Internal Server Error',
        reply: "I experienced a brief connection glitch. Please feel free to ask again, or call our care team directly at (+237) 677 617 610!"
      }),
    };
  }
};
