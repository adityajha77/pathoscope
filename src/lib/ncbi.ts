// src/lib/ncbi.ts

const NCBI_API_KEY = "d04630666325386b9440cb4bd7019ae39107"; // Provided by the user

interface NcbiVariant {
  name: string;
  risk: string; // e.g., "High", "Medium", "Low"
  confidence: string; // e.g., "96%"
  color: string; // e.g., "destructive", "secondary", "primary"
}

interface NcbiSearchResult {
  id: string;
  name: string;
  description: string;
  // Add other relevant fields like pathogen, collection location, mutations, etc.
}

/**
 * Fetches emerging variant data from NCBI.
 * This is a placeholder function. Actual implementation would involve
 * making requests to NCBI's E-utilities (e.g., ESearch, EFetch, ESummary)
 * and parsing the XML/JSON responses.
 *
 * For demonstration, it returns mock data.
 */
export async function getEmergingVariants(): Promise<NcbiVariant[]> {
  // In a real scenario, you would construct NCBI API requests here.
  // Example: Fetching SARS-CoV-2 variants and their metadata.
  // This would involve using the NCBI_API_KEY for authenticated requests.

  // For now, return mock data to simulate API response.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { name: "Omicron (B.1.1.529)", risk: "High", confidence: "98%", color: "destructive" },
        { name: "Delta (B.1.617.2)", risk: "Medium", confidence: "92%", color: "secondary" },
        { name: "Alpha (B.1.1.7)", risk: "Low", confidence: "85%", color: "primary" },
        { name: "L452R", risk: "High", confidence: "90%", color: "destructive" }, // Example mutation
        { name: "P681R", risk: "Medium", confidence: "80%", color: "secondary" }, // Example mutation
      ]);
    }, 1000); // Simulate network delay
  });
}

export async function searchNcbiPathogens(query: string): Promise<NcbiSearchResult[]> {
  // In a real scenario, this would involve making requests to NCBI's E-utilities
  // (e.g., ESearch for "nuccore" database, then EFetch for details).
  // The query would be sanitized and used to build the ESearch URL.

  // For now, return mock data based on the query.
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockResults: NcbiSearchResult[] = [
        { id: "NC_045512", name: "SARS-CoV-2, complete genome", description: "Pathogen: SARS-CoV-2, Collection Location: Wuhan, China, Sequence retrieval: Yes, Reference genome & genes: Spike, N, Mutation calling: L452R, P681R, Basic annotation: Gene -> Effect mapping" },
        { id: "MT007261", name: "SARS-CoV-2 isolate Wuhan-Hu-1, Spike glycoprotein gene", description: "Pathogen: SARS-CoV-2, Gene: Spike, Effect mapping: Receptor binding, Sequence retrieval: Yes" },
        { id: "MN908947", name: "SARS-CoV-2 isolate Wuhan-Hu-1, nucleocapsid protein gene", description: "Pathogen: SARS-CoV-2, Gene: N, Effect mapping: RNA binding, Sequence retrieval: Yes" },
        { id: "L452R_mutation", name: "SARS-CoV-2 L452R mutation", description: "Pathogen: SARS-CoV-2, Mutation: L452R, Gene: Spike, Effect: Increased transmissibility, Mutation calling: Yes" },
        { id: "P681R_mutation", name: "SARS-CoV-2 P681R mutation", description: "Pathogen: SARS-CoV-2, Mutation: P681R, Gene: Spike, Effect: Enhanced cleavage, Mutation calling: Yes" },
        { id: "NC_000913", name: "Escherichia coli K-12 substr. MG1655, complete genome", description: "Pathogen: Escherichia coli, Collection Location: Lab strain, Sequence retrieval: Yes, Reference genome & genes: All genes, Basic annotation: Gene -> Function mapping" },
        { id: "NC_004350", name: "Mycobacterium tuberculosis H37Rv, complete genome", description: "Pathogen: Mycobacterium tuberculosis, Collection Location: Human, Sequence retrieval: Yes, Reference genome & genes: All genes, Basic annotation: Gene -> Function mapping" },
        { id: "NC_001477", name: "Influenza A virus (A/H1N1/2009), complete genome", description: "Pathogen: Influenza A virus, Collection Location: Global, Sequence retrieval: Yes, Reference genome & genes: HA, NA, M, Basic annotation: Gene -> Effect mapping" },
      ];

      const filteredResults = mockResults.filter(
        (result) =>
          result.name.toLowerCase().includes(query.toLowerCase()) ||
          result.description.toLowerCase().includes(query.toLowerCase())
      );

      resolve(filteredResults);
    }, 800);
  });
}

/**
 * Fetches general dashboard metrics from NCBI.
 * This is a placeholder function.
 */
export interface DashboardMetrics {
  activeSequences: string;
  newVariants: string;
  highRiskAlerts: string;
  countries: string;
  sequencesAnalyzed: string;
  aiConfidenceScore: string;
}

export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        activeSequences: "2,500,000",
        newVariants: "55",
        highRiskAlerts: "9",
        countries: "200",
        sequencesAnalyzed: "15,000",
        aiConfidenceScore: "95.5%",
      });
    }, 1200);
  });
}
