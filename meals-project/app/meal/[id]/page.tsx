import Image from "next/image";

type Params = {
    params: Promise<{ id: string }>;
}

type Meal = {
    idMeal: string;
    strMeal: string;
    strCategory: string;
    strArea: string;
    strMealThumb: string;
    strTags: string;
    strYoutube: string;
    [key: string]: any;
}

type MealResponse = {
    meals: Meal[];
}

export default async function MealPage({ params }: Params) {
    const { id } = await params;
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error(`Failed to fetch meal with id ${id}`);

    const data: MealResponse = await res.json();

    if (!data.meals || data.meals.length === 0) {
        return <p className="text-center mt-10 text-xl text-red-500">No Meal Found With ID {id}</p>
    }

    const meal = data.meals[0];

    const ingredients: { ingredient: string, measure: string }[] = [];
    for (let i = 1; i <= 20; i++) {
        const ing = meal[`strIngredient${i}`];
        const meas = meal[`strMeasure${i}`];
        if (ing && ing.trim() !== '') {
            ingredients.push({
                ingredient: ing,
                measure: meas
            });
        }
    }

    return <div className="MealPage container mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold italic text-amber-700 text-center mb-6">{meal.strMeal}</h1>

        <p className="text-center text-slate-700 mb-8">
            <strong className="text-amber-600">Category:</strong> {meal.strCategory} |
            <strong className="text-amber-600 pl-1">Area:</strong> {meal.strArea}
        </p>

        <div className="flex justify-center mb-10">
            <Image
                src={meal.strMealThumb}
                alt={meal.strMeal}
                width={400}
                height={400}
                className="rounded-2xl shadow-lg object-cover"
            />
        </div>

        <h2 className="text-2xl font-semibold text-amber-600 mb-4">Ingredients</h2>
        <ul className="grid md:grid-cols-2 gap-4 mb-10">
            {ingredients.map((item, index) => (
                <li
                    key={index}
                    className="bg-white rounded-xl p-3 shadow hover:shadow-lg transition flex justify-between"
                >
                    <span className="font-medium">{item.ingredient}</span>
                    <span className="text-slate-500">{item.measure}</span>
                </li>
            ))}
        </ul>

        {meal.strYoutube && (
            <div className="flex justify-center">
                <a
                    href={meal.strYoutube}
                    target="_blank"
                    className="px-6 py-3 bg-red-600 text-white font-semibold rounded-xl shadow hover:bg-red-700 transition"
                >
                    Watch on YouTube
                </a>
            </div>
        )}
    </div>
}
