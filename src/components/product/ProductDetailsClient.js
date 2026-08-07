"use client";

import { useState } from "react";
import Link from "next/link";
import { ListFilter, Check } from "lucide-react";
import ImageGallery from "./ImageGallery";
import ColorPicker from "./ColorPicker";
import SizePicker from "./SizePicker";
import QuantitySelector from "./QuantitySelector";
import ReviewCard from "./ReviewCard";
import StarRating from "@/components/ui/StarRating";
import ProductCard from "@/components/ui/ProductCard";
import Button from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { reviews as allReviews } from "@/data/products";

const TABS = ["Product Details", "Rating & Reviews", "FAQs"];

export default function ProductDetailsClient({ product, related }) {
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("Rating & Reviews");
  const [visibleReviews, setVisibleReviews] = useState(4);
  const [justAdded, setJustAdded] = useState(false);

  const { addItem } = useCart();

  function handleAddToCart() {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      tone: product.tone,
      color,
      size,
      qty,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <nav className="mb-4 text-xs text-gray-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black">Home</Link> /{" "}
        <Link href={`/category/${product.style.toLowerCase()}`} className="hover:text-black">
          {product.category}
        </Link>{" "}
        / <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <ImageGallery product={product} />

        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{product.name.toUpperCase()}</h1>
          <div className="mt-2">
            <StarRating rating={product.rating} size={16} showValue />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-600">
                  -{product.discount}%
                </span>
              </>
            )}
          </div>

          <p className="mt-4 text-sm text-gray-500">
            {product.description ||
              "Crafted from premium fabric for everyday comfort, this piece pairs easily with the rest of your wardrobe."}
          </p>

          <hr className="my-6 border-gray-200" />

          <div className="flex flex-col gap-6">
            <ColorPicker colors={product.colors} selected={color} onSelect={setColor} />
            <hr className="border-gray-200" />
            <SizePicker sizes={product.sizes} selected={size} onSelect={setSize} />
          </div>

          <hr className="my-6 border-gray-200" />

          <div className="flex items-center gap-4">
            <QuantitySelector qty={qty} onChange={setQty} />
            <Button onClick={handleAddToCart} className="flex-1">
              {justAdded ? (
                <span className="flex items-center gap-2">
                  <Check size={16} /> Added to Cart
                </span>
              ) : (
                "Add to Cart"
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-14">
        <div className="flex gap-8 border-b border-gray-200">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative pb-4 text-sm sm:text-base ${
                activeTab === tab ? "font-medium text-black" : "text-gray-400"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute inset-x-0 -bottom-px h-0.5 bg-black" />
              )}
            </button>
          ))}
        </div>

        {activeTab === "Product Details" && (
          <div className="py-8 text-sm text-gray-600">
            <p>
              {product.description ||
                "This piece is crafted from a soft and breathable fabric, offering superior comfort and style for any occasion."}
            </p>
            <ul className="mt-4 list-disc space-y-1 pl-5">
              <li>Category: {product.category}</li>
              <li>Style: {product.style}</li>
              <li>Available sizes: {product.sizes.join(", ")}</li>
            </ul>
          </div>
        )}

        {activeTab === "Rating & Reviews" && (
          <div className="py-8">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                All Reviews <span className="text-gray-400">({product.reviewCount})</span>
              </p>
              <div className="flex items-center gap-2">
                <button className="rounded-full border border-gray-200 p-2" aria-label="Filter reviews">
                  <ListFilter size={16} />
                </button>
                <select className="rounded-full border border-gray-200 px-3 py-2 text-sm">
                  <option>Latest</option>
                  <option>Highest Rated</option>
                  <option>Lowest Rated</option>
                </select>
                <Button variant="primary" className="hidden sm:inline-flex">Write a Review</Button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {allReviews.slice(0, visibleReviews).map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>

            {visibleReviews < allReviews.length && (
              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => setVisibleReviews((v) => v + 4)}
                  className="rounded-full border border-gray-300 px-8 py-3 text-sm font-medium hover:bg-gray-100"
                >
                  Load More Reviews
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === "FAQs" && (
          <div className="py-8 text-sm text-gray-600">
            <p className="font-medium text-gray-900">What sizes are available?</p>
            <p className="mt-1 mb-4">{product.sizes.join(", ")}.</p>
            <p className="font-medium text-gray-900">What is the return policy?</p>
            <p className="mt-1">Unworn items can be returned within 30 days of delivery.</p>
          </div>
        )}
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-14">
          <h2 className="text-center text-2xl font-black tracking-tight sm:text-3xl">
            YOU MIGHT ALSO LIKE
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
