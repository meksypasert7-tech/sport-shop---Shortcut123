'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { addItem, setItems } from '@/redux/slices/categorySlice';
import { categoryService } from '@/services/category.api';
import type { Category, CreateCategoryInput, UpdateCategoryInput } from '@/types/category.type';
import { getCategoryImageUrl } from '@/utils/getProductImageUrl';
import { lo } from '@/lib/lao';

function CategoryModal({
  category,
  onSave,
  onClose,
  submitting,
}: {
  category: Category | null;
  onSave: (input: CreateCategoryInput | UpdateCategoryInput) => void;
  onClose: () => void;
  submitting: boolean;
}) {
  const [name, setName] = useState(category?.cate_name ?? '');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(
    category?.cate_image ? getCategoryImageUrl(category.cate_image) : null,
  );

  useEffect(() => {
    return () => {
      if (imagePreview?.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleImageChange = (file: File | null) => {
    if (imagePreview?.startsWith('blob:')) {
      URL.revokeObjectURL(imagePreview);
    }
    setImageFile(file);
    if (file) {
      setImagePreview(URL.createObjectURL(file));
      return;
    }
    setImagePreview(category?.cate_image ? getCategoryImageUrl(category.cate_image) : null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md bg-card p-6 max-h-[90vh] overflow-auto">
        <h2 className="mb-4 font-display text-2xl">
          {category ? lo.admin.editCategory : lo.admin.addCategory}
        </h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const payload = {
              cate_name: name.trim(),
              ...(imageFile ? { cate_image: imageFile } : {}),
            };
            if (category) {
              onSave({ cate_id: category.cate_id, ...payload });
            } else {
              onSave(payload);
            }
          }}
          className="space-y-3"
        >
          <label className="block">
            <span className="text-xs font-bold uppercase">{lo.common.name}</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full border border-border bg-background px-3 py-2"
              required
            />
          </label>
          <label className="block">
            <span className="text-xs font-bold uppercase">{lo.product.image}</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageChange(e.target.files?.[0] ?? null)}
              className="mt-1 w-full border border-border bg-background px-3 py-2 file:mr-3 file:border-0 file:bg-secondary file:px-3 file:py-1 file:text-xs file:font-bold file:uppercase"
            />
            {imagePreview && (
              <Image
                src={imagePreview}
                alt={lo.product.preview}
                width={64}
                height={64}
                unoptimized={imagePreview.startsWith('blob:')}
                className="mt-2 h-16 w-16 object-cover border border-border"
              />
            )}
          </label>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="border border-border px-4 py-2"
            >
              {lo.common.cancel}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="bg-primary px-4 py-2 text-sm font-bold uppercase text-primary-foreground disabled:opacity-50"
            >
              {submitting ? lo.common.saving : lo.common.save}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function CategoryAdminPage() {
  const dispatch = useAppDispatch();
  const categories = useAppSelector((s) => s.category.items);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Category | null>(null);
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    categoryService
      .getAll()
      .then((items) => {
        if (!cancelled) dispatch(setItems(items));
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : lo.toast.failedLoadCategories;
          setError(message);
          toast.error(message);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  const closeModal = () => {
    setOpen(false);
    setEditing(null);
  };

  const handleSave = async (input: CreateCategoryInput | UpdateCategoryInput) => {
    if (!input.cate_name) {
      toast.error(lo.admin.categoryNameRequired);
      return;
    }

    setSubmitting(true);
    try {
      if ('cate_id' in input) {
        const updated = await categoryService.update(input);
        dispatch(setItems(categories.map((c) => (c.cate_id === updated.cate_id ? updated : c))));
        toast.success(lo.admin.categoryUpdated);
      } else {
        const created = await categoryService.create(input);
        dispatch(addItem(created));
        toast.success(lo.admin.categoryCreated);
      }
      closeModal();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : lo.toast.failedSaveCategory;
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (category: Category) => {
    if (!confirm(lo.admin.deleteConfirm(category.cate_name))) return;

    setDeletingId(category.cate_id);
    try {
      await categoryService.delete(category.cate_id);
      dispatch(setItems(categories.filter((c) => c.cate_id !== category.cate_id)));
      toast.success(lo.admin.categoryDeleted);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : lo.toast.failedDeleteCategory;
      toast.error(message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6 p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl">{lo.admin.categories}</h1>
          <p className="text-muted-foreground">
            {loading ? lo.common.loading : lo.admin.total(categories.length)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
          className="flex items-center gap-2 bg-accent-brand px-4 py-2 text-sm font-bold uppercase text-accent-foreground"
        >
          <Plus className="h-4 w-4" /> {lo.common.add}
        </button>
      </div>

      {error && (
        <p className="text-sm text-destructive border border-destructive/30 bg-destructive/5 px-4 py-3">
          {error}
        </p>
      )}

      {loading ? (
        <div className="bg-card border border-border p-12 text-center text-muted-foreground">
          {lo.admin.loadingCategories}
        </div>
      ) : categories.length === 0 ? (
        <div className="bg-card border border-border p-12 text-center text-muted-foreground">
          {lo.admin.noCategories}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((c) => {
            const isDeleting = deletingId === c.cate_id;
            const imageUrl = getCategoryImageUrl(c.cate_image);

            return (
              <div key={c.cate_id} className="border border-border bg-card p-4">
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={c.cate_name}
                    width={48}
                    height={48}
                    className="mb-3 h-12 w-12 object-cover border border-border"
                  />
                ) : (
                  <div className="mb-3 flex h-12 w-12 items-center justify-center border border-border bg-secondary font-display text-xl text-muted-foreground">
                    {c.cate_name.charAt(0)}
                  </div>
                )}
                <div className="font-semibold">{c.cate_name}</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {lo.admin.id}: {c.cate_id}
                </div>
                <div className="mt-3 flex gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(c);
                      setOpen(true);
                    }}
                    disabled={isDeleting}
                    className="flex flex-1 items-center justify-center gap-1 border border-border py-1 text-xs hover:bg-secondary disabled:opacity-50"
                  >
                    <Pencil className="h-3 w-3" /> {lo.common.edit}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(c)}
                    disabled={isDeleting}
                    className="border border-border px-3 py-1 hover:bg-destructive hover:text-destructive-foreground disabled:opacity-50"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {open && (
        <CategoryModal
          key={editing?.cate_id ?? 'new'}
          category={editing}
          onSave={handleSave}
          onClose={closeModal}
          submitting={submitting}
        />
      )}
    </div>
  );
}
