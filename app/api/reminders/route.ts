import { runReminders } from "../../../lib/reminders";

export async function POST(request: Request) {
  const secret = process.env.REMINDERS_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const today = new Date().toISOString().slice(0, 10);
  const count = await runReminders(today);
  return Response.json({ reminders: count });
}