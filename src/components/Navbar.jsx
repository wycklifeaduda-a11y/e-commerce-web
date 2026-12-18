import { useState } from "react";
import { Coffee, Menu, X } from "lucide-react";

const NAV_ITEMS = [
    { id: "home", label: "Home" },
    { id: "shop", label: "Shop" },
    { id: "admin", label: "Admin Portal" },
];

export default function Navbar({ activePage, onNavigate }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleNav = (page) => {
        onNavigate(page);
        setMobileMenuOpen(false);
    };

    return (
        <header className="sticky top-0 z-40 bg-[#8F7B6A] border-b border-[#6E5C4E] shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                {/* Desktop Navigation */}
                <nav className="hidden md:flex w-full items-center justify-between">
                    {NAV_ITEMS.map((item) => {
                        const isActive = activePage === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => handleNav(item.id)}
                                className={`text-lg tracking-wide transition-colors pb-1 border-b-2 ${isActive
                                        ? "text-white font-semibold border-white"
                                        : "text-white/90 hover:text-white border-transparent"
                                    }`}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </nav>

                {/* Mobile Header */}
                <div className="flex md:hidden w-full items-center justify-between">
                    <button
                        onClick={() => handleNav("home")}
                        className="flex items-center gap-2 text-white font-semibold text-lg"
                    >
                        <Coffee className="w-5 h-5" />
                        <span>Coffee R Us</span>
                    </button>
                    <button
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        aria-label="Toggle navigation menu"
                        className="p-2 rounded-md text-white hover:bg-[#7D6249] transition-colors"
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {mobileMenuOpen && (
                <nav className="md:hidden bg-[#8F7B6A] border-t border-[#6E5C4E] px-4 py-3 space-y-2 shadow-lg">
                    {NAV_ITEMS.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => handleNav(item.id)}
                            className={`block w-full text-left px-3 py-2 rounded-md text-base transition-colors ${activePage === item.id
                                    ? "bg-[#6E5C4E] text-white font-semibold"
                                    : "text-white/90 hover:bg-[#7D6249] hover:text-white"
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </nav>
            )}
        </header>
    );
}
