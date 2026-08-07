import { notFound } from "next/navigation";
import ProductDetailsClient from "@/components/product/ProductDetailsClient";
import NewsletterBanner from "@/components/layout/NewsletterBanner";
import { products, getProductById, getRelatedProducts } from "@/data/products";

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return {};
  return {
    title: `${product.name} — SHOP.CO`,
    description: product.description || `Shop the ${product.name} at SHOP.CO.`,
  };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  return (
    <>
      <ProductDetailsClient product={product} related={related} />
      <div className="pb-10 pt-6">
        <NewsletterBanner />
      </div>
    </>
  );
}
