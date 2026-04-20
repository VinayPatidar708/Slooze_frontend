"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Modal } from "../ui/Modal";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Button } from "../ui/Button";
import type { Product } from "./ProductTable";

const schema = z.object({
  name:        z.string().min(1, "Name is required"),
  category:    z.string().min(1, "Category is required"),
  price:       z.coerce.number().positive("Must be positive"),
  quantity:    z.coerce.number().int().min(0),
  unit:        z.string().min(1, "Unit is required"),
  status:      z.enum(["IN_STOCK", "LOW_STOCK", "OUT_OF_STOCK"]),
  description: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (data: FormData) => void;
  saving: boolean;
  initial?: Product | null;
};

const categoryOptions = [
  { value: "Energy",      label: "Energy" },
  { value: "Metals",      label: "Metals" },
  { value: "Agriculture", label: "Agriculture" },
  { value: "Soft",        label: "Soft Commodities" },
  { value: "Other",       label: "Other" },
];

const statusOptions = [
  { value: "IN_STOCK",     label: "In Stock" },
  { value: "LOW_STOCK",    label: "Low Stock" },
  { value: "OUT_OF_STOCK", label: "Out of Stock" },
];

export function ProductForm({ open, onClose, onSave, saving, initial }: Props) {
  const isEdit = !!initial;

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { status: "IN_STOCK", category: "Energy" },
  });

  useEffect(() => {
    if (initial) {
      reset({
        name:        initial.name,
        category:    initial.category,
        price:       initial.price,
        quantity:    initial.quantity,
        unit:        initial.unit,
        status:      initial.status as FormData["status"],
        description: initial.description || "",
      });
    } else {
      reset({ status: "IN_STOCK", category: "Energy" });
    }
  }, [initial, reset]);

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit Product" : "Add Product"} size="lg">
      <form onSubmit={handleSubmit(onSave)} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Name"  error={errors.name?.message}     {...register("name")} />
          <Input label="Unit"  error={errors.unit?.message}     {...register("unit")} />
          <Input label="Price" error={errors.price?.message}    {...register("price")} type="number" step="0.01" />
          <Input label="Quantity" error={errors.quantity?.message} {...register("quantity")} type="number" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Category"
            options={categoryOptions}
            value={watch("category")}
            onChange={(v) => setValue("category", v)}
            error={errors.category?.message}
          />
          <Select
            label="Status"
            options={statusOptions}
            value={watch("status")}
            onChange={(v) => setValue("status", v as FormData["status"])}
            error={errors.status?.message}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
          <textarea
            {...register("description")}
            rows={3}
            className="w-full px-3 py-2 rounded-lg border text-sm outline-none resize-none bg-white dark:bg-[#0f1117] dark:border-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
        <div className="flex gap-3 justify-end pt-2">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" loading={saving}>{isEdit ? "Save Changes" : "Add Product"}</Button>
        </div>
      </form>
    </Modal>
  );
}
