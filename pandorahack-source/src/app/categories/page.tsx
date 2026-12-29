import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/lib/categories";

export const metadata: Metadata = {
  title: "Product Categories",
  description:
    "Browse PandoraHack's product categories: RFID & NFC research, embedded hardware, SDR, electronics & debugging, educational kits, and accessories.",
};

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Browse"
        title="All Categories"
        description="Six focus areas for security research, education, and embedded engineering."
      />
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {categories.map((c) => (
          <CategoryCard key={c.slug} category={c} />
        ))}
      </div>
    </div>
  );
}
