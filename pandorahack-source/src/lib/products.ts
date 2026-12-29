import type { Product } from "@/types/product";

// SAMPLE CATALOG DATA — placeholder products and prices for development/demo
// purposes only. Replace with real inventory before going live. All items
// are legitimate authorized-research / educational tools.

export const products: Product[] = [
  // ---------- RFID & NFC Research ----------
  {
    id: "p-rfid-01",
    slug: "proxread-rfid-analyzer",
    name: "ProxRead RFID Analyzer",
    brand: "Pandora Labs",
    categorySlug: "rfid-nfc-research",
    price: 189.0,
    compareAtPrice: 219.0,
    currency: "USD",
    shortDescription:
      "Handheld 125kHz/13.56MHz RFID read/analysis tool for authorized access-control research.",
    description:
      "The ProxRead RFID Analyzer is a handheld research tool for reading and analyzing low- and high-frequency RFID credentials. Designed for security researchers and access-control auditors working with explicit written authorization. Includes rechargeable battery, OLED display, and companion desktop app for tag-data logging.",
    specs: [
      { label: "Frequency bands", value: "125 kHz / 13.56 MHz" },
      { label: "Battery", value: "1200 mAh Li-ion, ~8h active use" },
      { label: "Connectivity", value: "USB-C, Bluetooth LE" },
      { label: "Display", value: "0.96in OLED" },
      { label: "Weight", value: "92 g" },
    ],
    stock: 24,
    stockStatus: "in-stock",
    isFeatured: true,
    isPopular: true,
    tags: ["rfid", "125khz", "13.56mhz", "access-control"],
    images: ["rfid-analyzer-1", "rfid-analyzer-2", "rfid-analyzer-3"],
    sku: "PL-RFID-0001",
  },
  {
    id: "p-rfid-02",
    slug: "nfc-field-kit",
    name: "NFC Field Research Kit",
    brand: "Pandora Labs",
    categorySlug: "rfid-nfc-research",
    price: 149.0,
    currency: "USD",
    shortDescription:
      "Portable NFC read/write/emulation kit with blank tag assortment for protocol research.",
    description:
      "A complete field kit for NFC protocol research: a USB NFC reader/writer, an assortment of rewriteable NTAG/MIFARE test tags, and a reference card set for common encoding formats. Ideal for coursework, CTF practice, and authorized facility audits.",
    specs: [
      { label: "Supported tags", value: "NTAG213/215/216, MIFARE Classic 1K/4K" },
      { label: "Interface", value: "USB-A, PC/SC compliant" },
      { label: "Kit contents", value: "Reader, 10x blank tags, carry case" },
      { label: "OS support", value: "Windows, macOS, Linux" },
    ],
    stock: 41,
    stockStatus: "in-stock",
    isPopular: true,
    tags: ["nfc", "mifare", "ntag", "kit"],
    images: ["nfc-kit-1", "nfc-kit-2"],
    sku: "PL-RFID-0002",
  },
  {
    id: "p-rfid-03",
    slug: "longrange-proxcard-cloner",
    name: "LongRange ProxCard Cloner",
    brand: "Vectra Security",
    categorySlug: "rfid-nfc-research",
    price: 259.0,
    currency: "USD",
    shortDescription:
      "Extended-range 125kHz prox credential analysis device for authorized penetration testing engagements.",
    description:
      "Built for authorized physical-penetration-test engagements, the LongRange ProxCard analysis device extends read distance on common 125kHz prox formats for assessing badge-reader placement and shielding. Requires signed engagement authorization per our terms of sale; intended for licensed security professionals.",
    specs: [
      { label: "Frequency", value: "125 kHz" },
      { label: "Max read range", value: "Up to 10 cm (format-dependent)" },
      { label: "Power", value: "Internal rechargeable + external pack support" },
      { label: "Form factor", value: "Pocket-sized, 140 x 70 x 18 mm" },
    ],
    stock: 7,
    stockStatus: "low-stock",
    isNew: true,
    tags: ["rfid", "pentest", "125khz", "physical-security"],
    images: ["prox-cloner-1", "prox-cloner-2"],
    sku: "VS-RFID-0003",
  },
  {
    id: "p-rfid-04",
    slug: "rfid-shield-test-sleeve-pack",
    name: "RFID Shielding Test Sleeve Pack",
    brand: "Pandora Labs",
    categorySlug: "rfid-nfc-research",
    price: 24.0,
    currency: "USD",
    shortDescription:
      "Set of 10 calibrated shielding sleeves for evaluating RFID credential attenuation.",
    description:
      "A set of ten calibrated test sleeves with varying attenuation ratings, used to benchmark and demonstrate RFID shielding effectiveness during research and awareness training.",
    specs: [
      { label: "Sleeves included", value: "10, mixed attenuation ratings" },
      { label: "Compatible formats", value: "Card and fob form factors" },
      { label: "Material", value: "Layered conductive weave" },
    ],
    stock: 120,
    stockStatus: "in-stock",
    tags: ["rfid", "shielding", "accessory"],
    images: ["shield-sleeves-1"],
    sku: "PL-RFID-0004",
  },

  // ---------- Embedded Hardware ----------
  {
    id: "p-emb-01",
    slug: "blackboard-devkit-rev3",
    name: "BlackBoard DevKit Rev. 3",
    brand: "Pandora Labs",
    categorySlug: "embedded-hardware",
    price: 79.0,
    currency: "USD",
    shortDescription:
      "ARM Cortex-M4 development board with UART/SPI/I2C/JTAG breakouts for firmware research.",
    description:
      "A general-purpose ARM Cortex-M4 development board aimed at firmware security coursework and embedded reverse engineering. Exposes UART, SPI, I2C, and JTAG headers alongside a USB-C debug/power interface and open-source board files.",
    specs: [
      { label: "MCU", value: "ARM Cortex-M4 @ 180MHz" },
      { label: "Flash / RAM", value: "1MB / 256KB" },
      { label: "Debug", value: "On-board SWD/JTAG, USB-C" },
      { label: "I/O", value: "UART, SPI, I2C, 24x GPIO" },
    ],
    stock: 60,
    stockStatus: "in-stock",
    isFeatured: true,
    isNew: true,
    tags: ["embedded", "devboard", "jtag", "firmware"],
    images: ["devkit-1", "devkit-2", "devkit-3"],
    sku: "PL-EMB-0001",
  },
  {
    id: "p-emb-02",
    slug: "spi-i2c-bus-pirate-pro",
    name: "Bus Pirate Pro Interface Tool",
    brand: "Vectra Security",
    categorySlug: "embedded-hardware",
    price: 69.0,
    currency: "USD",
    shortDescription:
      "Universal serial bus interface tool for probing SPI, I2C, UART, and 1-Wire devices.",
    description:
      "A universal bus interface tool for interacting with unknown or undocumented embedded hardware. Supports SPI, I2C, UART, and 1-Wire protocols through a simple serial terminal command set, with voltage-level auto-detection to protect target boards.",
    specs: [
      { label: "Protocols", value: "SPI, I2C, UART, 1-Wire, raw bitbang" },
      { label: "Voltage range", value: "1.2V – 5.5V, auto-detect" },
      { label: "Interface", value: "USB-C to PC, terminal-based" },
    ],
    stock: 33,
    stockStatus: "in-stock",
    isPopular: true,
    tags: ["embedded", "spi", "i2c", "uart", "bus-tool"],
    images: ["bus-pirate-1", "bus-pirate-2"],
    sku: "VS-EMB-0002",
  },
  {
    id: "p-emb-03",
    slug: "flashwriter-spi-nor-programmer",
    name: "FlashWriter SPI NOR Programmer",
    brand: "Pandora Labs",
    categorySlug: "embedded-hardware",
    price: 54.0,
    currency: "USD",
    shortDescription:
      "High-speed SPI NOR/NAND flash programmer with SOIC8 test clip for firmware extraction research.",
    description:
      "A high-speed SPI NOR/NAND flash programmer intended for firmware extraction and re-flashing during authorized hardware research. Ships with an SOIC8 test clip, SOIC16 adapter, and open-source host software.",
    specs: [
      { label: "Supported chips", value: "SPI NOR/NAND, common SOIC8/16 pinouts" },
      { label: "Max clock", value: "50 MHz" },
      { label: "Included", value: "SOIC8 clip, SOIC16 adapter, USB cable" },
    ],
    stock: 18,
    stockStatus: "in-stock",
    tags: ["embedded", "flash", "firmware", "programmer"],
    images: ["flashwriter-1", "flashwriter-2"],
    sku: "PL-EMB-0003",
  },
  {
    id: "p-emb-04",
    slug: "jtag-debug-breakout-set",
    name: "JTAG/SWD Debug Breakout Set",
    brand: "Vectra Security",
    categorySlug: "embedded-hardware",
    price: 29.0,
    currency: "USD",
    shortDescription:
      "Assorted JTAG and SWD breakout adapters for connecting to unlabeled debug headers.",
    description:
      "A set of common JTAG/SWD breakout adapters and pogo-pin jigs for quickly connecting to unlabeled or non-standard debug headers found during embedded hardware teardown research.",
    specs: [
      { label: "Adapters included", value: "10-pin, 20-pin, Tag-Connect style, pogo jig" },
      { label: "Compatibility", value: "ARM SWD, generic JTAG" },
    ],
    stock: 54,
    stockStatus: "in-stock",
    tags: ["embedded", "jtag", "swd", "accessory"],
    images: ["jtag-breakout-1"],
    sku: "VS-EMB-0004",
  },

  // ---------- Software Defined Radio ----------
  {
    id: "p-sdr-01",
    slug: "widescan-sdr-receiver",
    name: "WideScan SDR Receiver",
    brand: "Pandora Labs",
    categorySlug: "software-defined-radio",
    price: 149.0,
    currency: "USD",
    shortDescription:
      "24MHz–1.8GHz wideband SDR receiver for authorized RF spectrum research and analysis.",
    description:
      "A wideband software-defined radio receiver covering 24 MHz to 1.8 GHz, suitable for spectrum monitoring, protocol analysis, and educational RF research. Works with popular open-source SDR software on Windows, macOS, and Linux.",
    specs: [
      { label: "Frequency range", value: "24 MHz – 1.8 GHz" },
      { label: "Sample rate", value: "Up to 3.2 MS/s" },
      { label: "Resolution", value: "8-bit" },
      { label: "Interface", value: "USB 2.0" },
    ],
    stock: 47,
    stockStatus: "in-stock",
    isFeatured: true,
    isPopular: true,
    tags: ["sdr", "rf", "receiver"],
    images: ["sdr-receiver-1", "sdr-receiver-2", "sdr-receiver-3"],
    sku: "PL-SDR-0001",
  },
  {
    id: "p-sdr-02",
    slug: "duplexsdr-transceiver",
    name: "DuplexSDR Transceiver Module",
    brand: "Vectra Security",
    categorySlug: "software-defined-radio",
    price: 329.0,
    currency: "USD",
    shortDescription:
      "Half-duplex HF–UHF SDR transceiver for licensed and authorized RF research use.",
    description:
      "A half-duplex transmit/receive SDR module spanning HF through UHF, intended for licensed radio amateurs and authorized RF security researchers. Transmission requires appropriate licensing and compliance with local spectrum regulations.",
    specs: [
      { label: "Frequency range", value: "1 MHz – 1 GHz (Tx), 1 MHz – 6 GHz (Rx)" },
      { label: "Tx power", value: "Up to 10 dBm (configurable)" },
      { label: "Interface", value: "USB 3.0" },
    ],
    stock: 12,
    stockStatus: "in-stock",
    isNew: true,
    tags: ["sdr", "transceiver", "rf", "licensed-use"],
    images: ["sdr-transceiver-1", "sdr-transceiver-2"],
    sku: "VS-SDR-0002",
  },
  {
    id: "p-sdr-03",
    slug: "directional-rf-antenna-kit",
    name: "Directional RF Antenna Kit",
    brand: "Pandora Labs",
    categorySlug: "software-defined-radio",
    price: 44.0,
    currency: "USD",
    shortDescription:
      "Log-periodic directional antenna kit for SDR signal direction-finding exercises.",
    description:
      "A compact log-periodic directional antenna with telescoping elements, designed to pair with WideScan-class receivers for signal direction-finding exercises and RF source localization training.",
    specs: [
      { label: "Frequency range", value: "200 MHz – 1.3 GHz" },
      { label: "Gain", value: "~6 dBi" },
      { label: "Connector", value: "SMA male" },
    ],
    stock: 29,
    stockStatus: "in-stock",
    tags: ["sdr", "antenna", "accessory"],
    images: ["directional-antenna-1"],
    sku: "PL-SDR-0003",
  },
  {
    id: "p-sdr-04",
    slug: "rf-shield-enclosure-box",
    name: "RF Shield Enclosure Box",
    brand: "Vectra Security",
    categorySlug: "software-defined-radio",
    price: 36.0,
    currency: "USD",
    shortDescription:
      "Portable Faraday enclosure for isolating devices under test during RF research.",
    description:
      "A rigid, foam-lined Faraday enclosure for isolating a device under test from ambient RF during emissions research and controlled signal-replay exercises in the lab.",
    specs: [
      { label: "Shielding effectiveness", value: ">60 dB, 10 MHz–3 GHz" },
      { label: "Interior size", value: "20 x 15 x 10 cm" },
      { label: "Access", value: "Zippered RF-sealed flap" },
    ],
    stock: 22,
    stockStatus: "in-stock",
    tags: ["sdr", "faraday", "enclosure"],
    images: ["rf-enclosure-1"],
    sku: "VS-SDR-0004",
  },

  // ---------- Electronics & Debugging ----------
  {
    id: "p-elec-01",
    slug: "logicview-8ch-analyzer",
    name: "LogicView 8-Channel Analyzer",
    brand: "Pandora Labs",
    categorySlug: "electronics-debugging",
    price: 59.0,
    currency: "USD",
    shortDescription:
      "8-channel USB logic analyzer with 24MHz sampling for digital bus debugging.",
    description:
      "An 8-channel USB logic analyzer capable of 24 MHz sampling, suitable for capturing and decoding SPI, I2C, UART, and other digital buses during hardware debugging and protocol reverse-engineering work.",
    specs: [
      { label: "Channels", value: "8" },
      { label: "Max sample rate", value: "24 MHz" },
      { label: "Protocol decoders", value: "SPI, I2C, UART, CAN (software)" },
    ],
    stock: 38,
    stockStatus: "in-stock",
    isPopular: true,
    tags: ["electronics", "logic-analyzer", "debugging"],
    images: ["logic-analyzer-1", "logic-analyzer-2"],
    sku: "PL-ELEC-0001",
  },
  {
    id: "p-elec-02",
    slug: "benchprobe-oscilloscope-mini",
    name: "BenchProbe Mini Oscilloscope",
    brand: "Vectra Security",
    categorySlug: "electronics-debugging",
    price: 119.0,
    currency: "USD",
    shortDescription:
      "Dual-channel handheld oscilloscope for bench-level signal inspection.",
    description:
      "A compact dual-channel digital oscilloscope for bench-level signal inspection, glitch detection, and power-rail analysis while debugging embedded targets.",
    specs: [
      { label: "Channels", value: "2" },
      { label: "Bandwidth", value: "30 MHz" },
      { label: "Sample rate", value: "100 MS/s" },
      { label: "Display", value: "4in color TFT" },
    ],
    stock: 15,
    stockStatus: "in-stock",
    isNew: true,
    tags: ["electronics", "oscilloscope", "debugging"],
    images: ["oscilloscope-1", "oscilloscope-2"],
    sku: "VS-ELEC-0002",
  },
  {
    id: "p-elec-03",
    slug: "precision-teardown-toolkit",
    name: "Precision Teardown Toolkit",
    brand: "Pandora Labs",
    categorySlug: "electronics-debugging",
    price: 39.0,
    currency: "USD",
    shortDescription:
      "32-piece precision driver and spudger set for device teardown and hardware research.",
    description:
      "A 32-piece precision driver, spudger, and anti-static tool set for safely disassembling consumer and embedded devices during hardware research and component identification.",
    specs: [
      { label: "Pieces", value: "32" },
      { label: "Driver bits", value: "Phillips, Torx, Pentalobe, Tri-point, flathead" },
      { label: "Extras", value: "ESD-safe spudgers, suction cup, tweezers" },
    ],
    stock: 70,
    stockStatus: "in-stock",
    tags: ["electronics", "teardown", "tools"],
    images: ["teardown-kit-1"],
    sku: "PL-ELEC-0003",
  },
  {
    id: "p-elec-04",
    slug: "benchtop-power-supply-30v",
    name: "Benchtop Lab Power Supply 30V/5A",
    brand: "Vectra Security",
    categorySlug: "electronics-debugging",
    price: 89.0,
    currency: "USD",
    shortDescription:
      "Adjustable 30V/5A linear-regulated benchtop supply for hardware lab work.",
    description:
      "An adjustable 0–30V, 0–5A benchtop power supply with current limiting and a digital readout, suited for powering and stress-testing embedded targets during debugging sessions.",
    specs: [
      { label: "Voltage range", value: "0–30V" },
      { label: "Current range", value: "0–5A" },
      { label: "Display", value: "Dual digital voltage/current" },
    ],
    stock: 0,
    stockStatus: "out-of-stock",
    tags: ["electronics", "power-supply", "bench"],
    images: ["power-supply-1"],
    sku: "VS-ELEC-0004",
  },

  // ---------- Educational Security Kits ----------
  {
    id: "p-edu-01",
    slug: "campus-ctf-starter-kit",
    name: "Campus CTF Starter Kit",
    brand: "Pandora Labs",
    categorySlug: "educational-security-kits",
    price: 229.0,
    currency: "USD",
    shortDescription:
      "Classroom bundle combining RFID, embedded, and SDR tools for intro security courses.",
    description:
      "A classroom-ready bundle pairing an RFID/NFC research kit, an embedded development board, and an entry-level SDR receiver, with a companion curriculum outline for introductory hardware security courses and CTF practice.",
    specs: [
      { label: "Includes", value: "1x NFC kit, 1x DevKit, 1x WideScan SDR, guide booklet" },
      { label: "Audience", value: "University / bootcamp classrooms" },
      { label: "License", value: "Classroom use, up to 30 students" },
    ],
    stock: 16,
    stockStatus: "in-stock",
    isFeatured: true,
    isNew: true,
    tags: ["education", "kit", "bundle", "ctf"],
    images: ["ctf-kit-1", "ctf-kit-2"],
    sku: "PL-EDU-0001",
  },
  {
    id: "p-edu-02",
    slug: "intro-hardware-hacking-kit",
    name: "Intro to Hardware Hacking Kit",
    brand: "Pandora Labs",
    categorySlug: "educational-security-kits",
    price: 99.0,
    currency: "USD",
    shortDescription:
      "Beginner-friendly bundle of bus tools and a devboard with a guided workbook.",
    description:
      "A beginner-friendly bundle pairing a Bus Pirate Pro interface tool with a BlackBoard DevKit and a guided workbook covering UART console access, SPI/I2C sniffing, and basic firmware dumping exercises.",
    specs: [
      { label: "Includes", value: "1x Bus Pirate Pro, 1x DevKit, workbook (PDF + print)" },
      { label: "Skill level", value: "Beginner" },
    ],
    stock: 34,
    stockStatus: "in-stock",
    isPopular: true,
    tags: ["education", "kit", "beginner"],
    images: ["intro-kit-1"],
    sku: "PL-EDU-0002",
  },
  {
    id: "p-edu-03",
    slug: "rf-research-fundamentals-kit",
    name: "RF Research Fundamentals Kit",
    brand: "Vectra Security",
    categorySlug: "educational-security-kits",
    price: 189.0,
    currency: "USD",
    shortDescription:
      "SDR receiver, antenna kit, and shield enclosure bundle with an RF fundamentals guide.",
    description:
      "A self-paced RF fundamentals bundle combining the WideScan SDR Receiver, a directional antenna kit, and an RF shield enclosure, together with a 10-module guide covering spectrum analysis basics and signal capture ethics.",
    specs: [
      { label: "Includes", value: "1x SDR receiver, 1x antenna kit, 1x RF enclosure, guide" },
      { label: "Format", value: "Self-paced, digital + print guide" },
    ],
    stock: 20,
    stockStatus: "in-stock",
    tags: ["education", "kit", "sdr"],
    images: ["rf-fundamentals-kit-1"],
    sku: "VS-EDU-0003",
  },
  {
    id: "p-edu-04",
    slug: "access-control-awareness-kit",
    name: "Access Control Awareness Kit",
    brand: "Pandora Labs",
    categorySlug: "educational-security-kits",
    price: 79.0,
    currency: "USD",
    shortDescription:
      "Demonstration kit for physical-security awareness training on RFID badge risks.",
    description:
      "A demonstration-focused kit for physical security awareness training, pairing a ProxRead analyzer with shielding test sleeves and a presenter's guide for illustrating RFID badge-cloning risks to non-technical audiences.",
    specs: [
      { label: "Includes", value: "1x ProxRead Analyzer, shielding sleeves, presenter guide" },
      { label: "Audience", value: "Corporate security awareness training" },
    ],
    stock: 25,
    stockStatus: "in-stock",
    tags: ["education", "kit", "awareness"],
    images: ["awareness-kit-1"],
    sku: "PL-EDU-0004",
  },

  // ---------- Accessories ----------
  {
    id: "p-acc-01",
    slug: "usb-c-debug-cable-set",
    name: "USB-C Debug Cable Set",
    brand: "Pandora Labs",
    categorySlug: "accessories",
    price: 14.0,
    currency: "USD",
    shortDescription:
      "Set of 5 reinforced USB-C cables in varied lengths for bench and field use.",
    description:
      "A set of five reinforced USB-C cables in 15cm, 30cm, 1m, 1.8m, and 3m lengths, built for durability during frequent connect/disconnect cycles on the bench or in the field.",
    specs: [
      { label: "Lengths", value: "15cm, 30cm, 1m, 1.8m, 3m" },
      { label: "Data rate", value: "USB 2.0, 480 Mbps" },
    ],
    stock: 200,
    stockStatus: "in-stock",
    tags: ["accessory", "cable"],
    images: ["usb-cable-set-1"],
    sku: "PL-ACC-0001",
  },
  {
    id: "p-acc-02",
    slug: "sma-antenna-adapter-pack",
    name: "SMA Antenna Adapter Pack",
    brand: "Vectra Security",
    categorySlug: "accessories",
    price: 19.0,
    currency: "USD",
    shortDescription:
      "12-piece SMA/RP-SMA adapter pack for mixing SDR and antenna hardware.",
    description:
      "A 12-piece SMA and RP-SMA adapter pack covering the most common connector mismatches encountered when pairing SDR hardware with third-party antennas.",
    specs: [
      { label: "Pieces", value: "12" },
      { label: "Types", value: "SMA male/female, RP-SMA male/female, barrel" },
    ],
    stock: 85,
    stockStatus: "in-stock",
    tags: ["accessory", "sdr", "antenna"],
    images: ["sma-adapters-1"],
    sku: "VS-ACC-0002",
  },
  {
    id: "p-acc-03",
    slug: "hardshell-carry-case-medium",
    name: "Hard-Shell Carry Case (Medium)",
    brand: "Pandora Labs",
    categorySlug: "accessories",
    price: 34.0,
    currency: "USD",
    shortDescription:
      "Foam-lined hard-shell case for transporting field research tools safely.",
    description:
      "A foam-lined, weather-resistant hard-shell case sized to fit most of our handheld research tools and accessory bundles, ideal for transport between labs or field engagements.",
    specs: [
      { label: "Interior size", value: "28 x 20 x 9 cm" },
      { label: "Material", value: "ABS shell, die-cut foam insert" },
    ],
    stock: 46,
    stockStatus: "in-stock",
    tags: ["accessory", "case"],
    images: ["carry-case-1"],
    sku: "PL-ACC-0003",
  },
  {
    id: "p-acc-04",
    slug: "esd-safe-mat-grounding-kit",
    name: "ESD-Safe Mat & Grounding Kit",
    brand: "Vectra Security",
    categorySlug: "accessories",
    price: 27.0,
    currency: "USD",
    shortDescription:
      "Anti-static bench mat with wrist strap and grounding cord for safe hardware work.",
    description:
      "An anti-static bench mat paired with a wrist strap and grounding cord, protecting sensitive boards and chips from ESD damage during hardware research and rework.",
    specs: [
      { label: "Mat size", value: "60 x 45 cm" },
      { label: "Includes", value: "Mat, wrist strap, 2x grounding cords" },
    ],
    stock: 58,
    stockStatus: "in-stock",
    isNew: true,
    tags: ["accessory", "esd", "bench"],
    images: ["esd-mat-1"],
    sku: "VS-ACC-0004",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.isNew);
}

export function getPopularProducts(): Product[] {
  return products.filter((p) => p.isPopular);
}

export function getBrands(): string[] {
  return Array.from(new Set(products.map((p) => p.brand))).sort();
}

export function getAllTags(): string[] {
  return Array.from(new Set(products.flatMap((p) => p.tags))).sort();
}
