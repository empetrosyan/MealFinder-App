"use client";

import { useState } from "react";

export default function ContactPage() {

    const [sent, setSent] = useState(false);

    const handleSubmit = (e: any) => {
        e.preventDefault();
        setSent(true);
    };

    return <div className="ContactPage container mx-auto py-12">

        <h1 className="text-4xl font-bold italic text-amber-700 text-center mb-10">
            Contact Us
        </h1>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">

            <div className="bg-white shadow-xl rounded-2xl p-8">
                <h2 className="text-2xl font-semibold text-amber-600 mb-4">Get in touch</h2>
                <p className="text-slate-600 mb-4">
                    Have questions or suggestions?
                    Feel free to reach out using the contact form.
                </p>

                <ul className="space-y-4 text-slate-700 text-lg">
                    <li className="flex items-center gap-3">
                        <img src="/email-icon.png" alt="" className=" w-10" /> <span>mealfinder@gmail.com</span>
                    </li>
                    <li className="flex items-center gap-3 pl-2">
                        <img src="/phone-icon.png" alt="" className=" w-7" /> <span>+123 456 7890</span>
                    </li>
                    <li className="flex items-center gap-3 pl-2">
                        <img src="/location-icon.png" alt="" className=" w-8" /> <span>Yerevan, Armenia</span>
                    </li>
                </ul>
            </div>

            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-xl rounded-2xl p-8 space-y-6"
            >
                <div>
                    <label className="block text-lg font-medium mb-1">Your Name</label>
                    <input
                        type="text"
                        required
                        className="w-full p-3 rounded-xl border border-gray-500 bg-slate-50 focus:border-slate-50 focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                </div>

                <div>
                    <label className="block text-lg font-medium mb-1">Email</label>
                    <input
                        type="email"
                        required
                        className="w-full p-3 rounded-xl border border-gray-500 bg-slate-50 focus:border-slate-50 focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                </div>

                <div>
                    <label className="block text-lg font-medium mb-1">Message</label>
                    <textarea
                        required
                        rows={4}
                        className="w-full p-3 rounded-xl border border-gray-500 bg-slate-50 focus:border-slate-50 focus:ring-2 focus:ring-amber-500 outline-none resize-none"
                    ></textarea>
                </div>

                <button
                    type="submit"
                    className="w-full bg-amber-600 text-white p-3 rounded-xl text-lg font-semibold hover:bg-amber-700 transition"
                >
                    Send Message
                </button>

                {sent && (
                    <p className="text-green-600 text-center font-semibold">
                        Message sent successfully!
                    </p>
                )}
            </form>

        </div>
    </div>
}
