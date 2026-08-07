import Link from "next/link";
import ProductCard from "@/components/ui/ProductCard";

export default function ProductSection({ title, products }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h2 className="text-center text-2xl font-black tracking-tight sm:text-3xl">{title}</h2>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-8 flex justify-center border-t border-gray-200 pt-8">
        <Link
          href="/category/casual"
          className="rounded-full border border-gray-300 px-10 py-3 text-sm font-medium hover:bg-gray-100"
        >
          View All
        </Link>
      </div>
    </section>
  );
}
