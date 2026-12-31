import { createAdminClient } from "./supabase/admin";
import { getOverdueDocuments, groupByClient } from "./overdue";
import { buildReminderEmail } from "./email/reminder";

type Send = (to: string, subject: string, body: string) => Promise<void>;

// Until the email provider is configured, log instead of sending.
const logEmail: Send = async (to, subject, body) => {
  console.log(`To: ${to}\nSubject: ${subject}\n\n${body}\n`);
};

export async function runReminders(today: string, send: Send = logEmail): Promise<number> {
  const admin = createAdminClient();

  const { data: documents, error } = await admin
    .from("documents")
    .select("client_id, name, status, due_date")
    .eq("status", "outstanding");
  if (error) throw error;

  const groups = groupByClient(getOverdueDocuments(documents ?? [], today));
  let reminders = 0;

  for (const [clientId, clientDocuments] of groups) {
    const { data: client, error: clientError } = await admin
      .from("clients")
      .select("name, user_id")
      .eq("id", clientId)
      .single();
    if (clientError) throw clientError;

    const { data: userData, error: userError } = await admin.auth.admin.getUserById(client.user_id);
    if (userError) throw userError;

    const email = userData.user?.email;
    if (!email) continue;

    const { subject, body } = buildReminderEmail(client.name, clientDocuments);
    await send(email, subject, body);
    reminders++;
  }

  return reminders;
}