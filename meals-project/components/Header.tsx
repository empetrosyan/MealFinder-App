import { GlobalSearch } from "./GlobalSearch";
import MobileSearch from "./MobileSearch";
import Link from "next/link";

export default function Header() {
    const navItems = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' }
    ]

    return <header className="Header w-full bg-white shadow-md py-4 top-0 left-0 right-0 z-50 fixed">
        <div className="container mx-auto flex items-center justify-between px-2">

            <Link href="/" className="text-3xl font-bold italic text-amber-600 hover:text-amber-700 transition">
                MealFinder
            </Link>

            <div className=" flex items-center">
                <div className="hidden md:block w-[350px]">
                    <GlobalSearch />
                </div>

                <div className="md:hidden pr-5 pt-1">
                    <MobileSearch />
                </div>

                <ul className="flex gap-6 text-lg">
                    {navItems.map((navItem, idx) =>
                        <li key={idx} className="hover:text-amber-600 transition">
                            <Link href={navItem.href}>{navItem.name}</Link>
                        </li>)
                    }
                </ul>
            </div>
        </div>
    </header>
}
