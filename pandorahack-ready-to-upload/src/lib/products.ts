export type ProductId =
  | "pandoradeck"
  | "pandoradock"
  | "pandoraphone"
  | "esp32-dev-21";

export interface ProductSpecGroup {
  label: string;
  // When specsAvailable is false, rows are left empty and the UI renders
  // a "pending" placeholder instead of fabricated numbers.
  rows: { label: string; value?: string }[];
}

export interface Product {
  id: ProductId;
  name: string;
  tagline: string;
  category: string;
  summary: string;
  description: string[];
  specGroups: ProductSpecGroup[];
  /** Real spec values have been confirmed and entered above. */
  specsAvailable: boolean;
  /** A real price has been configured for Stripe checkout. */
  priceAvailable: boolean;
  priceCents?: number;
  /** Real product photography / 3D assets have been supplied. */
  mediaAvailable: boolean;
  availability: "coming-soon" | "preorder" | "available";
}

export const products: Product[] = [
  {
    id: "pandoradeck",
    name: "PandoraDeck",
    tagline: "The cyberdeck for field research",
    category: "Cyberdeck",
    summary:
      "A portable research terminal for RFID, NFC, and radio work in the field.",
    description: [
      "PandoraDeck is RRG's field-ready cyberdeck, built for researchers who need a self-contained terminal away from a bench.",
      "Full specifications, internal layout, and build details are being finalized and will be published here before launch.",
    ],
    specGroups: [
      { label: "Compute", rows: [{ label: "Processor" }, { label: "Memory" }, { label: "Storage" }] },
      { label: "Connectivity", rows: [{ label: "Radio modules" }, { label: "USB" }, { label: "Wireless" }] },
      { label: "Power", rows: [{ label: "Battery" }, { label: "Runtime" }, { label: "Charging" }] },
      { label: "Physical", rows: [{ label: "Dimensions" }, { label: "Weight" }, { label: "Display" }] },
    ],
    specsAvailable: false,
    priceAvailable: false,
    mediaAvailable: false,
    availability: "coming-soon",
  },
  {
    id: "pandoradock",
    name: "PandoraDock",
    tagline: "Multifunction hardware add-on for your phone",
    category: "Mobile add-on",
    summary:
      "A pocketable multi-tool add-on for smartphones with RFID, sub-GHz, and IR research capability.",
    description: [
      "PandoraDock extends your phone with the kind of multi-protocol hardware access researchers rely on in the field — without carrying a separate device.",
      "Capabilities and connector details are still being finalized and will be confirmed here ahead of launch.",
    ],
    specGroups: [
      { label: "Radio", rows: [{ label: "Sub-GHz" }, { label: "RFID / NFC" }, { label: "IR" }] },
      { label: "Connectivity", rows: [{ label: "Phone interface" }, { label: "Companion app" }] },
      { label: "Power", rows: [{ label: "Battery" }, { label: "Charging" }] },
      { label: "Physical", rows: [{ label: "Dimensions" }, { label: "Weight" }, { label: "Compatibility" }] },
    ],
    specsAvailable: false,
    priceAvailable: false,
    mediaAvailable: false,
    availability: "coming-soon",
  },
  {
    id: "pandoraphone",
    name: "PandoraPhone",
    tagline: "AI-powered burner phone",
    category: "Mobile device",
    summary:
      "A purpose-built, privacy-first handset with on-device AI assistance for researchers.",
    description: [
      "PandoraPhone pairs a minimal, disposable-friendly handset with on-device AI assistance, designed around privacy and field use rather than general consumption.",
      "Hardware configuration, OS details, and AI feature set are still being finalized and will be published here before launch.",
    ],
    specGroups: [
      { label: "Hardware", rows: [{ label: "Processor" }, { label: "Memory" }, { label: "Storage" }, { label: "Display" }] },
      { label: "Connectivity", rows: [{ label: "Cellular bands" }, { label: "Wi-Fi / Bluetooth" }] },
      { label: "AI", rows: [{ label: "On-device model" }, { label: "Assistant features" }] },
      { label: "Power", rows: [{ label: "Battery" }, { label: "Charging" }] },
    ],
    specsAvailable: false,
    priceAvailable: false,
    mediaAvailable: false,
    availability: "coming-soon",
  },
  {
    id: "esp32-dev-21",
    name: "ESP32 Dev 2.1",
    tagline: "RRG's ESP32 development hardware",
    category: "Development board",
    summary:
      "The reference ESP32 development board used across RRG research and tooling.",
    description: [
      "ESP32 Dev 2.1 is RRG's development board, built as a reliable reference platform for radio and embedded research.",
      "Full board specifications and pinout documentation are being finalized and will be published here before launch.",
    ],
    specGroups: [
      { label: "Core", rows: [{ label: "SoC" }, { label: "Flash" }, { label: "RAM" }] },
      { label: "I/O", rows: [{ label: "GPIO" }, { label: "USB" }, { label: "Antenna" }] },
      { label: "Power", rows: [{ label: "Input" }, { label: "Regulation" }] },
      { label: "Physical", rows: [{ label: "Dimensions" }, { label: "Form factor" }] },
    ],
    specsAvailable: false,
    priceAvailable: false,
    mediaAvailable: false,
    availability: "coming-soon",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
