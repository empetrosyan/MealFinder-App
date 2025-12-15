export default function AboutPage() {
    return <div className="AboutPage container mx-auto py-12">
        <h1 className="text-4xl font-bold italic text-amber-700 text-center mb-10">
            About MealFinder
        </h1>

        <div className="bg-white shadow-xl rounded-2xl p-10 max-w-4xl mx-auto">

            <p className="text-lg text-slate-700 mb-6">
                MealFinder is a modern and lightweight recipe browsing platform that helps
                you explore food categories, discover meals, and find your next favorite dish.
                We use data from the public MealDB API, and we transform it into a beautiful
                and clean user experience.
            </p>

            <p className="text-lg text-slate-700 mb-6">
                Whether you’re looking for something new to cook or studying culinary ideas,
                our website provides an easy-to-use interface, category browsing, ingredients,
                and global search features.
            </p>

            <h2 className="text-2xl font-semibold text-amber-600 mb-4">Our Mission</h2>

            <p className="text-lg text-slate-700 mb-6">
                Our mission is to make exploring meals simple, fast, and enjoyable.
                We focus on delivering:
            </p>

            <ul className="list-disc list-inside text-slate-700 text-lg space-y-2">
                <li>Clean and simple user experience</li>
                <li>Fast meal search & category filtering</li>
                <li>High-quality images and details</li>
                <li>Responsive UI for all devices</li>
            </ul>

        </div>
    </div>
}
