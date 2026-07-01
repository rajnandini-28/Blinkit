import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductSection() {

  const [products, setProducts] =
    useState([]);

  useEffect(() => {

    const fetchProducts = async () => {
      try {

        const res = await fetch(
          "https://dummyjson.com/products?limit=200"
        );

        const data = await res.json();

        setProducts(data.products);

      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();

  }, []);

  // Grocery Products
  const groceryProducts =
    products.filter((item) =>
      [
        "groceries",
      ].includes(item.category)
    );

  // Beauty Products
  const beautyProducts =
    products.filter((item) =>
      [
        "beauty",
        "fragrances",
        "skin-care",
      ].includes(item.category)
    );

  // Furniture Products
  const furnitureProducts =
    products.filter((item) =>
      [
        "furniture",
        "home-decoration",
      ].includes(item.category)
    );

  // Electronics Products
  const electronicsProducts =
    products.filter((item) =>
      [
        "smartphones",
        "laptops",
      ].includes(item.category)
    );

  // Category Section Component
  const CategorySection = ({
    title,
    items,
  }) => {

    const [showAll, setShowAll] =
      useState(false);

    // Show only first 5 initially
    const visibleProducts =
      showAll
        ? items
        : items.slice(0, 5);

    return (

      <div className="mb-14">

        {/* Heading */}
        <div className="flex items-center justify-between mb-6">

          <h2 className="text-2xl font-bold text-gray-800">
            {title}
          </h2>

          <button
            onClick={() =>
              setShowAll(!showAll)
            }
            className="text-green-600 font-semibold hover:text-green-700"
          >
            {showAll
              ? "Show Less"
              : "Show More"}
          </button>

        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">

          {visibleProducts.map(
            (product) => (

              <ProductCard
                key={product.id}
                product={product}
              />

            )
          )}

        </div>

      </div>
    );
  };

  return (

    <section className="max-w-7xl mx-auto px-4 py-8">

      <CategorySection
        title="Groceries & Kitchen"
        items={groceryProducts}
      />

      <CategorySection
        title="Beauty & Personal Care"
        items={beautyProducts}
      />

      <CategorySection
        title="Home & Furniture"
        items={furnitureProducts}
      />

      <CategorySection
        title="Electronics"
        items={electronicsProducts}
      />

    </section>
  );
}