import { useState, useMemo } from "react";
import { Search, Plus, Pencil, Trash2, X, Filter } from "lucide-react";

export default function ShopPage({
    products,
    origins,
    onNavigate,
    onEdit,
    onDelete,
}) {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedOrigins, setSelectedOrigins] = useState([]);
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    const toggleOrigin = (origin) => {
        setSelectedOrigins((prev) =>
            prev.includes(origin) ? prev.filter((o) => o !== origin) : [...prev, origin]
        );
    };

    const filteredProducts = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return products.filter((product) => {
            const matchesSearch =
                !q ||
                product.name.toLowerCase().includes(q) ||
                product.description.toLowerCase().includes(q) ||
                product.origin.toLowerCase().includes(q);
            const matchesOrigin =
                selectedOrigins.length === 0 ||
                selectedOrigins.includes(product.origin.trim());
            return matchesSearch && matchesOrigin;
        });
    }, [products, searchQuery, selectedOrigins]);

    return (
        <section className="flex-1 flex flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="w-full md:w-64 lg:w-72 bg-[#9A836E] border-b md:border-b-0 md:border-r border-[#6E5C4E] p-5 flex-shrink-0">
                <div className="flex items-center justify-between md:block mb-4 md:mb-6">
                    <div className="relative flex-1">
                        <Search className="w-4 h-4 text-[#6E5C4E] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search"
                            aria-label="Search coffees"
                            className="w-full pl-9 pr-8 py-2 rounded-full bg-[#E4DDD5] text-[#2C1E14] placeholder-[#6E5C4E] text-sm focus:outline-none focus:ring-2 focus:ring-[#522214]"
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery("")}
                                aria-label="Clear search"
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E5C4E] hover:text-[#2C1E14]"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    <button
                        onClick={() => setMobileFiltersOpen((prev) => !prev)}
                        className="md:hidden ml-3 px-3 py-2 rounded-full bg-[#6E5C4E] text-white text-sm flex items-center gap-1.5"
                    >
                        <Filter className="w-4 h-4" />
                        Filter
                    </button>
                </div>

                <div className={`${mobileFiltersOpen ? "block" : "hidden"} md:block space-y-3`}>
                    <div className="flex items-center justify-between">
                        <h2 className="text-xs font-bold uppercase tracking-wider text-[#2C1E14]">
                            Origin
                        </h2>
                        {selectedOrigins.length > 0 && (
                            <button
                                onClick={() => setSelectedOrigins([])}
                                className="text-xs underline text-[#522214] font-medium"
                            >
                                Clear
                            </button>
                        )}
                    </div>

                    <div className="space-y-2.5">
                        {origins.map((origin) => {
                            const checked = selectedOrigins.includes(origin);
                            return (
                                <label
                                    key={origin}
                                    className="flex items-center gap-2.5 text-sm text-[#2C1E14] cursor-pointer select-none"
                                >
                                    <input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={() => toggleOrigin(origin)}
                                        className="w-4 h-4 rounded accent-[#522214] cursor-pointer"
                                    />
                                    <span className={checked ? "font-semibold" : ""}>{origin}</span>
                                </label>
                            );
                        })}
                    </div>
                </div>
            </aside>

            {/* Product Grid */}
            <div className="flex-1 p-6 lg:p-8">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                        <h2 className="text-xl font-semibold text-white">
                            Our Coffee Selection{" "}
                            <span className="text-sm font-normal text-[#E4DDD5]">
                                ({filteredProducts.length} items)
                            </span>
                        </h2>
                        <button
                            onClick={() => onNavigate("admin")}
                            className="px-4 py-2 rounded-md bg-[#522214] text-white text-sm font-medium hover:bg-[#3d190e] transition-colors flex items-center gap-1.5"
                        >
                            <Plus className="w-4 h-4" />
                            Add Product
                        </button>
                    </div>

                    {filteredProducts.length === 0 ? (
                        <div className="bg-[#6E5C4E] rounded-lg p-10 text-center text-[#E4DDD5]">
                            <p className="text-lg font-medium mb-2">No coffees match your search.</p>
                            <button
                                onClick={() => {
                                    setSearchQuery("");
                                    setSelectedOrigins([]);
                                }}
                                className="px-4 py-2 rounded-md bg-[#E4DDD5] text-[#2C1E14] text-sm font-semibold hover:bg-white transition-colors"
                            >
                                Reset Filters
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {filteredProducts.map((product) => (
                                <article
                                    key={product.id}
                                    className="bg-[#E4DDD5] rounded-lg p-5 shadow-md flex flex-col justify-between text-center hover:shadow-lg transition-shadow"
                                >
                                    <div>
                                        <h3 className="text-lg font-bold text-[#2C1E14] mb-2">
                                            {product.name}
                                        </h3>
                                        <p className="text-sm text-[#4A3B30] mb-4 line-clamp-3 leading-relaxed">
                                            {product.description}
                                        </p>
                                    </div>

                                    <div className="mt-auto">
                                        <div className="text-xs uppercase tracking-wider font-semibold text-[#6E5C4E] mb-1">
                                            {product.origin}
                                        </div>
                                        <div className="text-xl font-bold text-[#522214] mb-4">
                                            ${Number(product.price).toFixed(2)}
                                        </div>

                                        <div className="flex items-center justify-center gap-2 pt-3 border-t border-[#CBBFB2]">
                                            <button
                                                onClick={() => onEdit(product)}
                                                className="flex-1 py-1.5 px-2.5 rounded bg-[#6E5C4E] text-white text-xs font-medium hover:bg-[#522214] transition-colors flex items-center justify-center gap-1"
                                            >
                                                <Pencil className="w-3.5 h-3.5" />
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => onDelete(product.id, product.name)}
                                                aria-label={`Delete ${product.name}`}
                                                className="py-1.5 px-2.5 rounded border border-[#522214]/40 text-[#522214] text-xs font-medium hover:bg-[#522214] hover:text-white transition-colors"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
