type DueDocument = {
  status: string;
  due_date: string;
};

export function getOverdueDocuments<T extends DueDocument>(documents: T[], today: string): T[] {
  const cutoff = new Date(`${today}T00:00:00Z`);
  cutoff.setUTCDate(cutoff.getUTCDate() - 7);
  const cutoffDate = cutoff.toISOString().slice(0, 10);

  return documents.filter(
    (document) => document.status === "outstanding" && document.due_date < cutoffDate,
  );
}

type ClientDocument = DueDocument & { client_id: string };

export function groupByClient<T extends ClientDocument>(documents: T[]): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const document of documents) {
    const list = groups.get(document.client_id) ?? [];
    list.push(document);
    groups.set(document.client_id, list);
  }
  return groups;
}