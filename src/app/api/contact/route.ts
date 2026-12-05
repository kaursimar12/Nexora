import { validateContact } from "@/lib/contact";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const { data, errors } = validateContact((body ?? {}) as Record<string, unknown>);
  if (!data) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  // TODO: deliver the message — e.g. send it with an email provider (Resend, Postmark, SES)
  // or store it in a database / CRM. Until then it is only written to the server log.
  console.info("[contact] New message", {
    topic: data.topic,
    from: data.name,
    email: data.email,
    length: data.message.length,
  });

  return Response.json({ ok: true });
}
