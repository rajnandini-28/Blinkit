// components/CategorySection.jsx

const categories = [
  {
    id: 1,
    name: "Vegetables & Fruits",
    image:
      "https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=500&auto=format&fit=crop",
    bg: "bg-green-100",
  },
  {
    id: 2,
    name: "Dairy & Bread",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=500&auto=format&fit=crop",
    bg: "bg-yellow-100",
  },
  {
    id: 3,
    name: "Cold Drinks",
    image:
      "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=500&auto=format&fit=crop",
    bg: "bg-blue-100",
  },
  {
    id: 4,
    name: "Snacks",
    image:
      "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=500&auto=format&fit=crop",
    bg: "bg-orange-100",
  },
  {
    id: 5,
    name: "Beauty",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=500&auto=format&fit=crop",
    bg: "bg-pink-100",
  },
  {
    id: 6,
    name: "Cleaning",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=500&auto=format&fit=crop",
    bg: "bg-cyan-100",
  },
  {
    id: 7,
    name: "Instant Food",
    image:
      "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?q=80&w=500&auto=format&fit=crop",
    bg: "bg-red-100",
  },
  {
    id: 8,
    name: "Tea & Coffee",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=500&auto=format&fit=crop",
    bg: "bg-amber-100",
  },
];

export default function CategorySection() {
  return (
    <section className="px-4 md:px-8 py-8 bg-white">

      {/* Heading */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          Shop by Category
        </h2>

        <button className="text-green-600 font-semibold hover:text-green-700">
          See All
        </button>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">

        {categories.map((category) => (
          <div
            key={category.id}
            className={`${category.bg} rounded-2xl overflow-hidden cursor-pointer hover:scale-105 hover:shadow-xl transition duration-300`}
          >

            {/* Image */}
            <div className="h-32 flex items-center justify-center p-2">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>

            {/* Title */}
            <div className="p-3">
              <h3 className="text-sm md:text-base font-semibold text-gray-800 text-center leading-tight">
                {category.name}
              </h3>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}