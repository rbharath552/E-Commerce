import Image from "next/image";
import { Trash2 } from "lucide-react";
import QuantitySelector from "@/components/product/QuantitySelector";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

export default function CartItem({ item }) {
  const { increaseQty, decreaseQty, removeItem } = useCart();

  return (
    <div className="flex gap-4 border-b border-gray-100 py-5 last:border-b-0">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F0F0F0] sm:h-24 sm:w-24">
        <Image src={`/products/${item.id}.jpg`} alt={item.name} fill className="object-contain p-1" />
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold sm:text-base">{item.name}</h3>
            <p className="mt-1 text-xs text-gray-500">
              Size: <span className="capitalize">{item.size}</span>
            </p>
            <p className="text-xs text-gray-500">
              Color: <span className="capitalize">{item.color}</span>
            </p>
          </div>
          <button
            onClick={() => removeItem(item.key)}
            aria-label={`Remove ${item.name} from cart`}
            className="text-red-500 hover:text-red-600"
          >
            <Trash2 size={18} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-base font-bold">{formatPrice(item.price)}</span>
          <QuantitySelector
            qty={item.qty}
            onChange={(next) =>
              next > item.qty ? increaseQty(item.key) : decreaseQty(item.key)
            }
          />
        </div>
      </div>
    </div>
  );
}
