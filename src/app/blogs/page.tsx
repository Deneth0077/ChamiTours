"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Newspaper, Calendar, User, ArrowRight, Search, Tag, BookOpen, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Blog {
    _id: string;
    title: string;
    content: string;
    excerpt?: string;
    image: string;
    author: string;
    createdAt: string;
}

const CATEGORIES = ["All", "Wildlife", "Beaches", "Culture", "Food & Travel", "Adventure"];

export default function BlogsPage() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");
    const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await fetch("/api/blogs");
                const data = await res.json();
                setBlogs(Array.isArray(data) ? data : []);
            } catch {
                setBlogs([]);
            } finally {
                setLoading(false);
            }
        };
        fetchBlogs();
    }, []);

    const filtered = blogs.filter(b =>
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        (b.excerpt || b.content).toLowerCase().includes(search.toLowerCase())
    );

    const featured = filtered[0];
    const rest = filtered.slice(1);

    // === Full Blog Reader Modal ===
    if (selectedBlog) {
        return (
            <div className="min-h-screen bg-background text-foreground">
                {/* Hero image */}
                <div className="relative h-[50vh] min-h-[360px] overflow-hidden">
                    <Image src={selectedBlog.image} alt={selectedBlog.title} fill className="object-cover" priority />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-black/20" />
                    <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
                        <button
                            onClick={() => setSelectedBlog(null)}
                            className="inline-flex items-center space-x-2 text-white/60 hover:text-white transition-colors mb-6 group text-xs font-bold tracking-widest"
                        >
                            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                            <span>BACK TO BLOG</span>
                        </button>
                        <div className="flex items-center space-x-4 text-white/50 text-[10px] font-bold uppercase tracking-widest mb-4">
                            <div className="flex items-center space-x-1.5"><Calendar className="w-3 h-3" /><span>{new Date(selectedBlog.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span></div>
                            <div className="flex items-center space-x-1.5"><User className="w-3 h-3" /><span>{selectedBlog.author}</span></div>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-tight max-w-4xl">{selectedBlog.title}</h1>
                    </div>
                </div>

                {/* Blog content */}
                <div className="container mx-auto px-6 md:px-12 py-16 max-w-3xl">
                    {selectedBlog.excerpt && (
                        <p className="text-xl text-foreground/60 italic leading-relaxed border-l-4 border-primary pl-6 mb-10">
                            {selectedBlog.excerpt}
                        </p>
                    )}
                    <div className="prose prose-lg max-w-none text-foreground/70 leading-relaxed whitespace-pre-wrap">
                        {selectedBlog.content}
                    </div>

                    <div className="mt-16 pt-10 border-t border-[var(--border-color)] flex items-center justify-between flex-wrap gap-6">
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-full bg-primary/15 border-2 border-primary/25 flex items-center justify-center font-black text-primary text-lg">
                                {selectedBlog.author[0]}
                            </div>
                            <div>
                                <p className="font-black text-foreground">{selectedBlog.author}</p>
                                <p className="text-xs text-foreground/40 font-bold uppercase tracking-widest">ChamiTours Writer</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setSelectedBlog(null)}
                            className="inline-flex items-center space-x-3 bg-primary/10 text-primary border border-primary/30 hover:bg-primary hover:text-black font-black text-xs tracking-widest uppercase px-7 py-4 rounded-full transition-all hover:scale-105"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>More Stories</span>
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background text-foreground">

            {/* ── Hero ── */}
            <section className="relative h-[45vh] min-h-[320px] flex items-end overflow-hidden">
                <Image src="/images/destinations/ella-nine-arch.png" alt="ChamiTours Blog" fill priority className="object-cover scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
                <div className="relative z-10 container mx-auto px-6 md:px-12 pb-16">
                    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <span className="text-primary text-[10px] font-black tracking-[0.4em] uppercase block mb-4">✦ ChamiTours Travel Diaries</span>
                        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white leading-none mb-4">Our Blog</h1>
                        <p className="text-white/50 text-base max-w-xl leading-relaxed">Stories, guides, and tips from the heart of Sri Lanka.</p>
                    </motion.div>
                </div>
            </section>

            {/* ── Search & Filter Bar ── */}
            <section className="sticky top-20 z-30 bg-[var(--surface)]/90 backdrop-blur-xl border-b border-[var(--border-color)] py-4">
                <div className="container mx-auto px-6 md:px-12 flex flex-col sm:flex-row gap-4 items-center justify-between">
                    {/* Search */}
                    <div className="relative w-full max-w-xs">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                        <input
                            type="text"
                            placeholder="Search stories..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="w-full pl-11 pr-5 py-2.5 rounded-full bg-background border border-[var(--border-color)] text-sm focus:outline-none focus:border-primary/50 transition-colors"
                        />
                    </div>
                    {/* Category filters */}
                    <div className="flex items-center gap-2 flex-wrap justify-center">
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase transition-all ${activeCategory === cat
                                    ? "bg-primary text-black shadow-[0_4px_12px_rgba(0,200,224,0.3)]"
                                    : "bg-background border border-[var(--border-color)] text-foreground/50 hover:border-primary/40"
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-6 md:px-12 py-16 space-y-20">

                {/* ── Loading ── */}
                {loading && (
                    <div className="grid md:grid-cols-3 gap-8">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="animate-pulse bg-[var(--surface)] rounded-[2rem] overflow-hidden border border-[var(--border-color)]">
                                <div className="h-56 bg-foreground/5" />
                                <div className="p-8 space-y-3">
                                    <div className="h-3 bg-foreground/5 rounded-full w-1/3" />
                                    <div className="h-5 bg-foreground/5 rounded-full w-2/3" />
                                    <div className="h-3 bg-foreground/5 rounded-full w-full" />
                                    <div className="h-3 bg-foreground/5 rounded-full w-5/6" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* ── Empty State ── */}
                {!loading && filtered.length === 0 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-28">
                        <div className="w-20 h-20 rounded-full bg-[var(--surface)] border border-[var(--border-color)] flex items-center justify-center mx-auto mb-6">
                            <BookOpen className="w-8 h-8 text-foreground/20" />
                        </div>
                        <h2 className="text-2xl font-black text-foreground/30 tracking-tighter uppercase mb-2">No Stories Yet</h2>
                        <p className="text-foreground/25 text-sm">Our writers are crafting something amazing. Check back soon.</p>
                    </motion.div>
                )}

                {!loading && filtered.length > 0 && (
                    <>
                        {/* ── Featured Article ── */}
                        {featured && (
                            <motion.div
                                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                                onClick={() => setSelectedBlog(featured)}
                                className="grid lg:grid-cols-2 gap-0 bg-[var(--surface)] border border-[var(--border-color)] rounded-[2.5rem] overflow-hidden group cursor-pointer hover:shadow-[var(--shadow-xl)] transition-all duration-500"
                            >
                                <div className="relative h-72 lg:h-auto min-h-[300px] overflow-hidden">
                                    <Image src={featured.image} alt={featured.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
                                    <div className="absolute top-6 left-6">
                                        <span className="bg-primary text-black text-[9px] font-black tracking-widest uppercase px-3 py-1.5 rounded-full shadow-lg">
                                            ✦ Featured
                                        </span>
                                    </div>
                                </div>
                                <div className="p-10 lg:p-14 flex flex-col justify-center">
                                    <div className="flex items-center space-x-4 text-[10px] font-bold text-foreground/30 uppercase tracking-widest mb-5">
                                        <div className="flex items-center space-x-1.5"><Calendar className="w-3 h-3" /><span>{new Date(featured.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span></div>
                                        <div className="flex items-center space-x-1.5"><User className="w-3 h-3" /><span>{featured.author}</span></div>
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-foreground leading-tight mb-5 group-hover:text-primary transition-colors">
                                        {featured.title}
                                    </h2>
                                    <p className="text-foreground/50 leading-relaxed mb-8 line-clamp-3">
                                        {featured.excerpt || featured.content.substring(0, 200) + "..."}
                                    </p>
                                    <div className="flex items-center space-x-3 text-primary font-black text-xs tracking-widest uppercase">
                                        <span>Read Full Story</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* ── Blog Grid ── */}
                        {rest.length > 0 && (
                            <div>
                                <h2 className="text-foreground/30 text-[10px] font-black tracking-[0.4em] uppercase mb-10">More Stories</h2>
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                    <AnimatePresence>
                                        {rest.map((blog, idx) => (
                                            <motion.article
                                                key={blog._id}
                                                initial={{ opacity: 0, y: 30 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, scale: 0.95 }}
                                                transition={{ delay: idx * 0.07 }}
                                                onClick={() => setSelectedBlog(blog)}
                                                className="bg-[var(--surface)] border border-[var(--border-color)] rounded-[2rem] overflow-hidden group cursor-pointer hover:shadow-[var(--shadow-xl)] hover:-translate-y-1 transition-all duration-400"
                                            >
                                                <div className="relative h-52 overflow-hidden">
                                                    <Image src={blog.image} alt={blog.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center">
                                                            <ArrowRight className="w-4 h-4 text-white" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="p-7">
                                                    <div className="flex items-center space-x-3 text-[9px] font-bold text-foreground/30 uppercase tracking-widest mb-4">
                                                        <div className="flex items-center space-x-1"><Calendar className="w-3 h-3" /><span>{new Date(blog.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span></div>
                                                        <span>·</span>
                                                        <div className="flex items-center space-x-1"><User className="w-3 h-3" /><span>{blog.author}</span></div>
                                                    </div>
                                                    <h3 className="font-black text-lg tracking-tighter text-foreground leading-snug mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                                        {blog.title}
                                                    </h3>
                                                    <p className="text-foreground/45 text-sm leading-relaxed line-clamp-2 mb-5">
                                                        {blog.excerpt || blog.content.substring(0, 120) + "..."}
                                                    </p>
                                                    <div className="flex items-center space-x-2 text-[10px] font-black tracking-widest uppercase text-foreground/30 group-hover:text-primary transition-colors">
                                                        <span>Read Story</span>
                                                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                                                    </div>
                                                </div>
                                            </motion.article>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* ── CTA Section ── */}
            {!loading && (
                <section className="py-16 bg-[var(--surface)] border-t border-[var(--border-color)]">
                    <div className="container mx-auto px-6 md:px-12 text-center">
                        <span className="badge mb-5">✦ Ready to Explore?</span>
                        <h2 className="text-3xl font-black text-foreground tracking-tight mb-3">Turn Stories into Experiences</h2>
                        <p className="text-foreground/45 mb-8">Book a tour and live the stories yourself in Southern Sri Lanka.</p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/tours" className="inline-flex items-center space-x-2 bg-secondary text-black font-black text-xs tracking-widest uppercase px-8 py-4 rounded-full shadow-[0_4px_20px_rgba(255,143,0,0.3)] hover:scale-105 transition-all">
                                <span>Explore Our Tours</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link href="/contact" className="inline-flex items-center space-x-2 bg-foreground text-background font-black text-xs tracking-widest uppercase px-8 py-4 rounded-full hover:scale-105 transition-all">
                                <span>Contact Us</span>
                            </Link>
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}
