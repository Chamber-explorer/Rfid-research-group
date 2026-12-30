export interface DistributorRegion {
  region: string;
  /** True once a real, confirmed distributor list exists for this region. */
  hasConfirmedDistributors: boolean;
  distributors: { name: string; url?: string; notes?: string }[];
}

/**
 * Placeholder regional structure mirroring rfidresearchgroup.com's layout.
 * No distributor names are fabricated — each region stays empty until the
 * real RRG distributor network data is supplied.
 */
export const distributorRegions: DistributorRegion[] = [
  { region: "North America", hasConfirmedDistributors: false, distributors: [] },
  { region: "Europe", hasConfirmedDistributors: false, distributors: [] },
  { region: "Asia Pacific", hasConfirmedDistributors: false, distributors: [] },
  { region: "Latin America", hasConfirmedDistributors: false, distributors: [] },
];
