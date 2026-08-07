import Image from "next/image";
import Link from "next/link";

const styles = [
  { name: "Casual", image: "/misc/dress-casual.jpg", className: "lg:col-span-1" },
  { name: "Formal", image: "/misc/dress-formal.jpg", className: "lg:col-span-2" },
  { name: "Party", image: "/misc/dress-party.jpg", className: "lg:col-span-2" },
  { name: "Gym", image: "/misc/dress-gym.jpg", className: "lg:col-span-1" },
];

export default function DressStyle() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-gray-100 p-6 sm:p-10">
        <h2 className="text-center text-2xl font-black tracking-tight sm:text-3xl">
          BROWSE BY DRESS STYLE
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {styles.map((style) => (
            <Link
              key={style.name}
              href={`/category/${style.name.toLowerCase()}`}
              className={`group relative h-52 overflow-hidden rounded-2xl ${style.className}`}
            >
              <Image
                src={style.image}
                alt={`Shop the ${style.name} collection`}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute left-6 top-5 text-xl font-bold text-white drop-shadow sm:text-2xl">
                {style.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
