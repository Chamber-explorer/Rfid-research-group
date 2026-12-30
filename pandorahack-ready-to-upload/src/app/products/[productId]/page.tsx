import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { ExplodedPreview } from "@/components/ExplodedPreview";
import { SpecTable } from "@/components/SpecTable";
import { BuyDirect } from "@/components/BuyDirect";
import { ProductCard } from "@/components/ProductCard";
import { getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ productId: p.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[productId]">): Promise<Metadata> {
  const { productId } = await params;
  const product = getProduct(productId);
  if (!product) return {};
  return {
    title: product.name,
    description: product.summary,
    openGraph: { title: product.name, description: product.summary },
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[productId]">) {
  const { productId } = await params;
  const product = getProduct(productId);
  if (!product) notFound();

  const otherProducts = products.filter((p) => p.id !== product.id);

  return (
    <>
      <section className="border-b border-border bg-aurora-grid bg-aurora-glow">
        <Container className="grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              {product.category}
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-3 text-lg text-muted">{product.tagline}</p>

            <div className="mt-6 space-y-3 text-foreground/90">
              {product.description.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8">
              <BuyDirect product={product} />
            </div>
          </div>

          <ExplodedPreview label={product.name} />
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-semibold">Specifications</h2>
          <p className="mt-2 max-w-xl text-muted">
            {product.specsAvailable
              ? "Confirmed specifications for this device."
              : "Specifications are being finalized and will appear here before launch."}
          </p>
          <div className="mt-8">
            <SpecTable groups={product.specGroups} specsAvailable={product.specsAvailable} />
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-surface py-16">
        <Container>
          <h2 className="text-2xl font-semibold">Other PandoraHack hardware</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
