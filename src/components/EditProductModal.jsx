import { useState } from "react";
import { X } from "lucide-react";

export default function EditProductModal({ product, origins, onSave, onClose }) {
    const [form, setForm] = useState(() => product ? {
        name: product.name,
        description: product.description,
        origin: product.origin,
        price: String(product.price),
    } : {
        name: "",
        description: "",
        origin: "",
        price: "",
    });
    const [errors, setErrors] = useState({});

    if (!product) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = "Coffee name is required.";
        if (!form.description.trim()) newErrors.description = "Description is required.";
        if (!form.origin.trim()) newErrors.origin = "Origin is required.";
        const parsedPrice = Number(form.price);
        if (form.price === "" || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
            newErrors.price = "Enter a valid price greater than 0.";
        }

        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) return;

        onSave({
            ...product,
            name: form.name.trim(),
            description: form.description.trim(),
            origin: form.origin.trim(),
            price: Number(parsedPrice.toFixed(2)),
        });
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            role="dialog"
            aria-modal="true"
        >
            <div className="w-full max-w-md bg-[#6E5C4E] rounded-xl p-6 shadow-2xl border border-[#8F7B6A]">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-white">Edit Product</h2>
                    <button
                        onClick={onClose}
                        aria-label="Close modal"
                        className="text-[#E4DDD5] hover:text-white"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div>
                        <label className="block text-sm font-medium text-[#E4DDD5] mb-1">
                            Coffee Name
                        </label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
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
                            list="modal-origin-suggestions"
                            value={form.origin}
                            onChange={(e) => setForm({ ...form, origin: e.target.value })}
                            className="w-full px-3 py-2 rounded-md bg-white text-[#2C1E14] text-sm focus:outline-none focus:ring-2 focus:ring-[#E4DDD5]"
                        />
                        <datalist id="modal-origin-suggestions">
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
                            value={form.price}
                            onChange={(e) => setForm({ ...form, price: e.target.value })}
                            className="w-full px-3 py-2 rounded-md bg-white text-[#2C1E14] text-sm focus:outline-none focus:ring-2 focus:ring-[#E4DDD5]"
                        />
                        {errors.price && <p className="text-xs text-red-200 mt-1">{errors.price}</p>}
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-md bg-[#8F7B6A] text-white text-sm font-medium hover:bg-[#7D6249] transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-5 py-2 rounded-md bg-[#522214] text-white text-sm font-semibold hover:bg-[#3d190e] transition-colors"
                        >
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
