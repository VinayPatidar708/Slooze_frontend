"use client";

import { useState } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { GET_PRODUCTS, ADD_PRODUCT, UPDATE_PRODUCT } from "@/lib/graphql";
import { useAuth } from "@/context/AuthContext";
import { ProductTable, type Product } from "@/components/products/ProductTable";
import { ProductForm } from "@/components/products/ProductForm";
import { Button } from "@/components/ui/Button";
import { PageSpinner } from "@/components/ui/Spinner";
import { showToast } from "@/components/ui/Toast";
import { Plus, Search } from "lucide-react";

export default function ProductsPage() {
  const { isManager } = useAuth();
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Product | null>(null);

  const { data, loading, refetch } = useQuery(GET_PRODUCTS);

  const [addProduct, { loading: adding }] = useMutation(ADD_PRODUCT, {
    onCompleted: () => { refetch(); setFormOpen(false); showToast("Product added", "success"); },
    onError: (e) => showToast(e.message, "error"),
  });

  const [updateProduct, { loading: updating }] = useMutation(UPDATE_PRODUCT, {
    onCompleted: () => { refetch(); setFormOpen(false); setEditTarget(null); showToast("Product updated", "success"); },
    onError: (e) => showToast(e.message, "error"),
  });

  if (loading) return <PageSpinner />;

  const allProducts: Product[] = data?.products ?? [];

  const filtered = allProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  function openAdd() {
    setEditTarget(null);
    setFormOpen(true);
  }

  function openEdit(p: Product) {
    setEditTarget(p);
    setFormOpen(true);
  }

  function handleSave(input: Record<string, unknown>) {
    if (editTarget) {
      updateProduct({ variables: { id: editTarget.id, input } });
    } else {
      addProduct({ variables: { input } });
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {filtered.length} commodity{filtered.length !== 1 ? "s" : ""} listed
          </p>
        </div>
        {isManager && (
          <Button onClick={openAdd} className="shrink-0">
            <Plus size={16} />
            Add Product
          </Button>
        )}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-3 py-2 rounded-lg border text-sm outline-none bg-white dark:bg-[#1a1d2e] dark:border-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100 placeholder:text-gray-400"
        />
      </div>

      {/* Table */}
      <ProductTable products={filtered} canEdit={isManager} onEdit={openEdit} />

      {/* Add / Edit modal */}
      <ProductForm
        open={formOpen}
        onClose={() => { setFormOpen(false); setEditTarget(null); }}
        onSave={handleSave}
        saving={adding || updating}
        initial={editTarget}
      />
    </div>
  );
}
