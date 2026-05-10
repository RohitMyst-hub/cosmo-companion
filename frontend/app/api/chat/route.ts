import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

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

    const completion =
      await openai.chat.completions.create({
        model: "gpt-4.1-mini",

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
      });

    return Response.json({
      message:
        completion.choices[0].message.content,
    });
  } catch {
    return Response.json(
      {
        message:
          "The cosmic line is fuzzy right now. Please check your API key and try again.",
      },
      {
        status: 500,
      }
    );
  }
}
