import { useParams } from "react-router";
import { useProduct } from "../hooks/useProduct";
import { CartContext } from "../context/CartContext";
import { use, useState } from "react";
import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";

const fadeIn = keyframes`
    from {
        opacity:0;
        transform: translateY(-10px);
    }

    to{
        opacity: 1;
        transform: translateY(0);
    }
`;

const NotificationWrapper = styled.div`
  animation: ${fadeIn} 0.5s ease-out;
  position: absolute;
  top: 5rem;
  right: 1rem;
  background-color: #10b981;
  color: white;
  border-radius: 4px;
  padding: 0.5rem 1rem;
`;

const Product = () => {
  const { id } = useParams();
  const { addItem } = use(CartContext);
  const { data, error, isLoading } = useProduct(id);
  const [showNotification, setShowNotification] = useState(false);

  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading Product...
      </div>
    );
  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen">
        Error loading product...
      </div>
    );
  if (!data)
    return (
      <div className="flex items-center justify-center min-h-screen">
        Product not found
      </div>
    );

  const handleAddToCart = () => {
    addItem(data);
    setShowNotification(true);

    setTimeout(() => {
      setShowNotification(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      {showNotification && (
        <NotificationWrapper>Item add to the cart!</NotificationWrapper>
      )}
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="flex items-center justify-center bg-gray-50 p-8 rounded-lg">
              <img
                src={data.image}
                alt={data.title}
                className="max-h-96 object-contain"
              />
            </div>

            {/* Product Details */}
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">
                  {data.category}
                </p>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {data.title}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={
                          i < Math.floor(data.rating.rate)
                            ? "text-xl"
                            : "text-xl text-gray-300"
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-gray-600">
                    ({data.rating.count} reviews)
                  </span>
                  <span className="font-semibold text-gray-900">
                    {data.rating.rate}/5
                  </span>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <p className="text-4xl font-bold text-blue-600 mb-2">
                    ${data.price}
                  </p>
                </div>

                {/* Description */}
                <p className="text-gray-700 leading-relaxed mb-8">
                  {data.description}
                </p>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition duration-200"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Product;
