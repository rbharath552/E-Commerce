import CartPageClient from "@/components/cart/CartPageClient";
import NewsletterBanner from "@/components/layout/NewsletterBanner";

export const metadata = {
  title: "Your Cart — SHOP.CO",
};

export default function CartPage() {
  return (
    <>
      <CartPageClient />
      <div className="pb-10 pt-6">
        <NewsletterBanner />
      </div>
    </>
  );
}
