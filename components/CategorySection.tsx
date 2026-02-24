import Link from "next/link";

interface CategorySectionProps {
  categories: string[];
}

export default function CategorySection({ categories }: CategorySectionProps) {
  const categoryIcons: { [key: string]: string } = {
    Electronics: "💻",
    Fashion: "👔",
    Sports: "⚽",
    Home: "🏠",
  };

  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Shop by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((category) => (
          <Link
            key={category}
            href={`/category/${category.toLowerCase()}`}
            className="group relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <div className="aspect-square flex flex-col items-center justify-center p-6">
              <span className="text-5xl mb-3 group-hover:scale-110 transition">
                {categoryIcons[category] || "📦"}
              </span>
              <span className="text-lg font-semibold text-gray-800">{category}</span>
              <span className="text-sm text-gray-500 mt-2">Shop Now →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}