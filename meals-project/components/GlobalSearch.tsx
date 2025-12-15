'use client';

import { useSearch } from "@/app/context/SearchContext";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";

export function GlobalSearch({ mobile = false, onClose }: { mobile?: boolean, onClose?: () => void }) {
    const { query, setQuery, meals, isLoading } = useSearch();
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }

        document.addEventListener('mousedown', onClick);

        return () => document.removeEventListener('mousedown', onClick);
    }, [])



    return <div ref={ref} className="relative">
        <input
            type="text"
            placeholder="Search meals..."
            value={query}
            onChange={e => { setQuery(e.target.value); setOpen(true); }}
            onFocus={() => setOpen(true)}
            className="w-[320px] p-2 pl-4 rounded-xl bg-white shadow focus:ring-1 focus:ring-amber-400 outline-none border-b border-b-amber-300"
        />

        {open && (
            <ul className={`absolute shadow-2xl rounded-xl w-[320px] mt-2 max-h-56 overflow-y-auto z-50 p-2 ${query ? 'bg-white' : ''}`}>
                {isLoading && <li className="p-2">Loading...</li>}

                {!isLoading && meals.length === 0 && query.trim() && (
                    <li className="p-2 text-slate-500">No results</li>
                )}

                {!isLoading &&
                    meals.slice(0, 5).map(meal => (
                        <li key={meal.idMeal} className="p-2 hover:bg-slate-100 rounded-lg">
                            <Link
                                className="flex items-center gap-3"
                                href={`/meal/${meal.idMeal}`}
                                onClick={() => {
                                    setOpen(false);
                                    if (mobile && onClose) onClose();
                                }}
                            >
                                <img src={meal.strMealThumb} className="w-10 h-10 rounded" />
                                <span>{meal.strMeal}</span>
                            </Link>
                        </li>
                    ))}
            </ul>
        )}
    </div>
}