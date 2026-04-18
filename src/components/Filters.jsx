import { useCategories } from "../hooks/useCategories";

function SkeletonFilters() {
  return (
    <aside className="w-1/4 p-4 bg-white mb-4">
      <div className="mb-4">
        <div className="h-6 bg-gray-300 rounded mb-3 w-24 animate-pulse"></div>
        <div className="h-10 bg-gray-300 rounded w-full animate-pulse"></div>
      </div>

      <div className="h-6 bg-gray-300 rounded mb-4 w-20 animate-pulse"></div>

      <div>
        <div className="h-6 bg-gray-300 rounded mb-4 w-24 animate-pulse"></div>
        <div className="flex flex-wrap gap-2">
          {[...Array(5)].map((_, index) => (
            <div
              key={index}
              className="h-8 bg-gray-300 rounded-full w-24 animate-pulse"
            ></div>
          ))}
        </div>
      </div>
    </aside>
  );
}

const Filters = ({ filters, onFilter }) => {
  const { data, error, isLoading } = useCategories();

  if (isLoading) return <SkeletonFilters />;
  if (error) return <div>Error fetching categories...</div>;

  return (
    <aside className="w-1/4 p-4 bg-white mb-4">
      <div className="mb-4">
        <h2 className="text-lg font-semibold pb-4">Sort by </h2>
        <select
          className="w-full p-2 border rounded-md"
          onChange={(e) =>
            onFilter((prev) => ({ ...prev, sort: e.target.value }))
          }
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>
      <h2 className="text-lg font-semibold pb-4">Filters</h2>

      <div>
        <h3 className="text-lg font-semibold mb-4">Categories</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onFilter((prev) => ({ ...prev, category: "" }))}
            className={`px-3 py-1 rounded-full capitalize ${filters.category === "" ? "bg-blue-600 text-white" : "bg-gray-200 hover:bg-gray-300"}`}
          >
            All Products
          </button>
          {data.map((category) => (
            <button
              key={category}
              onClick={() => onFilter({ category })}
              className={`px-3 py-1 rounded-full capitalize ${filters.category === category ? "bg-blue-600 text-white" : "bg-gray-200 hover:bg-gray-300"}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};
export default Filters;
