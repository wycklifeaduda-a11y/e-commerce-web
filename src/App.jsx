import { useState, useEffect, useMemo } from "react";
import { CheckCircle2 } from "lucide-react";
import { STORAGE_KEY, INITIAL_PRODUCTS } from "./initialProducts";
import Navbar from "./components/Navbar";
import EditProductModal from "./components/EditProductModal";
import HomePage from "./HomePage";
import ShopPage from "./ShopPage";
import AdminPortal from "./AdminPortal";

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [editingProduct, setEditingProduct] = useState(null);
  const [toast, setToast] = useState(null);

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  const origins = useMemo(() => {
    const unique = Array.from(
      new Set(products.map((p) => p.origin.trim()).filter(Boolean))
    );
    return unique.sort((a, b) => a.localeCompare(b));
  }, [products]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3500);
  };

  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Added "${newProduct.name}" to the catalog.`);
  };

  const handleSaveEdit = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
    setEditingProduct(null);
    showToast(`Updated "${updatedProduct.name}".`);
  };

  const handleDeleteProduct = (id, name) => {
    if (!window.confirm(`Delete "${name}" from the catalog?`)) return;
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast(`Removed "${name}".`);
  };

  const handleResetCatalog = () => {
    if (!window.confirm("Reset the catalog back to the 8 default coffees?")) return;
    setProducts(INITIAL_PRODUCTS);
    showToast("Catalog reset to default coffees.");
  };

  const navigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#7D6249] text-[#1E140C] font-sans">
      <Navbar activePage={activePage} onNavigate={navigate} />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-[#522214] text-white px-4 py-3 rounded-lg shadow-xl border border-[#8F7B6A]">
          <CheckCircle2 className="w-5 h-5 text-[#E4DDD5]" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      <main className="flex-1 flex flex-col">
        {activePage === "home" && <HomePage onNavigate={navigate} />}
        {activePage === "shop" && (
          <ShopPage
            products={products}
            origins={origins}
            onNavigate={navigate}
            onEdit={setEditingProduct}
            onDelete={handleDeleteProduct}
          />
        )}
        {activePage === "admin" && (
          <AdminPortal
            products={products}
            origins={origins}
            onAdd={handleAddProduct}
            onEdit={setEditingProduct}
            onDelete={handleDeleteProduct}
            onReset={handleResetCatalog}
          />
        )}
      </main>

      <EditProductModal
        key={editingProduct?.id}
        product={editingProduct}
        origins={origins}
        onSave={handleSaveEdit}
        onClose={() => setEditingProduct(null)}
      />
    </div>
  );
}


