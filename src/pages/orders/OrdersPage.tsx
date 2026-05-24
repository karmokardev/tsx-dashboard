import React, { useState, useMemo } from 'react';
import { Search, Eye, Printer, Download, ShoppingCart, CheckCircle, XCircle, Clock, Truck, PackageCheck } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Select } from '../../components/ui/Input';
import { Table, Pagination } from '../../components/ui/Table';
import { useData } from '../../context/DataContext';
import { useApp } from '../../context/AppContext';
import type { Order, OrderStatus, PaymentStatus } from '../../types';

const ITEMS_PER_PAGE = 8;

const orderStatusConfig: Record<OrderStatus, { badge: React.ReactNode; icon: React.ElementType; color: string }> = {
  pending: { badge: <Badge variant="warning" size="sm">Pending</Badge>, icon: Clock, color: 'text-amber-500' },
  processing: { badge: <Badge variant="info" size="sm">Processing</Badge>, icon: PackageCheck, color: 'text-blue-500' },
  shipped: { badge: <Badge variant="purple" size="sm">Shipped</Badge>, icon: Truck, color: 'text-purple-500' },
  delivered: { badge: <Badge variant="success" size="sm">Delivered</Badge>, icon: CheckCircle, color: 'text-emerald-500' },
  cancelled: { badge: <Badge variant="danger" size="sm">Cancelled</Badge>, icon: XCircle, color: 'text-red-500' },
};

const paymentConfig: Record<PaymentStatus, React.ReactNode> = {
  paid: <Badge variant="success" size="sm">Paid</Badge>,
  unpaid: <Badge variant="danger" size="sm">Unpaid</Badge>,
  refunded: <Badge variant="warning" size="sm">Refunded</Badge>,
};

const formatCurrency = (v: number) => `$${v.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

export const OrdersPage: React.FC = () => {
  const { orders, setOrders } = useData();
  const { addToast } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [viewOrder, setViewOrder] = useState<Order | null>(null);

  const filtered = useMemo(() =>
    orders.filter(o => {
      const matchSearch = !search || o.orderNumber.toLowerCase().includes(search.toLowerCase()) || o.userName.toLowerCase().includes(search.toLowerCase()) || o.userEmail.toLowerCase().includes(search.toLowerCase());
      const matchStatus = !statusFilter || o.status === statusFilter;
      const matchPayment = !paymentFilter || o.paymentStatus === paymentFilter;
      return matchSearch && matchStatus && matchPayment;
    }),
    [orders, search, statusFilter, paymentFilter]
  );

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const updateStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString().slice(0, 10) } : o));
    addToast('success', `Order status updated to ${status}`);
    if (viewOrder?.id === orderId) setViewOrder(prev => prev ? { ...prev, status } : null);
  };

  const updatePaymentStatus = (orderId: string, paymentStatus: PaymentStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, paymentStatus } : o));
    addToast('success', `Payment status updated to ${paymentStatus}`);
    if (viewOrder?.id === orderId) setViewOrder(prev => prev ? { ...prev, paymentStatus } : null);
  };

  const exportCSV = () => {
    const rows = [
      ['Order #', 'Customer', 'Email', 'Total', 'Status', 'Payment', 'Date'],
      ...filtered.map(o => [o.orderNumber, o.userName, o.userEmail, o.total, o.status, o.paymentStatus, o.createdAt])
    ];
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'orders.csv'; a.click();
    addToast('success', 'Orders exported');
  };

  const printInvoice = (order: Order) => {
    addToast('info', `Printing invoice for ${order.orderNumber}...`);
  };

  const columns = [
    {
      key: 'order', header: 'Order',
      render: (o: Order) => (
        <div>
          <span className="font-mono text-sm font-semibold text-indigo-600 dark:text-indigo-400">{o.orderNumber}</span>
          <p className="text-xs text-gray-400 mt-0.5">{o.createdAt}</p>
        </div>
      )
    },
    {
      key: 'customer', header: 'Customer',
      render: (o: Order) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
            {o.userName.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{o.userName}</p>
            <p className="text-xs text-gray-400">{o.userEmail}</p>
          </div>
        </div>
      )
    },
    { key: 'items', header: 'Items', render: (o: Order) => <span className="text-sm text-gray-600 dark:text-gray-400">{o.items.length} item{o.items.length > 1 ? 's' : ''}</span> },
    {
      key: 'total', header: 'Total',
      render: (o: Order) => <span className="font-semibold text-gray-900 dark:text-white">{formatCurrency(o.total)}</span>
    },
    { key: 'status', header: 'Status', render: (o: Order) => orderStatusConfig[o.status].badge },
    { key: 'paymentStatus', header: 'Payment', render: (o: Order) => paymentConfig[o.paymentStatus] },
    {
      key: 'actions', header: 'Actions',
      render: (o: Order) => (
        <div className="flex items-center gap-1.5">
          <button onClick={() => setViewOrder(o)} className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors"><Eye className="w-4 h-4" /></button>
          <button onClick={() => printInvoice(o)} className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><Printer className="w-4 h-4" /></button>
        </div>
      )
    },
  ];

  const totalRevenue = filtered.filter(o => o.paymentStatus === 'paid').reduce((sum, o) => sum + o.total, 0);

  return (
    <AdminLayout title="Orders" breadcrumbs={[{ label: 'Home' }, { label: 'Orders' }]}>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-6">
        {[
          { label: 'Total', value: orders.length, icon: ShoppingCart, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20' },
          { label: 'Pending', value: orders.filter(o => o.status === 'pending').length, icon: Clock, color: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20' },
          { label: 'Processing', value: orders.filter(o => o.status === 'processing').length, icon: PackageCheck, color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' },
          { label: 'Delivered', value: orders.filter(o => o.status === 'delivered').length, icon: CheckCircle, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20' },
          { label: 'Revenue', value: `$${(totalRevenue / 1000).toFixed(1)}k`, icon: ShoppingCart, color: 'text-purple-600 bg-purple-50 dark:bg-purple-900/20' },
        ].map(s => (
          <Card key={s.label} className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${s.color}`}>
              <s.icon className="w-5 h-5" />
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
            <input value={search} onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} placeholder="Search by order #, customer..." className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setCurrentPage(1); }} className="px-3 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="">All Status</option>
              {(['pending', 'processing', 'shipped', 'delivered', 'cancelled'] as OrderStatus[]).map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
            </select>
            <select value={paymentFilter} onChange={e => { setPaymentFilter(e.target.value); setCurrentPage(1); }} className="px-3 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="">All Payments</option>
              <option value="paid">Paid</option>
              <option value="unpaid">Unpaid</option>
              <option value="refunded">Refunded</option>
            </select>
            <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />} onClick={exportCSV}>Export</Button>
          </div>
        </div>

        <Table columns={columns} data={paginated} keyExtractor={o => o.id} />
        {totalPages > 1 && <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} totalItems={filtered.length} itemsPerPage={ITEMS_PER_PAGE} />}
      </Card>

      {/* Order Detail Modal */}
      <Modal isOpen={!!viewOrder} onClose={() => setViewOrder(null)} title={`Order ${viewOrder?.orderNumber}`} size="xl">
        {viewOrder && (
          <div className="space-y-5">
            {/* Header */}
            <div className="flex items-start justify-between p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
              <div>
                <p className="font-mono text-lg font-bold text-indigo-600 dark:text-indigo-400">{viewOrder.orderNumber}</p>
                <p className="text-xs text-gray-500 mt-0.5">Placed on {viewOrder.createdAt} • Updated {viewOrder.updatedAt}</p>
              </div>
              <div className="flex gap-2">
                {orderStatusConfig[viewOrder.status].badge}
                {paymentConfig[viewOrder.paymentStatus]}
              </div>
            </div>

            {/* Customer */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                <p className="text-xs text-gray-400 mb-2 font-semibold uppercase">Customer</p>
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                    {viewOrder.userName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white text-sm">{viewOrder.userName}</p>
                    <p className="text-xs text-gray-400">{viewOrder.userEmail}</p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                <p className="text-xs text-gray-400 mb-2 font-semibold uppercase">Shipping Address</p>
                <p className="text-sm text-gray-700 dark:text-gray-300">{viewOrder.shippingAddress}</p>
              </div>
            </div>

            {/* Items */}
            <div>
              <p className="text-xs text-gray-400 mb-2 font-semibold uppercase">Order Items</p>
              <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 dark:bg-gray-700/30">
                    <tr>
                      <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase">Product</th>
                      <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-500 uppercase">Qty</th>
                      <th className="px-4 py-2.5 text-right text-xs font-semibold text-gray-500 uppercase">Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {viewOrder.items.map((item, i) => (
                      <tr key={i}>
                        <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{item.productName}</td>
                        <td className="px-4 py-3 text-center text-gray-600 dark:text-gray-400">{item.quantity}</td>
                        <td className="px-4 py-3 text-right font-semibold text-gray-900 dark:text-white">{formatCurrency(item.price)}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-50 dark:bg-gray-700/30">
                      <td colSpan={2} className="px-4 py-3 font-bold text-gray-900 dark:text-white">Total</td>
                      <td className="px-4 py-3 text-right font-bold text-indigo-600 dark:text-indigo-400 text-base">{formatCurrency(viewOrder.total)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Update Status */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Update Order Status</p>
                <Select
                  label=""
                  value={viewOrder.status}
                  onChange={e => updateStatus(viewOrder.id, e.target.value as OrderStatus)}
                  options={(['pending', 'processing', 'shipped', 'delivered', 'cancelled'] as OrderStatus[]).map(s => ({ value: s, label: s.charAt(0).toUpperCase() + s.slice(1) }))}
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Update Payment</p>
                <Select
                  label=""
                  value={viewOrder.paymentStatus}
                  onChange={e => updatePaymentStatus(viewOrder.id, e.target.value as PaymentStatus)}
                  options={[
                    { value: 'paid', label: 'Paid' },
                    { value: 'unpaid', label: 'Unpaid' },
                    { value: 'refunded', label: 'Refunded' },
                  ]}
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="outline" size="sm" icon={<Printer className="w-4 h-4" />} onClick={() => printInvoice(viewOrder)} className="flex-1">Print Invoice</Button>
              <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />} className="flex-1">Download PDF</Button>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
};
