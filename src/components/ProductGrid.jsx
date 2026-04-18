import { Link } from "react-router";

function SkeletonProductGrid() {
  return (
    <div className="w-3/4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
      {[...Array(6)].map((_, index) => (
        <div key={index} className="p-4 bg-white rounded shadow animate-pulse">
          <div className="h-40 bg-gray-300 mx-auto mb-4 rounded"></div>
          <div className="h-6 bg-gray-300 rounded mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-1/3 mt-2"></div>
        </div>
      ))}
    </div>
  );
}

const ProductGrid = ({ products, loading }) => {
  if (loading) return <SkeletonProductGrid />;

  return (
    <div className="w-3/4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
      {products.map((product) => (
        <Link
          key={product.id}
          to={`/products/${product.id}`}
          className="p-4 bg-white rounded shadow hover:shadow-lg transition-shadow"
        >
          <img
            src={product.image}
            alt={product.title}
            className="h-40 mx-auto mb-4 object-contain"
          />
          <h1 className="font-semibold text-lg">{product.title}</h1>
          <p className="text-gray-700 mt-2">${product.price}</p>
        </Link>
      ))}
    </div>
  );
};
export default ProductGrid;
