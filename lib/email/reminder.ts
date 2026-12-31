type OverdueDocument = {
  name: string;
  due_date: string;
};

function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function buildReminderEmail(clientName: string, documents: OverdueDocument[]) {
  const subject =
    documents.length === 1
      ? "Reminder: 1 document is overdue"
      : `Reminder: ${documents.length} documents are overdue`;

  const list = documents
    .map((document) => `- ${document.name} (due ${formatDate(document.due_date)})`)
    .join("\n");

  const body = [
    `Hello ${clientName},`,
    "",
    "These documents are more than a week overdue:",
    "",
    list,
    "",
    "Please upload them to your portal when you can.",
  ].join("\n");

  return { subject, body };
}