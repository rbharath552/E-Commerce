import CategoryPageClient from "@/components/category/CategoryPageClient";
import NewsletterBanner from "@/components/layout/NewsletterBanner";
import { DRESS_STYLES } from "@/data/products";

export async function generateStaticParams() {
  return DRESS_STYLES.map((style) => ({ slug: style.toLowerCase() }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return {
    title: `${slug.charAt(0).toUpperCase() + slug.slice(1)} — SHOP.CO`,
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;

  return (
    <>
      <CategoryPageClient slug={slug} />
      <div className="pb-10 pt-4">
        <NewsletterBanner />
      </div>
    </>
  );
}
