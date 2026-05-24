import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, ArrowLeft, Package, Star } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Input';
import { useData } from '../../context/DataContext';
import { useApp } from '../../context/AppContext';
import type { Product, ProductStatus } from '../../types';

const emptyProduct: Omit<Product, 'id' | 'createdAt'> = {
  name: '', slug: '', categoryId: '', price: 0, discountPrice: undefined,
  sku: '', stock: 0, description: '', thumbnail: '', gallery: [],
  status: 'draft', featured: false,
};

export const ProductFormPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, setProducts, categories } = useData();
  const { addToast } = useApp();
  const [form, setForm] = useState<Omit<Product, 'id' | 'createdAt'>>(emptyProduct);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const isEditing = !!id && id !== 'new';

  useEffect(() => {
    if (isEditing) {
      const product = products.find(p => p.id === id);
      if (product) {
        const { id: _id, createdAt: _d, ...rest } = product;
        setForm(rest);
      }
    }
  }, [id, products, isEditing]);

  const generateSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const handleNameChange = (name: string) => {
    setForm(prev => ({ ...prev, name, slug: generateSlug(name) }));
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Product name is required';
    if (!form.categoryId) errs.categoryId = 'Category is required';
    if (!form.price || form.price <= 0) errs.price = 'Valid price is required';
    if (!form.sku.trim()) errs.sku = 'SKU is required';
    return errs;
  };

  const handleSave = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    if (isEditing) {
      setProducts(prev => prev.map(p => p.id === id ? { ...p, ...form } : p));
      addToast('success', 'Product updated successfully');
    } else {
      const newProduct: Product = { ...form, id: Date.now().toString(), createdAt: new Date().toISOString().slice(0, 10) };
      setProducts(prev => [newProduct, ...prev]);
      addToast('success', 'Product created successfully');
    }
    setLoading(false);
    navigate('/products');
  };

  const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const catOptions = [
    { value: '', label: 'Select Category' },
    ...categories.map(c => ({ value: c.id, label: c.name }))
  ];

  return (
    <AdminLayout
      title={isEditing ? 'Edit Product' : 'Add New Product'}
      breadcrumbs={[{ label: 'Home' }, { label: 'Products', path: '/products' }, { label: isEditing ? 'Edit' : 'New' }]}
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Button variant="outline" size="sm" icon={<ArrowLeft className="w-4 h-4" />} onClick={() => navigate('/products')}>
            Back to Products
          </Button>
          <Button loading={loading} icon={<Save className="w-4 h-4" />} onClick={handleSave}>
            {isEditing ? 'Update Product' : 'Create Product'}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-5">
            <Card>
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-5 h-5 text-indigo-600" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Product Information</h3>
              </div>
              <div className="space-y-4">
                <Input label="Product Name *" value={form.name} onChange={e => handleNameChange(e.target.value)} error={errors.name} placeholder="e.g. iPhone 15 Pro Max" />
                <Input label="Slug" value={form.slug} onChange={update('slug')} hint="Auto-generated from name" placeholder="product-slug-here" />
                <Textarea label="Description" value={form.description} onChange={update('description')} placeholder="Detailed product description..." rows={4} />
              </div>
            </Card>

            <Card>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Pricing & Inventory</h3>
              <div className="grid grid-cols-2 gap-4">
                <Input label="Regular Price *" type="number" value={form.price || ''} onChange={update('price')} error={errors.price} placeholder="0.00" />
                <Input label="Sale Price" type="number" value={form.discountPrice || ''} onChange={update('discountPrice')} placeholder="0.00 (optional)" />
                <Input label="SKU *" value={form.sku} onChange={update('sku')} error={errors.sku} placeholder="e.g. APL-IP15PM" />
                <Input label="Stock Quantity" type="number" value={form.stock || ''} onChange={update('stock')} placeholder="0" />
              </div>
            </Card>

            <Card>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Product Images</h3>
              <div>
                <Input label="Thumbnail URL" value={form.thumbnail} onChange={update('thumbnail')} placeholder="https://..." hint="Main product image URL" />
                {form.thumbnail && (
                  <div className="mt-3">
                    <p className="text-xs text-gray-500 mb-2">Preview:</p>
                    <img src={form.thumbnail} alt="Thumbnail preview" className="w-24 h-24 rounded-xl object-cover border border-gray-200 dark:border-gray-700" />
                  </div>
                )}
              </div>
              <div className="mt-4 p-4 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl text-center">
                <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <Package className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Gallery images</p>
                <p className="text-xs text-gray-400 mt-0.5">Drag & drop or click to upload (simulation)</p>
                <button className="mt-2 px-3 py-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">
                  Choose Files
                </button>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <Card>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Product Status</h3>
              <Select
                label="Status"
                value={form.status}
                onChange={e => setForm(prev => ({ ...prev, status: e.target.value as ProductStatus }))}
                options={[
                  { value: 'active', label: '✓ Active' },
                  { value: 'inactive', label: '✗ Inactive' },
                  { value: 'draft', label: '◑ Draft' },
                ]}
              />
              <div className="mt-4 flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                <div className="flex items-center gap-2">
                  <Star className={`w-5 h-5 ${form.featured ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`} />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Featured Product</span>
                </div>
                <button
                  onClick={() => setForm(prev => ({ ...prev, featured: !prev.featured }))}
                  className={`w-11 h-6 rounded-full transition-colors relative ${form.featured ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`}
                >
                  <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${form.featured ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </button>
              </div>
            </Card>

            <Card>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Organization</h3>
              <div className="space-y-3">
                <Select label="Category *" value={form.categoryId} onChange={update('categoryId')} options={catOptions} error={errors.categoryId} />
              </div>
            </Card>

            <Card className="bg-indigo-50 dark:bg-indigo-900/10 border-indigo-100 dark:border-indigo-800/30">
              <h3 className="font-semibold text-indigo-900 dark:text-indigo-300 mb-3 text-sm">Product Summary</h3>
              <div className="space-y-2">
                {[
                  { label: 'Name', value: form.name || '—' },
                  { label: 'Price', value: form.price ? `$${Number(form.price).toFixed(2)}` : '—' },
                  { label: 'Stock', value: form.stock ? form.stock.toString() : '—' },
                  { label: 'Status', value: form.status },
                ].map(item => (
                  <div key={item.label} className="flex justify-between items-center">
                    <span className="text-xs text-indigo-600 dark:text-indigo-400">{item.label}</span>
                    <span className="text-xs font-medium text-indigo-900 dark:text-indigo-200 capitalize">{item.value}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
