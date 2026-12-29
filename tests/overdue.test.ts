import { describe, expect, it } from "vitest";
import { getOverdueDocuments } from "../lib/overdue";

describe("getOverdueDocuments", () => {
  it("returns outstanding documents due more than 7 days before the supplied date", () => {
    const documents = [
      { name: "Old", status: "outstanding", due_date: "2026-05-01" },
      { name: "Exactly 7 days", status: "outstanding", due_date: "2026-05-03" },
      { name: "Received", status: "received", due_date: "2026-05-01" },
      { name: "Not due", status: "outstanding", due_date: "2026-05-12" },
    ];

    expect(getOverdueDocuments(documents, "2026-05-10")).toEqual([documents[0]]);
  });

  it("returns exactly the two overdue seed documents on 28 Dec 2026", () => {
  const documents = [
    { name: "Q1 bank statement", status: "outstanding", due_date: "2026-12-19" },
    { name: "March bank statement", status: "received", due_date: "2026-12-08" },
    { name: "Van fuel receipts", status: "outstanding", due_date: "2026-12-18" },
    { name: "Parts wholesaler invoice", status: "received", due_date: "2026-12-13" },
    { name: "Flour supplier invoice", status: "outstanding", due_date: "2027-01-02" },
  ];

  expect(getOverdueDocuments(documents, "2026-12-28").map((d) => d.name)).toEqual([
    "Q1 bank statement",
    "Van fuel receipts",
  ]);
});
});
