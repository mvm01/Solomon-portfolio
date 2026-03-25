export interface LeadInput {
  name: string;
  email: string;
  company?: string;
  message?: string;
  website?: string;
}

export interface StoredLead extends LeadInput {
  id: string;
  createdAt: string;
}

export interface DataProvider {
  createLead(data: LeadInput): Promise<StoredLead>;
}

let activeProvider: DataProvider | null = null;

export async function getDataProvider(): Promise<DataProvider> {
  if (activeProvider) {
    return activeProvider;
  }

  const { MockProvider } = await import("@/lib/mockProvider");

  // Swap MockProvider for future implementations like GoogleSheetsProvider,
  // AirtableProvider, or PostgresProvider once credentials and infrastructure exist.
  activeProvider = new MockProvider();
  return activeProvider;
}

