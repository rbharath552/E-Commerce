import Image from "next/image";
import Link from "next/link";

const stats = [
  { value: "200+", label: "International Brands" },
  { value: "2,000+", label: "High-Quality Products" },
  { value: "30,000+", label: "Happy Customers" },
];

export default function Hero() {
  return (
    <section className="bg-[#F2F0F1]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
        <div>
          <h1 className="text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            FIND CLOTHES THAT MATCHES YOUR STYLE
          </h1>
          <p className="mt-5 max-w-md text-sm text-gray-600 sm:text-base">
            Browse through our diverse range of meticulously crafted garments, designed to
            bring out your individuality and cater to your sense of style.
          </p>
          <Link
            href="/category/casual"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-black px-10 py-4 text-sm font-medium text-white hover:bg-gray-800"
          >
            Shop Now
          </Link>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-gray-300 pt-6 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-xl font-bold sm:text-2xl">{stat.value}</dd>
                <dd className="text-xs text-gray-500 sm:text-sm">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative aspect-square w-full overflow-hidden rounded-2xl lg:aspect-[4/3]">
          <Image
            src="/misc/hero.jpg"
            alt="Two models wearing curated outfits from the new collection"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
