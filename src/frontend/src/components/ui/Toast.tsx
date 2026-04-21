import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";

export function showCartToast(productName: string) {
  toast.success("Added to cart!", {
    description: productName,
    icon: <ShoppingCart size={16} />,
    duration: 3000,
  });
}

export function showErrorToast(message: string) {
  toast.error(message, { duration: 4000 });
}

export function showSuccessToast(message: string) {
  toast.success(message, { duration: 4000 });
}
