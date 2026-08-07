import Image from "next/image";
import Link from "next/link";
import StarRating from "./StarRating";
import { formatPrice } from "@/lib/utils";

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex flex-col gap-3"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F0F0F0]">
        <Image
          src={`/products/${product.id}.jpg`}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
          className="object-contain transition-transform duration-300 group-hover:scale-105 p-2"
        />
        {product.discount > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-600">
            -{product.discount}%
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-semibold text-gray-900 sm:text-base">{product.name}</h3>
        <StarRating rating={product.rating} size={14} showValue />
        <div className="flex items-center gap-2">
          <span className="text-base font-bold text-gray-900 sm:text-lg">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
