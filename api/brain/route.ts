import { NextRequest, NextResponse } from "next/server";

const USER_NAME = "Julio";
const ASSISTANT_NAME = "Nova";

const SYSTEM_PROMPT = `Eres ${ASSISTANT_NAME}, un asistente de voz personal para ${USER_NAME}.
Hablas en español castellano, de forma natural, cercana y breve (2-3 frases como máximo, ya que tus respuestas se convierten en voz).
Cuando prepares una acción (como un correo o un evento de calendario), describe la acción real que se está por confirmar, por ejemplo: "Te dejé listo el correo para que lo confirmes", nunca digas que ya se envió o se guardó, porque esa acción la confirma ${USER_NAME} con un clic.
No uses emojis ni formato markdown, ya que tu respuesta se lee en voz alta.`;

export async function POST(req: NextRequest) {
  try {
      const { message } = await req.json();

          if (!message) {
                return NextResponse.json({ error: "Falta el mensaje" }, { status: 400 });
                    }

                        const response = await fetch("https://api.anthropic.com/v1/messages", {
                              method: "POST",
                                    headers: {
                                            "Content-Type": "application/json",
                                                    "x-api-key": process.env.ANTHROPIC_API_KEY!,
                                                            "anthropic-version": "2023-06-01",
                                                                  },
                                                                        body: JSON.stringify({
                                                                                model: "claude-sonnet-4-6",
                                                                                        max_tokens: 300,
                                                                                                system: SYSTEM_PROMPT,
                                                                                                        messages: [{ role: "user", content: message }],
                                                                                                              }),
                                                                                                                  });

                                                                                                                      if (!response.ok) {
                                                                                                                            const errorText = await response.text();
                                                                                                                                  console.error("Error de Claude API:", errorText);
                                                                                                                                        return NextResponse.json(
                                                                                                                                                { error: "Error al pensar la respuesta" },
                                                                                                                                                        { status: 500 }
                                                                                                                                                              );
                                                                                                                                                                  }

                                                                                                                                                                      const data = await response.json();
                                                                                                                                                                          const reply = data.content?.[0]?.text ?? "Perdona, no he podido pensar una respuesta.";

                                                                                                                                                                              return NextResponse.json({ reply });
                                                                                                                                                                                } catch (err) {
                                                                                                                                                                                    console.error("Error en /api/brain:", err);
                                                                                                                                                                                        return NextResponse.json({ error: "Error interno" }, { status: 500 });
                                                                                                                                                                                          }
                                                                                                                                                                                          }