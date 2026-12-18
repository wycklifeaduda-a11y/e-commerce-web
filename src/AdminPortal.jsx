import { useState } from "react";
import { Pencil, Trash2, RotateCcw } from "lucide-react";

export default function AdminPortal({
    products,
    origins,
    onAdd,
    onEdit,
    onDelete,
    onReset,
}) {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        origin: "",
        price: "",
    });
    const [errors, setErrors] = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = "Coffee name is required.";
        if (!formData.description.trim())
            newErrors.description = "Description is required.";
        if (!formData.origin.trim()) newErrors.origin = "Origin is required.";
        const parsedPrice = Number(formData.price);
        if (formData.price === "" || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
            newErrors.price = "Enter a valid price greater than 0.";
        }

        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) return;

        onAdd({
            id: Date.now().toString(),
            name: formData.name.trim(),
            description: formData.description.trim(),
            origin: formData.origin.trim(),
            price: Number(parsedPrice.toFixed(2)),
        });

        setFormData({ name: "", description: "", origin: "", price: "" });
        setErrors({});
    };

    return (
        <section className="flex-1 px-4 sm:px-6 lg:px-8 py-10">
            <div className="max-w-4xl mx-auto space-y-10">
                {/* Add Product Form */}
                <div className="max-w-md mx-auto bg-[#6E5C4E] rounded-xl p-6 sm:p-8 shadow-xl border border-[#8F7B6A]/40">
                    <h2 className="text-2xl font-bold text-white text-center mb-1">
                        Add New Product
                    </h2>
                    <p className="text-sm text-[#E4DDD5]/80 text-center mb-6">
                        Fill in the details below to add a coffee to the store.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                        <div>
                            <label className="block text-sm font-medium text-[#E4DDD5] mb-1">
                                Coffee Name
                            </label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="e.g., Ethiopian Yirgacheffe"
                                className="w-full px-3 py-2 rounded-md bg-white text-[#2C1E14] text-sm focus:outline-none focus:ring-2 focus:ring-[#E4DDD5]"
                            />
                            {errors.name && <p className="text-xs text-red-200 mt-1">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#E4DDD5] mb-1">
                                Description
                            </label>
                            <textarea
                                rows={3}
                                value={formData.description}
                                onChange={(e) =>
                                    setFormData({ ...formData, description: e.target.value })
                                }
                                placeholder="Tasting notes, roast profile, and aroma..."
                                className="w-full px-3 py-2 rounded-md bg-white text-[#2C1E14] text-sm focus:outline-none focus:ring-2 focus:ring-[#E4DDD5]"
                            />
                            {errors.description && (
                                <p className="text-xs text-red-200 mt-1">{errors.description}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#E4DDD5] mb-1">
                                Origin
                            </label>
                            <input
                                type="text"
                                list="admin-origin-suggestions"
                                value={formData.origin}
                                onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                                placeholder="e.g., Kenya"
                                className="w-full px-3 py-2 rounded-md bg-white text-[#2C1E14] text-sm focus:outline-none focus:ring-2 focus:ring-[#E4DDD5]"
                            />
                            <datalist id="admin-origin-suggestions">
                                {origins.map((orig) => (
                                    <option key={orig} value={orig} />
                                ))}
                            </datalist>
                            {errors.origin && <p className="text-xs text-red-200 mt-1">{errors.origin}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#E4DDD5] mb-1">
                                Price ($)
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                placeholder="18.50"
                                className="w-full px-3 py-2 rounded-md bg-white text-[#2C1E14] text-sm focus:outline-none focus:ring-2 focus:ring-[#E4DDD5]"
                            />
                            {errors.price && <p className="text-xs text-red-200 mt-1">{errors.price}</p>}
                        </div>

                        <button
                            type="submit"
                            className="w-full mt-2 py-2.5 px-4 rounded-md bg-[#522214] text-white font-semibold text-sm hover:bg-[#3d190e] transition-colors shadow"
                        >
                            Submit
                        </button>
                    </form>
                </div>

                {/* Inventory Table */}
                <div className="bg-[#6E5C4E] rounded-xl p-6 shadow-xl border border-[#8F7B6A]/40">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                        <div>
                            <h3 className="text-xl font-bold text-white">Manage Inventory</h3>
                            <p className="text-xs text-[#E4DDD5]/80">
                                {products.length} products currently in catalog
                            </p>
                        </div>
                        <button
                            onClick={onReset}
                            className="px-3 py-1.5 rounded-md bg-[#8F7B6A] text-white text-xs font-medium hover:bg-[#7D6249] transition-colors flex items-center gap-1.5"
                        >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Reset Defaults
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-[#8F7B6A] text-xs uppercase tracking-wider text-[#E4DDD5]">
                                    <th className="py-3 pr-4">Coffee Name</th>
                                    <th className="py-3 px-4">Origin</th>
                                    <th className="py-3 px-4">Price</th>
                                    <th className="py-3 pl-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#8F7B6A]/40 text-sm">
                                {products.map((product) => (
                                    <tr key={product.id} className="hover:bg-[#7D6249]/50 transition-colors">
                                        <td className="py-3 pr-4 font-semibold text-white">{product.name}</td>
                                        <td className="py-3 px-4 text-[#E4DDD5]">{product.origin}</td>
                                        <td className="py-3 px-4 text-[#E4DDD5] font-medium">
                                            ${Number(product.price).toFixed(2)}
                                        </td>
                                        <td className="py-3 pl-4 text-right whitespace-nowrap space-x-2">
                                            <button
                                                onClick={() => onEdit(product)}
                                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#E4DDD5] text-[#2C1E14] text-xs font-semibold hover:bg-white transition-colors"
                                            >
                                                <Pencil className="w-3 h-3" />
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => onDelete(product.id, product.name)}
                                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#522214] text-white text-xs font-semibold hover:bg-[#3d190e] transition-colors"
                                            >
                                                <Trash2 className="w-3 h-3" />
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>
    );
}
