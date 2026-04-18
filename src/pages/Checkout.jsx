import { use } from "react";
import { CartContext } from "../context/CartContext";
import CartSummary from "../components/CartSummary";
import CheckoutForm from "../components/CheckoutForm";
import { useCheckout } from "../hooks/useCheckout";

const Checkout = () => {
  const { items, cartTotal } = use(CartContext);
  const { mutateAsync: submitCheckout } = useCheckout();

  if (items.length === 0) {
    return <h1>Your cart is empty</h1>;
  }

  const handleCheckout = async (formData) => {
    try {
      const orderData = {
        userId: 1,
        data: new Date().toISOString(),
        products: items,
        customer: {
          name: formData.get("name"),
          email: formData.get("email"),
          address: formData.get("address"),
          city: "test city",
          zip: "2344",
        },
      };

      await submitCheckout(orderData);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <CheckoutForm onSubmit={handleCheckout} />
        <CartSummary items={items} cartTotal={cartTotal} />
      </div>
    </div>
  );
};
export default Checkout;
