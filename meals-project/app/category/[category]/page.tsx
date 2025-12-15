import PaginatedMeals from "@/components/PaginatedMeals";

type MealBief = {
    strMeal: string;
    strMealThumb: string;
    idMeal: string;
}

type MealResponse = {
    meals: MealBief[];
}

type Params = {
    params: Promise<{ category: string }>;
}

export default async function CategoryPage({ params }: Params) {

    const { category } = await params;

    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error(`Failed fetch meals for category ${category}`);

    const data: MealResponse = await res.json();

    return <div className="CategoryPage container mx-auto py-8">
        <h1 className="text-center font-bold text-4xl italic text-amber-700 mb-8">
            Meals in {category}
        </h1>

        {data.meals ? (
            <PaginatedMeals meals={data.meals} />
        ) : (
            <p className="text-center text-xl text-slate-500">
                No meals found.
            </p>
        )}
    </div>
}