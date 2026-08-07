import Hero from "@/components/home/Hero";
import BrandStrip from "@/components/home/BrandStrip";
import ProductSection from "@/components/home/ProductSection";
import DressStyle from "@/components/home/DressStyle";
import Testimonials from "@/components/home/Testimonials";
import NewsletterBanner from "@/components/layout/NewsletterBanner";
import { products } from "@/data/products";

export const metadata = {
  title: "SHOP.CO — Find Clothes That Match Your Style",
  description:
    "Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality.",
};

export default function HomePage() {
  const newArrivals = products.slice(0, 4);
  const topSelling = products.slice(6, 10);

  return (
    <>
      <Hero />
      <BrandStrip />
      <ProductSection title="NEW ARRIVALS" products={newArrivals} />
      <div className="mx-auto max-w-7xl border-t border-gray-200" />
      <ProductSection title="TOP SELLING" products={topSelling} />
      <DressStyle />
      <Testimonials />
      <div className="pb-10">
        <NewsletterBanner />
      </div>
    </>
  );
}
