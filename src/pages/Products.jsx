import { useState } from "react";
import ProductGrid from "../components/ProductGrid";
import Filters from "../components/Filters";
import { useProducts } from "../hooks/useProducts";

const Products = () => {
  const [filters, setFilters] = useState({
    category: "",
    sort: "asc",
  });

  const { data, error, isLoading } = useProducts(filters);

  if (error) return <div>Error fetching products...</div>;

  return (
    <main className="flex bg-gray-100">
      <Filters filters={filters} onFilter={setFilters} />
      <ProductGrid products={data} loading={isLoading} />
    </main>
  );
};
export default Products;
