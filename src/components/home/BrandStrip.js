const brands = ["VERSACE", "ZARA", "GUCCI", "PRADA", "Calvin Klein"];

export default function BrandStrip() {
  return (
    <div className="overflow-x-auto bg-black">
      <ul className="mx-auto flex max-w-7xl min-w-max items-center justify-between gap-10 px-6 py-6 sm:px-10">
        {brands.map((brand) => (
          <li
            key={brand}
            className="whitespace-nowrap text-lg font-bold tracking-wide text-white sm:text-2xl"
          >
            {brand}
          </li>
        ))}
      </ul>
    </div>
  );
}
