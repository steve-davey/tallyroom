import { describe, expect, it } from "vitest";
import { buildReminderEmail } from "../lib/email/reminder";

describe("buildReminderEmail", () => {
  it("lists every overdue document with its due date and names the client", () => {
    const { subject, body } = buildReminderEmail("Harbour Bakery Ltd", [
      { name: "Van fuel receipts", due_date: "2026-12-18" },
      { name: "Flour supplier invoice", due_date: "2026-12-10" },
    ]);

    expect(subject).toBe("Reminder: 2 documents are overdue");
    expect(body).toContain("Harbour Bakery Ltd");
    expect(body).toContain("Van fuel receipts (due 18 December 2026)");
    expect(body).toContain("Flour supplier invoice (due 10 December 2026)");
  });

  it("uses the singular subject for one document", () => {
    const { subject } = buildReminderEmail("Northgate Plumbing", [
      { name: "Q1 bank statement", due_date: "2026-12-19" },
    ]);

    expect(subject).toBe("Reminder: 1 document is overdue");
  });
});