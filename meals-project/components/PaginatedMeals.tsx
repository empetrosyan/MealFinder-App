'use client';

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";

type MealBief = {
    strMeal: string;
    strMealThumb: string;
    idMeal: string;
}

type Props = {
    meals: MealBief[];
}

export default function PaginatedMeals({ meals }: Props) {
    const [query, setQuery] = useState('');
    const [page, setPage] = useState(1);
    const itemsPerPage = 8;

    const filtered = useMemo(() => meals.filter(m => {
        return m.strMeal.toLowerCase().includes(query.toLowerCase());
    }), [meals, query]);

    const totalPages = Math.ceil(filtered.length / itemsPerPage);

    const current = useMemo(() => {
        const start = (page - 1) * itemsPerPage;
        return filtered.slice(start, start + itemsPerPage);
    }, [filtered, page])

    const next = () => setPage(prev => Math.min(totalPages, prev + 1));
    const prev = () => setPage(prev => Math.max(1, prev - 1));

    return <div className="PaginatedMeals">

        <input
            type="text"
            placeholder="Filter meals"
            value={query}
            onChange={e => { setQuery(e.target.value); setPage(1); }}
            className="outline-0 border-b-2 border-b-amber-300 p-2 pl-4 ml-3 mb-2 w-[250px] md:w-[300px] lg:w-[380px] text-[17px] md:text-lg lg:text-xl focus:border-b-amber-500"
        />

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {current.map(meal => (
                <Link
                    key={meal.idMeal}
                    href={`/meal/${meal.idMeal}`}
                    className="bg-white rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition p-4"
                >
                    <Image
                        src={meal.strMealThumb}
                        alt={meal.strMeal}
                        width={400}
                        height={300}
                        className="rounded-xl shadow mx-auto"
                    />
                    <h4 className="mt-4 text-xl font-semibold text-amber-700">
                        {meal.strMeal}
                    </h4>
                </Link>
            ))}
        </ul>

        <div className="flex items-center justify-center gap-4 mt-8">
            <button
                disabled={page === 1}
                onClick={prev}
                className="px-4 py-2 bg-slate-200 rounded-lg hover:bg-slate-300 disabled:opacity-40 disabled:hover:bg-slate-200 disabled:cursor-default cursor-pointer "
            >
                Prev
            </button>

            <span className="text-lg font-semibold">{page} / {totalPages}</span>

            <button
                disabled={page === totalPages}
                onClick={next}
                className="px-4 py-2 bg-slate-200 rounded-lg hover:bg-slate-300 disabled:opacity-40 disabled:hover:bg-slate-200 disabled:cursor-default cursor-pointer "
            >
                Next
            </button>
        </div>
    </div>
}