import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Menu, Search, ArrowRight } from "lucide-react";

const App = () => {
    const products = [
        {
            id: 1,
            name: "Minimalist Overcoat",
            price: "$299",
            image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&q=80&w=600",
        },
        {
            id: 2,
            name: "Silk Evening Dress",
            price: "$450",
            image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=600",
        },
        {
            id: 3,
            name: "Structured Blazer",
            price: "$180",
            image: "https://images.unsplash.com/photo-1548126032-079a0fb9a112?auto=format&fit=crop&q=80&w=600",
        },
    ];

    return (
        <div className="min-h-screen bg-zinc-950 text-white selection:bg-white selection:text-black">
            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-6 backdrop-blur-md bg-zinc-950/30 border-b border-white/10">
                <div className="text-2xl font-bold tracking-tighter uppercase">
                    Deftones.
                </div>
                <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-medium">
                    <a
                        href="#"
                        className="hover:text-zinc-400 transition-colors"
                    >
                        Collections
                    </a>
                    <a
                        href="#products"
                        className="hover:text-zinc-400 transition-colors"
                    >
                        Products
                    </a>
                    <a
                        href="#about"
                        className="hover:text-zinc-400 transition-colors"
                    >
                        About
                    </a>
                </div>
                <div className="flex gap-5 items-center">
                    <Search size={20} />
                    <ShoppingBag size={20} />
                    <Menu size={20} className="md:hidden" />
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative z-10 text-center"
                >
                    <span className="block mb-4 text-xs uppercase tracking-[0.3em] text-zinc-400">
                        Spring / Summer 2026
                    </span>
                    <h1 className="text-7xl md:text-9xl font-bold tracking-tighter mb-8 italic">
                        MODERN <br /> ESSENCE
                    </h1>
                    <button className="px-8 py-4 bg-white text-black text-sm uppercase tracking-widest font-bold hover:bg-zinc-200 transition-all flex items-center gap-2 mx-auto">
                        Explore Collection <ArrowRight size={16} />
                    </button>
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-950 z-[1]" />
                <img
                    src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000"
                    alt="Hero"
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
            </section>

            {/* Featured Products */}
            <section id="products" className="px-8 py-24 max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-16">
                    <h2 className="text-4xl font-light tracking-tight">
                        Curated Pieces
                    </h2>
                    <p className="text-zinc-400 text-sm max-w-xs text-right">
                        Hand-selected garments designed for the contemporary
                        silhouette.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {products.map((product) => (
                        <motion.div
                            key={product.id}
                            whileHover={{ y: -10 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900 mb-4">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
                                />
                            </div>
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-lg font-medium">
                                        {product.name}
                                    </h3>
                                    <p className="text-zinc-500">
                                        {product.price}
                                    </p>
                                </div>
                                <button className="p-2 border border-white/20 rounded-full group-hover:bg-white group-hover:text-black transition-colors">
                                    <ShoppingBag size={14} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
            {/* Brand Philosophy */}
            <section className="px-8 py-32 bg-white text-zinc-950">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-5xl font-bold tracking-tighter mb-8 italic">
                            THE ARCHITECTURAL <br /> APPROACH.
                        </h2>
                        <p className="text-lg leading-relaxed text-zinc-700 mb-6">
                            We believe that clothing is an extension of the
                            space we inhabit. Our designs prioritize structural
                            integrity, utilizing sustainable textiles that age
                            with grace.
                        </p>
                        <p className="text-lg leading-relaxed text-zinc-700">
                            Every seam is a calculated line; every fabric choice
                            is a response to the environment. Origin is not just
                            a label—it is a study in form and function.
                        </p>
                    </motion.div>
                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1550630993-c9710328733c?auto=format&fit=crop&q=80&w=800"
                            className="w-full grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl"
                            alt="Design Studio"
                        />
                        <div className="absolute -bottom-10 -left-10 bg-zinc-950 text-white p-8 hidden lg:block">
                            <p className="text-3xl font-serif italic">
                                "Detail is the soul of excellence."
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Lookbook Grid */}
            <section className="px-8 py-24 bg-zinc-950">
                <div className="grid grid-cols-12 gap-4 h-[120vh]">
                    <div className="col-span-8 h-full overflow-hidden relative">
                        <img
                            src="https://images.unsplash.com/photo-1496217590455-aa63a8350eea?auto=format&fit=crop&q=80&w=1200"
                            className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                            alt="Editorial 1"
                        />
                        <div className="absolute bottom-8 left-8">
                            <p className="text-xs uppercase tracking-widest">
                                Look 01 / Urban Utility
                            </p>
                        </div>
                    </div>
                    <div className="col-span-4 flex flex-col gap-4">
                        <div className="h-1/2 overflow-hidden relative">
                            <img
                                src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&q=80&w=800"
                                className="w-full h-full object-cover grayscale"
                                alt="Editorial 2"
                            />
                        </div>
                        <div className="h-1/2 overflow-hidden relative bg-zinc-900 p-8 flex items-center justify-center border border-white/5">
                            <p className="text-center text-sm tracking-widest text-zinc-500 italic">
                                New drops every Friday. <br /> Limited
                                quantities only.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="py-32 border-t border-white/10 text-center">
                <h3 className="text-2xl uppercase tracking-[0.5em] mb-12">
                    The Weekly Dispatch
                </h3>
                <div className="max-w-md mx-auto relative group px-8">
                    <input
                        type="email"
                        placeholder="rakeshpanchariya51@gmail.com"
                        className="w-full bg-transparent border-b border-white/30 py-4 focus:outline-none focus:border-white transition-colors text-center uppercase tracking-widest text-sm"
                    />
                    <button className="absolute right-8 bottom-4 text-zinc-500 group-hover:text-white transition-colors">
                        JOIN
                    </button>
                </div>
            </section>

            {/* Enhanced Footer */}
            <footer
                id="about"
                className="px-8 py-20 grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-white/10 text-xs tracking-widest text-zinc-500 uppercase"
            >
                <div className="col-span-1">
                    <p className="text-white mb-6">Deftones</p>
                    <p>
                        A global collective of designers focused on modern
                        silhouettes.
                    </p>
                </div>
                <div>
                    <p className="text-white mb-6">Connect</p>
                    <ul className="flex flex-col gap-4">
                        <li>
                            <a
                                href="#"
                                className="hover:text-white transition-colors"
                            >
                                Instagram
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="hover:text-white transition-colors"
                            >
                                Pinterest
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="hover:text-white transition-colors"
                            >
                                Vogue Runway
                            </a>
                        </li>
                    </ul>
                </div>
                <div>
                    <p className="text-white mb-6">Support</p>
                    <ul className="flex flex-col gap-4">
                        <li>
                            <a
                                href="#"
                                className="hover:text-white transition-colors"
                            >
                                Shipping
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="hover:text-white transition-colors"
                            >
                                Returns
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="hover:text-white transition-colors"
                            >
                                Privacy
                            </a>
                        </li>
                    </ul>
                </div>
                <div className="text-right">
                    <p>© 2026 SOLAPUR / MUMBAI / NYC</p>
                </div>
            </footer>

            {/* Footer */}
            <footer className="border-t border-white/10 px-8 py-12 text-center">
                <p className="text-xs text-zinc-500 uppercase tracking-widest">
                    © 2026 Deftones. All Rights Reserved.
                </p>
            </footer>
        </div>
    );
};

export default App;
