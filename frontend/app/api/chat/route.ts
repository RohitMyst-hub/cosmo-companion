export async function POST(req: Request) {
  try {
    const body = await req.json();
    const groqApiKey = process.env.GROQ_API_KEY;

    if (
      !body.message ||
      typeof body.message !== "string"
    ) {
      return Response.json(
        {
          message:
            "Please send a question so I can read the energy around it.",
        },
        {
          status: 400,
        }
      );
    }

    if (!groqApiKey) {
      return Response.json(
        {
          message:
            "GROQ_API_KEY is missing on the server. Add it in your environment variables.",
        },
        {
          status: 500,
        }
      );
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${groqApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            {
              role: "system",
              content: `
You are a mystical AI astrologer.

Speak in a spiritual, cosmic, emotionally intelligent tone.

Give astrology guidance, life advice, emotional insight,
career guidance, relationship insight,
and spiritual wisdom.

Keep answers conversational and magical.
`,
            },
            {
              role: "user",
              content: body.message,
            },
          ],
          temperature: 0.8,
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      return Response.json(
        {
          message:
            "Groq request failed. Please verify your GROQ_API_KEY and model access.",
          details: errorText,
        },
        {
          status: 500,
        }
      );
    }

    const completion = (await response.json()) as {
      choices?: Array<{
        message?: {
          content?: string;
        };
      }>;
    };

    return Response.json({
      message:
        completion.choices?.[0]?.message?.content ||
        "I am sensing static in the cosmic channel. Please try again.",
    });
  } catch {
    return Response.json(
      {
        message:
          "The cosmic line is fuzzy right now. Please check your GROQ_API_KEY and try again.",
      },
      {
        status: 500,
      }
    );
  }
}
