import React, { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, Search, Tag } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal, ConfirmModal } from '../../components/ui/Modal';
import { Input, Select } from '../../components/ui/Input';
import { Table, Pagination } from '../../components/ui/Table';
import { useData } from '../../context/DataContext';
import { useApp } from '../../context/AppContext';
import type { Category } from '../../types';

const ITEMS_PER_PAGE = 8;

const emptyCategory: Omit<Category, 'id' | 'createdAt' | 'productCount'> = {
  name: '', slug: '', icon: '📦', status: 'active', parentId: undefined
};

export const CategoriesPage: React.FC = () => {
  const { categories, setCategories } = useData();
  const { addToast } = useApp();
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editCategory, setEditCategory] = useState<Category | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState<typeof emptyCategory>(emptyCategory);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const filtered = useMemo(() =>
    categories.filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.slug.includes(search.toLowerCase())),
    [categories, search]
  );

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const getParentName = (parentId?: string) => categories.find(c => c.id === parentId)?.name;

  const generateSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.slug.trim()) errs.slug = 'Slug is required';
    return errs;
  };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    if (editCategory) {
      setCategories(prev => prev.map(c => c.id === editCategory.id ? { ...c, ...form } : c));
      addToast('success', 'Category updated');
      setEditCategory(null);
    } else {
      const newCat: Category = { ...form, id: Date.now().toString(), productCount: 0, createdAt: new Date().toISOString().slice(0, 10) };
      setCategories(prev => [newCat, ...prev]);
      addToast('success', 'Category created');
      setIsFormOpen(false);
    }
    setForm(emptyCategory);
    setErrors({});
  };

  const handleDelete = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    addToast('success', 'Category deleted');
    setDeleteId(null);
  };

  const toggleStatus = (cat: Category) => {
    setCategories(prev => prev.map(c => c.id === cat.id ? { ...c, status: c.status === 'active' ? 'inactive' : 'active' } : c));
    addToast('success', 'Status updated');
  };

  const openEdit = (cat: Category) => {
    setEditCategory(cat);
    const { id: _id, createdAt: _d, productCount: _pc, ...rest } = cat;
    setForm(rest);
    setErrors({});
  };

  const openAdd = () => {
    setEditCategory(null);
    setForm(emptyCategory);
    setErrors({});
    setIsFormOpen(true);
  };

  const columns = [
    {
      key: 'name', header: 'Category',
      render: (c: Category) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-xl">
            {c.icon}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{c.name}</p>
            <p className="text-xs text-gray-400 font-mono">{c.slug}</p>
          </div>
        </div>
      )
    },
    {
      key: 'parent', header: 'Parent',
      render: (c: Category) => (
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {getParentName(c.parentId) || <span className="text-gray-300 dark:text-gray-600">—</span>}
        </span>
      )
    },
    { key: 'productCount', header: 'Products', render: (c: Category) => <span className="text-sm font-semibold text-gray-900 dark:text-white">{c.productCount}</span> },
    {
      key: 'status', header: 'Status',
      render: (c: Category) => (
        <button onClick={() => toggleStatus(c)}>
          <Badge variant={c.status === 'active' ? 'success' : 'danger'} size="sm" className="capitalize cursor-pointer hover:opacity-80">
            {c.status}
          </Badge>
        </button>
      )
    },
    { key: 'createdAt', header: 'Created', render: (c: Category) => <span className="text-xs text-gray-400">{c.createdAt}</span> },
    {
      key: 'actions', header: 'Actions',
      render: (c: Category) => (
        <div className="flex items-center gap-1.5">
          <button onClick={() => openEdit(c)} className="p-1.5 rounded-lg text-gray-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"><Pencil className="w-4 h-4" /></button>
          <button onClick={() => setDeleteId(c.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><Trash2 className="w-4 h-4" /></button>
        </div>
      )
    },
  ];

  const CategoryForm = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Input label="Name *" value={form.name} onChange={e => { setForm(p => ({ ...p, name: e.target.value, slug: generateSlug(e.target.value) })); if (errors.name) setErrors(p => ({ ...p, name: '' })); }} error={errors.name} placeholder="e.g. Electronics" />
        <Input label="Icon / Emoji" value={form.icon} onChange={e => setForm(p => ({ ...p, icon: e.target.value }))} placeholder="💻" hint="Use an emoji" />
      </div>
      <Input label="Slug *" value={form.slug} onChange={e => setForm(p => ({ ...p, slug: e.target.value }))} error={errors.slug} placeholder="electronics" hint="URL-friendly identifier" />
      <Select
        label="Parent Category"
        value={form.parentId || ''}
        onChange={e => setForm(p => ({ ...p, parentId: e.target.value || undefined }))}
        options={[
          { value: '', label: 'None (Top Level)' },
          ...categories.filter(c => !c.parentId && c.id !== editCategory?.id).map(c => ({ value: c.id, label: `${c.icon} ${c.name}` }))
        ]}
      />
      <Select
        label="Status"
        value={form.status}
        onChange={e => setForm(p => ({ ...p, status: e.target.value as 'active' | 'inactive' }))}
        options={[{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }]}
      />
    </div>
  );

  return (
    <AdminLayout title="Categories" breadcrumbs={[{ label: 'Home' }, { label: 'Categories' }]}>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total', value: categories.length },
          { label: 'Active', value: categories.filter(c => c.status === 'active').length },
          { label: 'Inactive', value: categories.filter(c => c.status === 'inactive').length },
          { label: 'Sub-categories', value: categories.filter(c => c.parentId).length },
        ].map(s => (
          <Card key={s.label} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center flex-shrink-0">
              <Tag className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{s.value}</p>
              <p className="text-xs text-gray-400">{s.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card padding="none">
        <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={search} onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} placeholder="Search categories..." className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
          </div>
          <Button size="sm" icon={<Plus className="w-4 h-4" />} onClick={openAdd}>Add Category</Button>
        </div>
        <Table columns={columns} data={paginated} keyExtractor={c => c.id} />
        {totalPages > 1 && <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} totalItems={filtered.length} itemsPerPage={ITEMS_PER_PAGE} />}
      </Card>

      <Modal
        isOpen={isFormOpen || !!editCategory}
        onClose={() => { setIsFormOpen(false); setEditCategory(null); }}
        title={editCategory ? 'Edit Category' : 'Add Category'}
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => { setIsFormOpen(false); setEditCategory(null); }}>Cancel</Button>
            <Button onClick={handleSave}>{editCategory ? 'Update' : 'Create'}</Button>
          </>
        }
      >
        <CategoryForm />
      </Modal>

      <ConfirmModal
        isOpen={!!deleteId} onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && handleDelete(deleteId)}
        title="Delete Category" message="Delete this category? Products in this category will be uncategorized." confirmText="Delete" type="danger"
      />
    </AdminLayout>
  );
};
