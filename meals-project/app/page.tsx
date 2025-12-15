import Link from "next/link";

type Category = {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

type CategoriesResponse = {
  categories: Category[];
}

export default async function HomePage() {

  const res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php', { next: { revalidate: 60 } });
  if (!res.ok) throw new Error('Failed to fetch categories');

  const data: CategoriesResponse = await res.json();

  return <div className="HomePage container mx-auto py-8">
    <h1 className="text-center font-bold italic text-4xl mb-8 text-amber-700">
      Meal Categories
    </h1>

    <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
      {data.categories.map((category: any) => (
        <li
          key={category.idCategory}
          className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition p-4"
        >
          <img
            className="w-full rounded-lg"
            src={category.strCategoryThumb}
            alt={category.strCategory}
          />

          <h3 className="font-bold text-2xl mt-4 text-amber-700">
            {category.strCategory}
          </h3>

          <p className="italic text-sm text-slate-600 mt-2">
            {category.strCategoryDescription.length > 150
              ? category.strCategoryDescription.slice(0, 150) + '...'
              : category.strCategoryDescription}
          </p>

          <Link
            href={`/category/${category.strCategory}`}
            className="mt-4 inline-block text-amber-600 font-semibold hover:underline"
          >
            View more →
          </Link>
        </li>
      ))}
    </ul>
  </div>
}