"use client";

import { cn, getStatusColor, statusLabel } from "@/lib/utils";
import { Edit2 } from "lucide-react";

export type Product = {
  id: string;
  name: string;
  category: string;
  quantity: number;
  price: number;
  unit: string;
  status: string;
  description?: string;
  updatedAt?: string;
};

type Props = {
  products: Product[];
  canEdit: boolean;
  onEdit: (p: Product) => void;
};

export function ProductTable({ products, canEdit, onEdit }: Props) {
  return (
    <div className="overflow-x-auto rounded-xl border dark:border-[#2a2d3e]">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 dark:bg-[#1a1d2e] text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wide">
            <th className="px-4 py-3 text-left">Name</th>
            <th className="px-4 py-3 text-left">Category</th>
            <th className="px-4 py-3 text-right">Price</th>
            <th className="px-4 py-3 text-right">Quantity</th>
            <th className="px-4 py-3 text-center">Status</th>
            <th className="px-4 py-3 text-left">Updated</th>
            {canEdit && <th className="px-4 py-3 text-center">Actions</th>}
          </tr>
        </thead>
        <tbody className="divide-y dark:divide-[#2a2d3e]">
          {products.length === 0 && (
            <tr>
              <td colSpan={7} className="px-4 py-10 text-center text-gray-400">
                No products found
              </td>
            </tr>
          )}
          {products.map((p) => (
            <tr key={p.id} className="bg-white dark:bg-[#1a1d2e] hover:bg-gray-50 dark:hover:bg-[#1e2235] transition-colors">
              <td className="px-4 py-3 font-medium">{p.name}</td>
              <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{p.category}</td>
              <td className="px-4 py-3 text-right font-mono">${p.price.toFixed(2)}</td>
              <td className="px-4 py-3 text-right">{p.quantity} {p.unit}</td>
              <td className="px-4 py-3 text-center">
                <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getStatusColor(p.status))}>
                  {statusLabel(p.status)}
                </span>
              </td>
              <td className="px-4 py-3 text-gray-400 text-xs">{p.updatedAt}</td>
              {canEdit && (
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onEdit(p)}
                      title={`Edit ${p.name}`}
                      className="p-1.5 rounded-lg hover:bg-indigo-500/10 text-indigo-400 transition-colors"
                    >
                      <Edit2 size={14} />
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
