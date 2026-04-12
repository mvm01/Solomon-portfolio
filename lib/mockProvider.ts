import type { DataProvider, LeadInput, StoredLead } from "@/lib/dataProvider";

const submissionStore: StoredLead[] = [];

export class MockProvider implements DataProvider {
  async createLead(data: LeadInput): Promise<StoredLead> {
    const record: StoredLead = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      ...data,
    };

    submissionStore.unshift(record);
    console.info("[MockProvider] Stored lead", {
      id: record.id,
      createdAt: record.createdAt,
      hasCompany: Boolean(record.company),
      hasMessage: Boolean(record.message),
    });

    return record;
  }
}
