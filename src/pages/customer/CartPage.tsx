import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCart } from "@/lib/cart";
import { money, useStore } from "@/lib/store";
import { useCustomerAuth } from "@/lib/auth";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { toast } from "sonner";

export default function CartPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { customer } = useCustomerAuth();
  const { addOrder } = useStore();

  useDocumentMeta({
    title: `Shopping Cart — ${t("common.brand")}`,
    description: "Review items in your cart and proceed to checkout.",
  });

  const {
    items,
    totalItems,
    subtotal,
    deliveryFee,
    totalSavings,
    grandTotal,
    amountNeededForFreeDelivery,
    freeDeliveryThreshold,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [placedOrderInfo, setPlacedOrderInfo] = useState<{
    id: string;
    itemsCount: number;
    amount: number;
  } | null>(null);

  const handleSimulatedCheckout = () => {
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    const orderId = `#ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const today = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    addOrder({
      id: orderId,
      customer: customer?.name || "Valued Customer",
      date: today,
      amount: grandTotal,
      status: "paid",
    });

    setPlacedOrderInfo({
      id: orderId,
      itemsCount: totalItems,
      amount: grandTotal,
    });

    setCheckoutModalOpen(true);
    clearCart();
  };

  const deliveryProgress = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));

  return (
    <div className="space-y-6">
      {/* ── Breadcrumb & Back Link ───────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back to Shop
        </Link>
        <span className="text-xs text-muted-foreground">
          {totalItems} {totalItems === 1 ? "item" : "items"}
        </span>
      </div>

      {/* ── Header ───────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Shopping Cart</h1>
          <p className="text-sm text-muted-foreground">
            Manage your selected groceries, adjust quantities, and review your order.
          </p>
        </div>
        {items.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={clearCart}
            className="self-start sm:self-auto text-xs text-muted-foreground hover:text-destructive gap-1.5 rounded-xl"
          >
            <Trash2 className="size-3.5" />
            Clear Cart
          </Button>
        )}
      </div>

      {/* ── Content ──────────────────────────────────────────────────── */}
      {items.length === 0 ? (
        <div className="card-soft flex flex-col items-center justify-center p-12 text-center space-y-4">
          <div className="grid size-20 place-items-center rounded-3xl bg-muted text-muted-foreground/60 shadow-inner">
            <ShoppingBag className="size-10" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-semibold">Your cart is empty</h2>
            <p className="text-sm text-muted-foreground max-w-sm">
              Your grocery basket is currently empty. Explore our aisles to find the freshest
              produce, dairy, bakery, and snacks!
            </p>
          </div>
          <Button
            onClick={() => navigate("/shop")}
            className="gradient-brand text-primary-foreground font-semibold rounded-xl px-6 h-11 shadow-[var(--shadow-soft)] hover:opacity-90"
          >
            Continue Shopping
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* ── Left Column: Items List ──────────────────────────────── */}
          <div className="space-y-4 lg:col-span-2">
            {/* Free Delivery Tracker Card */}
            <div className="card-soft p-4 bg-muted/30">
              <div className="flex items-center justify-between text-xs mb-2">
                {amountNeededForFreeDelivery === 0 ? (
                  <span className="flex items-center gap-1.5 font-medium text-success">
                    <CheckCircle2 className="size-4" />
                    <strong>Congratulations!</strong> You have unlocked FREE Delivery!
                  </span>
                ) : (
                  <span className="text-muted-foreground">
                    Add{" "}
                    <strong className="text-foreground">
                      {money(amountNeededForFreeDelivery)}
                    </strong>{" "}
                    more groceries to enjoy <strong>FREE Delivery</strong>
                  </span>
                )}
                <span className="font-semibold text-xs text-muted-foreground">
                  {deliveryProgress}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full gradient-brand rounded-full transition-all duration-300"
                  style={{ width: `${deliveryProgress}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="card-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 transition-shadow hover:shadow-[var(--shadow-soft)]"
                >
                  <div className="flex items-center gap-3.5">
                    {/* Emoji Thumbnail */}
                    <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-muted text-3xl">
                      {item.image}
                    </div>

                    {/* Information */}
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        {item.category}
                      </p>
                      <h3 className="font-semibold text-sm leading-snug">{item.name}</h3>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="font-bold text-sm">{money(item.price)}</span>
                        {item.mrp > item.price && (
                          <span className="text-xs text-muted-foreground line-through">
                            {money(item.mrp)}
                          </span>
                        )}
                        <span className="text-[11px] text-muted-foreground font-mono">
                          {item.sku}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quantity and Line Subtotal Controls */}
                  <div className="flex items-center justify-between sm:justify-end gap-5 border-t sm:border-t-0 pt-3 sm:pt-0">
                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2 rounded-xl border border-border bg-background p-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="grid size-7 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground active:scale-95 transition-all"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                        className="grid size-7 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed active:scale-95 transition-all"
                        aria-label="Increase quantity"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>

                    {/* Total Price for this item */}
                    <div className="text-right min-w-[70px]">
                      <p className="text-sm font-bold text-foreground">
                        {money(item.price * item.quantity)}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        ({item.quantity} × {money(item.price)})
                      </p>
                    </div>

                    {/* Delete button */}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromCart(item.id)}
                      className="size-8 text-muted-foreground hover:text-destructive rounded-lg"
                      title="Remove product"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Button
                variant="outline"
                onClick={() => navigate("/shop")}
                className="rounded-xl text-xs font-semibold gap-2"
              >
                <ArrowLeft className="size-3.5" />
                Add More Products
              </Button>
            </div>
          </div>

          {/* ── Right Column: Order Summary ─────────────────────────── */}
          <div className="space-y-4">
            <div className="card-soft p-5 space-y-4 sticky top-24">
              <h2 className="text-base font-bold">Order Summary</h2>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="font-medium text-foreground">{money(subtotal)}</span>
                </div>

                <div className="flex justify-between text-muted-foreground">
                  <span>Estimated Delivery</span>
                  <span>
                    {deliveryFee === 0 ? (
                      <span className="font-semibold text-success">FREE</span>
                    ) : (
                      money(deliveryFee)
                    )}
                  </span>
                </div>

                {totalSavings > 0 && (
                  <div className="flex justify-between text-success font-medium">
                    <span className="flex items-center gap-1">
                      <Sparkles className="size-3.5" />
                      Total Savings
                    </span>
                    <span>- {money(totalSavings)}</span>
                  </div>
                )}

                <Separator className="my-2" />

                <div className="flex justify-between text-base font-bold text-foreground">
                  <span>Total Amount</span>
                  <span className="text-lg text-primary">{money(grandTotal)}</span>
                </div>
              </div>

              <Button
                onClick={handleSimulatedCheckout}
                className="w-full h-12 gradient-brand text-primary-foreground font-semibold rounded-xl shadow-[var(--shadow-soft)] hover:opacity-90 active:scale-[0.99] text-sm"
              >
                Proceed to Checkout ({money(grandTotal)})
              </Button>

              {/* Guarantees */}
              <div className="space-y-2 pt-2 border-t border-border text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Truck className="size-4 text-primary shrink-0" />
                  <span>Fast, contactless doorstep grocery delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-primary shrink-0" />
                  <span>100% Genuine and farm-fresh quality checked</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="size-4 text-primary shrink-0" />
                  <span>Hassle-free replacement guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Order Placed Simulated Confirmation Modal ────────────── */}
      <Dialog open={checkoutModalOpen} onOpenChange={setCheckoutModalOpen}>
        <DialogContent className="max-w-sm rounded-2xl p-6 text-center">
          <div className="mx-auto mb-3 grid size-14 place-items-center rounded-2xl bg-success/15 text-success">
            <CheckCircle2 className="size-8" />
          </div>
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Order Placed Successfully!</DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground mt-1">
              Thank you for shopping with FreshCart. Your simulated order has been created.
            </DialogDescription>
          </DialogHeader>

          {placedOrderInfo && (
            <div className="my-4 rounded-xl bg-muted/50 p-4 text-left text-xs space-y-2 border border-border">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order ID:</span>
                <span className="font-semibold">{placedOrderInfo.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Customer:</span>
                <span className="font-semibold">{customer?.name || "Customer"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Items:</span>
                <span className="font-semibold">{placedOrderInfo.itemsCount}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-sm font-bold">
                <span>Amount Paid:</span>
                <span className="text-primary">{money(placedOrderInfo.amount)}</span>
              </div>
            </div>
          )}

          <Button
            onClick={() => {
              setCheckoutModalOpen(false);
              navigate("/shop");
            }}
            className="w-full gradient-brand text-primary-foreground font-semibold rounded-xl h-10 shadow-[var(--shadow-soft)]"
          >
            Continue Shopping
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
