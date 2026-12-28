import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { WishlistGrid } from "@/components/product/wishlist-grid";

export const metadata: Metadata = {
  title: "Saved pieces",
  robots: { index: false },
};

export default function WishlistPage() {
  return (
    <>
      <PageHeader
        eyebrow="Saved for later"
        title={"Saved pieces"}
        description="Pieces you have saved on this device. Tap the heart on any product to add it."
        crumbs={[{ label: "Saved pieces" }]}
      />
      <div className="container-page">
        <WishlistGrid />
      </div>
    </>
  );
}
