import type { Category } from "@/types/product";

export const categories: Category[] = [
  {
    slug: "rfid-nfc-research",
    name: "RFID & NFC Research",
    shortName: "RFID & NFC",
    description:
      "Readers, writers, and proximity analysis tools for authorized RFID and NFC security research.",
    icon: "ScanLine",
  },
  {
    slug: "embedded-hardware",
    name: "Embedded Hardware",
    shortName: "Embedded Hardware",
    description:
      "Development boards, programmers, and interface tools for embedded systems research.",
    icon: "Cpu",
  },
  {
    slug: "software-defined-radio",
    name: "Software Defined Radio",
    shortName: "SDR",
    description:
      "Wideband SDR receivers and transceivers for authorized RF signal research and analysis.",
    icon: "RadioTower",
  },
  {
    slug: "electronics-debugging",
    name: "Electronics & Debugging",
    shortName: "Electronics & Debug",
    description:
      "Logic analyzers, bus probes, and bench tools for hardware debugging and reverse engineering.",
    icon: "CircuitBoard",
  },
  {
    slug: "educational-security-kits",
    name: "Educational Security Kits",
    shortName: "Edu Kits",
    description:
      "Curated bundles and training kits for classrooms, labs, and self-paced security education.",
    icon: "GraduationCap",
  },
  {
    slug: "accessories",
    name: "Accessories",
    shortName: "Accessories",
    description:
      "Cables, antennas, enclosures, and other essentials to complete your research bench.",
    icon: "Cable",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
