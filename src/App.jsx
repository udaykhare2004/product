import { useState } from "react";
import "./App.css";

import { initialProducts } from "./data";
import { useDebounce } from "./hooks/useDebounce";

import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import Pagination from "./components/Pagination";

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [view, setView] = useState("list");
  const [search, setSearch] = useState("");
  const [editProduct, setEditProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 5;

  const debouncedSearch = useDebounce(search, 500);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  
  const handleSaveProduct = product => {
    if (product.id) {
      setProducts(prev =>
        prev.map(p => (p.id === product.id ? product : p))
      );
    } else {
      setProducts(prev => [...prev, { ...product, id: Date.now() }]);
    }
    setEditProduct(null);
  };

  return (
    <div className="container">
      <h1>Product Manager</h1>

  
      <div className="toolbar">
        <input
          type="text"
          placeholder="Search product by name..."
          value={search}
          onChange={e => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <button onClick={() => setView(view === "list" ? "card" : "list")}>
          Switch to {view === "list" ? "Card" : "List"} View
        </button>
      </div>

      <ProductForm
        onSave={handleSaveProduct}
        editProduct={editProduct}
      />


      <ProductList
        products={paginatedProducts}
        view={view}
        onEdit={setEditProduct}
      />

      <Pagination
        total={filteredProducts.length}
        perPage={ITEMS_PER_PAGE}
        current={currentPage}
        onChange={setCurrentPage}
      />
    </div>
  );
}

export default App;
