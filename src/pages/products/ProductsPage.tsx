import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus, Search, Pencil, Trash2, Eye, Star, StarOff,
  Package, Download, ToggleLeft, ToggleRight
} from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { ConfirmModal, Modal } from '../../components/ui/Modal';
import { Table, Pagination } from '../../components/ui/Table';
import { useData } from '../../context/DataContext';
import { useApp } from '../../context/AppContext';
import type { Product, ProductStatus } from '../../types';

const ITEMS_PER_PAGE = 8;

const statusBadge = (status: ProductStatus) => {
  const map: Record<ProductStatus, React.ReactNode> = {
    active: <Badge variant="success" size="sm">Active</Badge>,
    inactive: <Badge variant="danger" size="sm">Inactive</Badge>,
    draft: <Badge variant="warning" size="sm">Draft</Badge>,
  };
  return map[status];
};

export const ProductsPage: React.FC = () => {
  const { products, setProducts, categories } = useData();
  const { addToast } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [viewProduct, setViewProduct] = useState<Product | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [bulkSelected, setBulkSelected] = useState<string[]>([]);

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
      const matchCat = !catFilter || p.categoryId === catFilter;
      const matchStatus = !statusFilter || p.status === statusFilter;
      return matchSearch && matchCat && matchStatus;
    });
  }, [products, search, catFilter, statusFilter]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const getCategoryName = (id: string) => categories.find(c => c.id === id)?.name || '—';

  const toggleFeatured = (product: Product) => {
    setProducts(prev => prev.map(p => p.id === product.id ? { ...p, featured: !p.featured } : p));
    addToast('success', `Product ${product.featured ? 'unfeatured' : 'featured'}`);
  };

  const toggleStatus = (product: Product) => {
    const next: ProductStatus = product.status === 'active' ? 'inactive' : 'active';
    setProducts(prev => prev.map(p => p.id === product.id ? { ...p, status: next } : p));
    addToast('success', `Product ${next === 'active' ? 'activated' : 'deactivated'}`);
  };

  const handleDelete = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    addToast('success', 'Product deleted');
    setDeleteId(null);
  };

  const handleBulkDelete = () => {
    setProducts(prev => prev.filter(p => !bulkSelected.includes(p.id)));
    addToast('success', `${bulkSelected.length} products deleted`);
    setBulkSelected([]);
  };

  const exportCSV = () => {
    const rows = [
      ['Name', 'SKU', 'Category', 'Price', 'Stock', 'Status', 'Featured'],
      ...filtered.map(p => [p.name, p.sku, getCategoryName(p.categoryId), p.price, p.stock, p.status, p.featured])
    ];
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'products.csv'; a.click();
    addToast('success', 'CSV exported');
  };

  const columns = [
    {
      key: 'select', header: '',
      render: (p: Product) => (
        <input type="checkbox" checked={bulkSelected.includes(p.id)}
          onChange={e => setBulkSelected(prev => e.target.checked ? [...prev, p.id] : prev.filter(id => id !== p.id))}
          className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
      )
    },
    {
      key: 'product', header: 'Product',
      render: (p: Product) => (
        <div className="flex items-center gap-3">
          <img src={p.thumbnail} alt={p.name} className="w-10 h-10 rounded-xl object-cover flex-shrink-0 bg-gray-100" />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-1">{p.name}</p>
            <p className="text-xs text-gray-400 font-mono">{p.sku}</p>
          </div>
        </div>
      )
    },
    { key: 'category', header: 'Category', render: (p: Product) => <span className="text-sm text-gray-600 dark:text-gray-400">{getCategoryName(p.categoryId)}</span> },
    {
      key: 'price', header: 'Price',
      render: (p: Product) => (
        <div>
          <p className="font-semibold text-gray-900 dark:text-white text-sm">${p.discountPrice?.toFixed(2) || p.price.toFixed(2)}</p>
          {p.discountPrice && <p className="text-xs text-gray-400 line-through">${p.price.toFixed(2)}</p>}
        </div>
      )
    },
    {
      key: 'stock', header: 'Stock',
      render: (p: Product) => (
        <span className={`text-sm font-semibold ${p.stock < 20 ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-white'}`}>
          {p.stock} {p.stock < 20 && <span className="text-xs font-normal text-red-500">(low)</span>}
        </span>
      )
    },
    { key: 'status', header: 'Status', render: (p: Product) => statusBadge(p.status) },
    {
      key: 'featured', header: 'Featured',
      render: (p: Product) => (
        <button onClick={() => toggleFeatured(p)} className="group" title={p.featured ? 'Unfeature' : 'Feature'}>
          {p.featured
            ? <Star className="w-5 h-5 text-amber-400 fill-amber-400 group-hover:text-amber-500" />
            : <StarOff className="w-5 h-5 text-gray-300 dark:text-gray-600 group-hover:text-amber-400" />
          }
        </button>
      )
    },
    {
      key: 'statusToggle', header: 'Toggle',
      render: (p: Product) => (
        <button onClick={() => toggleStatus(p)} className="flex items-center gap-1 group">
          {p.status === 'active'
            ? <ToggleRight className="w-5 h-5 text-emerald-500" />
            : <ToggleLeft className="w-5 h-5 text-gray-400" />
          }
        </button>
      )
    },
    {
      key: 'actions', header: 'Actions',
      render: (p: Product) => (
        <div className="flex items-center gap-1.5">
          <button onClick={() => setViewProduct(p)} className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors"><Eye className="w-4 h-4" /></button>
          <button onClick={() => navigate(`/products/${p.id}/edit`)} className="p-1.5 rounded-lg text-gray-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"><Pencil className="w-4 h-4" /></button>
          <button onClick={() => setDeleteId(p.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><Trash2 className="w-4 h-4" /></button>
        </div>
      )
    },
  ];

  return (
    <AdminLayout title="Products" breadcrumbs={[{ label: 'Home' }, { label: 'Products' }]}>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Products', value: products.length, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20' },
          { label: 'Active', value: products.filter(p => p.status === 'active').length, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' },
          { label: 'Low Stock', value: products.filter(p => p.stock < 20).length, color: 'bg-red-50 text-red-600 dark:bg-red-900/20' },
          { label: 'Featured', value: products.filter(p => p.featured).length, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20' },
        ].map(s => (
          <Card key={s.label} className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${s.color}`}>
              <Package className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{s.value}</p>
              <p className="text-xs text-gray-400">{s.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card padding="none">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={search} onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} placeholder="Search products by name or SKU..." className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select value={catFilter} onChange={e => { setCatFilter(e.target.value); setCurrentPage(1); }} className="px-3 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="">All Categories</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setCurrentPage(1); }} className="px-3 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="draft">Draft</option>
            </select>
            {bulkSelected.length > 0 && (
              <Button variant="danger" size="sm" icon={<Trash2 className="w-4 h-4" />} onClick={handleBulkDelete}>Delete ({bulkSelected.length})</Button>
            )}
            <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />} onClick={exportCSV}>Export</Button>
            <Button size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => navigate('/products/new')}>Add Product</Button>
          </div>
        </div>

        <Table columns={columns} data={paginated} keyExtractor={p => p.id} />

        {totalPages > 1 && (
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} totalItems={filtered.length} itemsPerPage={ITEMS_PER_PAGE} />
        )}
      </Card>

      {/* View Modal */}
      <Modal isOpen={!!viewProduct} onClose={() => setViewProduct(null)} title="Product Details" size="xl">
        {viewProduct && (
          <div className="space-y-4">
            <div className="flex gap-4">
              <img src={viewProduct.thumbnail} alt={viewProduct.name} className="w-32 h-32 rounded-2xl object-cover" />
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{viewProduct.name}</h3>
                <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400 mt-1">{viewProduct.sku}</p>
                <div className="flex gap-2 mt-2">
                  {statusBadge(viewProduct.status)}
                  {viewProduct.featured && <Badge variant="warning" size="sm">⭐ Featured</Badge>}
                </div>
                <div className="flex items-baseline gap-2 mt-3">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">${(viewProduct.discountPrice || viewProduct.price).toFixed(2)}</span>
                  {viewProduct.discountPrice && <span className="text-sm text-gray-400 line-through">${viewProduct.price.toFixed(2)}</span>}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 bg-gray-50 dark:bg-gray-700/30 rounded-xl text-center">
                <p className="text-xl font-bold text-gray-900 dark:text-white">{viewProduct.stock}</p>
                <p className="text-xs text-gray-400">In Stock</p>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-700/30 rounded-xl text-center">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{getCategoryName(viewProduct.categoryId)}</p>
                <p className="text-xs text-gray-400">Category</p>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-700/30 rounded-xl text-center">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{viewProduct.createdAt}</p>
                <p className="text-xs text-gray-400">Created</p>
              </div>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Description</p>
              <p className="text-sm text-gray-700 dark:text-gray-300">{viewProduct.description}</p>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmModal
        isOpen={!!deleteId} onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && handleDelete(deleteId)}
        title="Delete Product"
        message="Are you sure you want to delete this product? This action cannot be undone."
        confirmText="Delete Product" type="danger"
      />
    </AdminLayout>
  );
};
