"use client";

import Link from "next/link";

const categories = [
  { name: "Electronics", icon: "💻", slug: "electronics" },
  { name: "Fashion", icon: "👔", slug: "fashion" },
  { name: "Sports", icon: "⚽", slug: "sports" },
  { name: "Home", icon: "🏠", slug: "home" },
  { name: "Sale", icon: "🏷️", slug: "sale" },
];

export default function CategoryBar() {
  return (
    <div className="bg-white shadow-sm border-b sticky top-[73px] z-30">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 overflow-x-auto py-3 hide-scrollbar">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/category/${category.slug}`}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full font-medium whitespace-nowrap transition"
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}