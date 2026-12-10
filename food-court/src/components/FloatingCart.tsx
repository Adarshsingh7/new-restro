import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ChevronDown, ChevronUp, ShoppingBag, Trash2 } from "lucide-react";

import { RootState, AppDispatch } from "../store.ts";
import QuantityButton from "./QuantityButtons.tsx";
import { removeItem } from "../slice/cartSlice.ts";
import LocalStorageHandler from "../utils/LocalStorageHandler";

const money = (amount: number) => `₹${amount.toFixed(2)}`;

/**
 * Appears as soon as something is in the cart: what has been picked, and the
 * two things the customer can do next — look through the cart, or order.
 */
const FloatingCart = ({ restroId }: { restroId?: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const cart = useSelector((state: RootState) => state.cart.items);
  const totalAmount = useSelector((state: RootState) => state.cart.amount);
  const dispatch: AppDispatch = useDispatch();
  const navigate = useNavigate();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cart.length === 0) return null;

  const placeOrder = () => {
    const id = restroId ?? LocalStorageHandler.get<string>("restroId") ?? "";
    setIsOpen(false);
    navigate(`/menu/${id}/order`);
  };

  return (
    <div className="w-full overflow-hidden rounded-xl bg-gray-900 text-white shadow-lg">
      {/* The picked items, opened from "View cart". */}
      {isOpen && (
        <ul className="max-h-64 divide-y divide-white/10 overflow-y-auto px-4">
          {cart.map((cartItem) => (
            <li key={cartItem.lineId} className="flex items-center gap-3 py-3">
              <img
                alt=""
                src={cartItem.item.image}
                className="h-11 w-11 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium capitalize">
                  {cartItem.item.name}
                </p>
                {cartItem.selectedOptions.length > 0 && (
                  <p className="truncate text-xs text-white/60">
                    {cartItem.selectedOptions.map((o) => o.choice).join(", ")}
                  </p>
                )}
                <p className="text-xs text-white/60">
                  {money(cartItem.unitPrice)} each
                </p>
              </div>
              <QuantityButton
                quantity={cartItem.quantity}
                itemId={cartItem.itemId}
                lineId={cartItem.lineId}
              />
              <button
                type="button"
                aria-label={`Remove ${cartItem.item.name}`}
                className="shrink-0 rounded-full p-1.5 text-white/50 hover:bg-white/10 hover:text-white"
                onClick={() => dispatch(removeItem(cartItem.lineId))}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="flex items-center gap-3 p-3">
        <span className="relative shrink-0 pl-1">
          <ShoppingBag className="h-6 w-6" />
          <span className="absolute -right-1.5 -top-1.5 min-w-4 rounded-full bg-white px-1 text-center text-[10px] font-bold leading-4 text-gray-900">
            {totalItems}
          </span>
        </span>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex min-w-0 flex-1 items-center gap-1.5 text-left"
        >
          <span className="min-w-0">
            <span className="block text-sm font-semibold">
              {isOpen ? "Hide cart" : "View cart"}
            </span>
            <span className="block text-xs text-white/70">
              {totalItems} item{totalItems === 1 ? "" : "s"} ·{" "}
              {money(totalAmount)}
            </span>
          </span>
          {isOpen ? (
            <ChevronDown className="h-4 w-4 shrink-0" />
          ) : (
            <ChevronUp className="h-4 w-4 shrink-0" />
          )}
        </button>

        <button
          onClick={placeOrder}
          className="shrink-0 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-gray-900 hover:bg-gray-100"
        >
          Place order
        </button>
      </div>
    </div>
  );
};

export default FloatingCart;
