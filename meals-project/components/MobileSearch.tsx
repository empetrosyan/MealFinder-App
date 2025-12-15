"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { GlobalSearch } from "./GlobalSearch";

export default function MobileSearch() {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const onClose = () => setOpen(false);

    return <div className="MobileSearch">
        <button
            className="cursor-pointer"
            onClick={() => setOpen(true)}
        >
            <Image
                src={'/search-icon.png'}
                alt="search-icon"
                width={23}
                height={20}
            />
        </button>

        {open && (
            <div className="
        fixed inset-0 bg-black/40 backdrop-blur-sm
        flex items-start justify-center
        pt-20 px-4 z-50
    ">
                <div ref={ref} className="w-full relative">
                    <button
                        onClick={onClose}
                        className=" absolute top-0 right-2 text-slate-700 text-xl font-bold 
                    hover:text-red-600 transition cursor-pointer"
                    > ✕ </button>

                    <div className="p-8 flex justify-center">
                        <GlobalSearch mobile onClose={onClose} />
                    </div>
                </div>
            </div>
        )}

    </div>
}
