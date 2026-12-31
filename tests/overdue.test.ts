import { describe, expect, it } from "vitest";
import { getOverdueDocuments, groupByClient } from "../lib/overdue";

describe("getOverdueDocuments", () => {
  it("returns outstanding documents due more than 7 days before the supplied date", () => {
    const documents = [
      { name: "8 days", status: "outstanding", due_date: "2026-05-02" },
      { name: "Exactly 7 days", status: "outstanding", due_date: "2026-05-03" },
      { name: "Received", status: "received", due_date: "2026-05-01" },
      { name: "Not due", status: "outstanding", due_date: "2026-05-12" },
    ];

    expect(getOverdueDocuments(documents, "2026-05-10")).toEqual([
      documents[0],
    ]);
  });

  it("returns exactly the two overdue seed documents on 28 Dec 2026", () => {
    const documents = [
      {
        name: "Q1 bank statement",
        status: "outstanding",
        due_date: "2026-12-19",
      },
      {
        name: "March bank statement",
        status: "received",
        due_date: "2026-12-08",
      },
      {
        name: "Van fuel receipts",
        status: "outstanding",
        due_date: "2026-12-18",
      },
      {
        name: "Parts wholesaler invoice",
        status: "received",
        due_date: "2026-12-13",
      },
      {
        name: "Flour supplier invoice",
        status: "outstanding",
        due_date: "2027-01-02",
      },
    ];

    expect(
      getOverdueDocuments(documents, "2026-12-28").map((d) => d.name),
    ).toEqual(["Q1 bank statement", "Van fuel receipts"]);
  });
});

describe("groupByClient", () => {
  const seedDocuments = [
    {
      client_id: "harbour",
      name: "March bank statement",
      status: "received",
      due_date: "2026-12-08",
    },
    {
      client_id: "harbour",
      name: "Van fuel receipts",
      status: "outstanding",
      due_date: "2026-12-18",
    },
    {
      client_id: "harbour",
      name: "Flour supplier invoice",
      status: "outstanding",
      due_date: "2027-01-02",
    },
    {
      client_id: "northgate",
      name: "Q1 bank statement",
      status: "outstanding",
      due_date: "2026-12-19",
    },
    {
      client_id: "northgate",
      name: "Parts wholesaler invoice",
      status: "received",
      due_date: "2026-12-13",
    },
  ];

  it("gives one group per client with one overdue document each, using the seed data", () => {
    const groups = groupByClient(
      getOverdueDocuments(seedDocuments, "2026-12-28"),
    );

    expect(groups.size).toBe(2);
    expect(groups.get("harbour")?.map((d) => d.name)).toEqual([
      "Van fuel receipts",
    ]);
    expect(groups.get("northgate")?.map((d) => d.name)).toEqual([
      "Q1 bank statement",
    ]);
  });

  it("puts all of one client's overdue documents in a single group", () => {
    const documents = [
      {
        client_id: "harbour",
        name: "Van fuel receipts",
        status: "outstanding",
        due_date: "2026-12-18",
      },
      {
        client_id: "harbour",
        name: "Flour supplier invoice",
        status: "outstanding",
        due_date: "2026-12-10",
      },
    ];
    const groups = groupByClient(getOverdueDocuments(documents, "2026-12-28"));

    expect(groups.size).toBe(1);
    expect(groups.get("harbour")?.map((d) => d.name)).toEqual([
      "Van fuel receipts",
      "Flour supplier invoice",
    ]);
  });
});
