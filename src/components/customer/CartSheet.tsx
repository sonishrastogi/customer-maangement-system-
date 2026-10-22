import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShoppingBasket,
  X,
} from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/cart";
import { money, useStore } from "@/lib/store";
import { useCustomerAuth } from "@/lib/auth";
import { toast } from "sonner";

export function CartSheet() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { customer } = useCustomerAuth();
  const { addOrder } = useStore();

  const {
    items,
    totalItems,
    subtotal,
    deliveryFee,
    totalSavings,
    grandTotal,
    amountNeededForFreeDelivery,
    freeDeliveryThreshold,
    isCartOpen,
    closeCart,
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

    // Add to store orders list so it reflects in the system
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

    // Close the cart sheet and open confirmation
    closeCart();
    setCheckoutModalOpen(true);
    clearCart();
  };

  const deliveryProgress = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));

  return (
    <>
      <Sheet open={isCartOpen} onOpenChange={(open) => !open && closeCart()}>
        <SheetContent
          side="right"
          className="flex w-full flex-col p-0 sm:max-w-md md:max-w-lg bg-card text-card-foreground border-l border-border"
        >
          {/* ── Sheet Header ─────────────────────────────────────────── */}
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div className="flex items-center gap-2.5">
              <div className="gradient-brand grid size-8 place-items-center rounded-lg text-primary-foreground">
                <ShoppingBag className="size-4" />
              </div>
              <div>
                <SheetTitle className="text-base font-semibold">Shopping Cart</SheetTitle>
                <p className="text-xs text-muted-foreground">
                  {totalItems === 0
                    ? "0 items"
                    : `${totalItems} ${totalItems === 1 ? "item" : "items"} in your cart`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {items.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearCart}
                  className="h-8 text-xs text-muted-foreground hover:text-destructive gap-1 px-2.5"
                >
                  <Trash2 className="size-3.5" />
                  Clear
                </Button>
              )}
              <SheetClose asChild>
                <Button variant="ghost" size="icon" className="size-8 rounded-lg">
                  <X className="size-4" />
                  <span className="sr-only">Close</span>
                </Button>
              </SheetClose>
            </div>
          </div>

          {/* ── Free Delivery Progress Indicator ─────────────────────── */}
          {items.length > 0 && (
            <div className="border-b border-border bg-muted/40 px-5 py-3">
              <div className="flex items-center justify-between text-xs mb-1.5">
                {amountNeededForFreeDelivery === 0 ? (
                  <span className="flex items-center gap-1.5 font-medium text-success">
                    <CheckCircle2 className="size-3.5" />
                    You qualify for <strong>FREE Delivery!</strong>
                  </span>
                ) : (
                  <span className="text-muted-foreground">
                    Add{" "}
                    <strong className="text-foreground">
                      {money(amountNeededForFreeDelivery)}
                    </strong>{" "}
                    more for <strong>FREE Delivery</strong>
                  </span>
                )}
                <span className="text-[11px] font-semibold text-muted-foreground">
                  {deliveryProgress}%
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full gradient-brand rounded-full transition-all duration-300"
                  style={{ width: `${deliveryProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* ── Cart Items List / Empty State ────────────────────────── */}
          <div className="flex-1 overflow-y-auto px-5 py-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="grid size-16 place-items-center rounded-2xl bg-muted text-muted-foreground/50 shadow-inner">
                  <ShoppingBasket className="size-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-base">Your cart is empty</h3>
                  <p className="text-xs text-muted-foreground max-w-xs">
                    Explore our fresh fruits, vegetables, dairy, and grocery items to fill your
                    cart.
                  </p>
                </div>
                <Button
                  onClick={closeCart}
                  className="gradient-brand text-primary-foreground rounded-xl text-xs font-semibold px-5 shadow-[var(--shadow-soft)] hover:opacity-90"
                >
                  Start Shopping
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="card-soft flex items-center gap-3 p-3 transition-colors hover:border-primary/30"
                  >
                    {/* Emoji Thumbnail */}
                    <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-muted text-2xl">
                      {item.image}
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <div>
                          <p className="text-xs font-semibold truncate leading-tight">
                            {item.name}
                          </p>
                          <p className="text-[10px] text-muted-foreground">{item.category}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromCart(item.id)}
                          className="size-6 text-muted-foreground hover:text-destructive"
                          title="Remove item"
                        >
                          <Trash2 className="size-3.5" />
                        </Button>
                      </div>

                      {/* Pricing & Quantity Controls */}
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-xs font-bold">{money(item.price)}</span>
                          {item.mrp > item.price && (
                            <span className="text-[10px] text-muted-foreground line-through">
                              {money(item.mrp)}
                            </span>
                          )}
                        </div>

                        {/* Quantity Counter */}
                        <div className="flex items-center gap-1.5 rounded-lg border border-border bg-background p-0.5">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="grid size-6 place-items-center rounded text-muted-foreground hover:bg-muted hover:text-foreground active:scale-95 transition-all"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.stock}
                            className="grid size-6 place-items-center rounded text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed active:scale-95 transition-all"
                            aria-label="Increase quantity"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>

                        {/* Item Subtotal */}
                        <span className="text-xs font-semibold text-foreground">
                          {money(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ── Summary & Actions Footer ─────────────────────────────── */}
          {items.length > 0 && (
            <div className="border-t border-border bg-card p-5 space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>{money(subtotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery fee</span>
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
                      <Sparkles className="size-3" />
                      Total Savings
                    </span>
                    <span>- {money(totalSavings)}</span>
                  </div>
                )}
                <Separator className="my-2" />
                <div className="flex justify-between text-sm font-bold text-foreground">
                  <span>Grand Total</span>
                  <span className="text-base text-primary">{money(grandTotal)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <Button
                  onClick={handleSimulatedCheckout}
                  className="w-full h-11 gradient-brand text-primary-foreground font-semibold rounded-xl shadow-[var(--shadow-soft)] hover:opacity-90 active:scale-[0.99] gap-2"
                >
                  Proceed to Checkout ({money(grandTotal)})
                  <ArrowRight className="size-4" />
                </Button>

                <Button
                  variant="outline"
                  onClick={() => {
                    closeCart();
                    navigate("/shop/cart");
                  }}
                  className="w-full h-9 rounded-xl text-xs font-medium"
                >
                  View Full Cart Page
                </Button>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* ── Order Placed Simulated Confirmation Modal ────────────── */}
      <Dialog open={checkoutModalOpen} onOpenChange={setCheckoutModalOpen}>
        <DialogContent className="max-w-sm rounded-2xl p-6 text-center">
          <div className="mx-auto mb-3 grid size-14 place-items-center rounded-2xl bg-success/15 text-success">
            <CheckCircle2 className="size-8" />
          </div>
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Order Placed Successfully!</DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground mt-1">
              Thank you for shopping with FreshCart. Your order has been placed as a demo order.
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
    </>
  );
}
