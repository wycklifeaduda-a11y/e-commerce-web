import { Coffee, Plus } from "lucide-react";

export default function HomePage({ onNavigate }) {
    return (
        <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24 sm:py-32">
            <div className="max-w-2xl mx-auto">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#6E5C4E] text-[#E4DDD5] mb-6 shadow-md">
                    <Coffee className="w-8 h-8" />
                </div>
                <h1 className="text-5xl sm:text-6xl font-bold text-[#1A120B] tracking-tight mb-4">
                    Coffee R Us
                </h1>
                <p className="text-xl sm:text-2xl text-[#E4DDD5] font-medium mb-4">
                    The go to store for your coffee needs
                </p>
                <p className="text-base sm:text-lg text-[#E4DDD5]/85 mb-10 leading-relaxed">
                    Explore curated single-origin roasts from around the world, or head to
                    the Administrator Portal to add new beans, update pricing, and manage
                    your store inventory in real time.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                    <button
                        onClick={() => onNavigate("shop")}
                        className="px-7 py-3 rounded-md bg-[#E4DDD5] text-[#2C1E14] font-semibold shadow hover:bg-white transition-colors"
                    >
                        Browse Shop
                    </button>
                    <button
                        onClick={() => onNavigate("admin")}
                        className="px-7 py-3 rounded-md bg-[#522214] text-white font-semibold shadow hover:bg-[#3d190e] transition-colors flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Admin Portal
                    </button>
                </div>
            </div>
        </section>
    );
}
