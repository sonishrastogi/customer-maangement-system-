import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { type Product } from "@/data/mock";
import { toast } from "sonner";

export type CartItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  mrp: number;
  stock: number;
  sku: string;
  image: string;
  description?: string | undefined;
  quantity: number;
};

export type CartContextType = {
  items: CartItem[];
  addToCart: (product: Product, qtyToAdd?: number) => void;
  updateQuantity: (productId: string, newQty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  getItemQuantity: (productId: string) => number;
  totalItems: number;
  totalUniqueItems: number;
  subtotal: number;
  totalMrp: number;
  totalSavings: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  amountNeededForFreeDelivery: number;
  grandTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

const CART_STORAGE_KEY = "freshcart_customer_cart";
const FREE_DELIVERY_THRESHOLD = 499;
const STANDARD_DELIVERY_FEE = 40;

function readSavedCart(): CartItem[] {
  try {
    if (typeof window === "undefined") return [];
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    return saved ? (JSON.parse(saved) as CartItem[]) : [];
  } catch (error) {
    console.error("Failed to read cart from localStorage:", error);
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => readSavedCart());
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Sync cart changes with localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Failed to save cart to localStorage:", error);
    }
  }, [items]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const toggleCart = useCallback(() => setIsCartOpen((prev) => !prev), []);

  const addToCart = useCallback((product: Product, qtyToAdd = 1) => {
    if (product.stock <= 0) {
      toast.error(`${product.name} is out of stock`);
      return;
    }

    setItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);

      if (existing) {
        const nextQty = existing.quantity + qtyToAdd;
        if (nextQty > product.stock) {
          toast.warning(`Maximum available stock (${product.stock}) reached for ${product.name}`);
          return prevItems.map((item) =>
            item.id === product.id ? { ...item, quantity: product.stock } : item,
          );
        }

        toast.success(`Updated ${product.name} quantity to ${nextQty}`);
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: nextQty } : item,
        );
      }

      const safeQty = Math.min(qtyToAdd, product.stock);
      toast.success(`${product.name} added to cart!`);
      return [
        ...prevItems,
        {
          id: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          mrp: product.mrp,
          stock: product.stock,
          sku: product.sku,
          image: product.image,
          description: product.description,
          quantity: safeQty,
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((productId: string, newQty: number) => {
    if (newQty <= 0) {
      setItems((prev) => {
        const target = prev.find((item) => item.id === productId);
        if (target) {
          toast.info(`${target.name} removed from cart`);
        }
        return prev.filter((item) => item.id !== productId);
      });
      return;
    }

    setItems((prev) =>
      prev.map((item) => {
        if (item.id === productId) {
          if (newQty > item.stock) {
            toast.warning(`Only ${item.stock} units available in stock`);
            return { ...item, quantity: item.stock };
          }
          return { ...item, quantity: newQty };
        }
        return item;
      }),
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setItems((prev) => {
      const target = prev.find((item) => item.id === productId);
      if (target) {
        toast.info(`${target.name} removed from cart`);
      }
      return prev.filter((item) => item.id !== productId);
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    toast.info("Cart has been cleared");
  }, []);

  const getItemQuantity = useCallback(
    (productId: string) => {
      const match = items.find((item) => item.id === productId);
      return match ? match.quantity : 0;
    },
    [items],
  );

  // Derived financial & quantity calculations
  const totalItems = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);

  const totalUniqueItems = items.length;

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  const totalMrp = useMemo(
    () => items.reduce((sum, item) => sum + item.mrp * item.quantity, 0),
    [items],
  );

  const totalSavings = Math.max(0, totalMrp - subtotal);

  const deliveryFee =
    subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : STANDARD_DELIVERY_FEE;

  const amountNeededForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const grandTotal = subtotal === 0 ? 0 : subtotal + deliveryFee;

  const value = useMemo<CartContextType>(
    () => ({
      items,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      getItemQuantity,
      totalItems,
      totalUniqueItems,
      subtotal,
      totalMrp,
      totalSavings,
      deliveryFee,
      freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
      amountNeededForFreeDelivery,
      grandTotal,
      isCartOpen,
      setIsCartOpen,
      openCart,
      closeCart,
      toggleCart,
    }),
    [
      items,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      getItemQuantity,
      totalItems,
      totalUniqueItems,
      subtotal,
      totalMrp,
      totalSavings,
      deliveryFee,
      amountNeededForFreeDelivery,
      grandTotal,
      isCartOpen,
      openCart,
      closeCart,
      toggleCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
