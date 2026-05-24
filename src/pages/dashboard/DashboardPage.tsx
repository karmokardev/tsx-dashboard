import React from 'react';
import {
  Users, Package, ShoppingCart, DollarSign, TrendingUp,
  TrendingDown, ArrowUpRight, Clock
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { useData } from '../../context/DataContext';
import { mockMonthlySales, mockDashboardStats } from '../../data/mockData';
import type { Order } from '../../types';

const StatCard: React.FC<{
  title: string; value: string; change: number; icon: React.ElementType;
  color: string; bgColor: string;
}> = ({ title, value, change, icon: Icon, color, bgColor }) => (
  <Card className="relative overflow-hidden">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{title}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1.5">{value}</p>
        <div className="flex items-center gap-1 mt-2">
          {change >= 0
            ? <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
            : <TrendingDown className="w-3.5 h-3.5 text-red-500" />
          }
          <span className={`text-xs font-semibold ${change >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
            {change >= 0 ? '+' : ''}{change}%
          </span>
          <span className="text-xs text-gray-400 dark:text-gray-500">vs last month</span>
        </div>
      </div>
      <div className={`w-12 h-12 ${bgColor} rounded-2xl flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
    </div>
    <div className="absolute bottom-0 right-0 w-24 h-24 opacity-5">
      <Icon className="w-full h-full" />
    </div>
  </Card>
);

const orderStatusColors: Record<string, string> = {
  pending: 'warning', processing: 'info', shipped: 'purple',
  delivered: 'success', cancelled: 'danger'
};

const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b'];

const pieData = [
  { name: 'Delivered', value: 35 },
  { name: 'Processing', value: 25 },
  { name: 'Shipped', value: 20 },
  { name: 'Pending', value: 15 },
  { name: 'Cancelled', value: 5 },
];

const CustomTooltip: React.FC<{ active?: boolean; payload?: { value: number; name: string }[]; label?: string }> = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-3 shadow-xl">
      <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-sm font-bold text-gray-900 dark:text-white">
          {p.name === 'revenue' ? `$${p.value.toLocaleString()}` : p.value.toLocaleString()}
          <span className="text-xs font-normal text-gray-500 ml-1">{p.name}</span>
        </p>
      ))}
    </div>
  );
};

export const DashboardPage: React.FC = () => {
  const { orders, activityLogs } = useData();
  const stats = mockDashboardStats;
  const recentOrders = orders.slice(0, 6);
  const recentActivity = activityLogs.slice(0, 5);

  const formatCurrency = (v: number) => `$${v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const statusBadge = (order: Order) => {
    const variant = orderStatusColors[order.status] as 'warning' | 'info' | 'purple' | 'success' | 'danger';
    return <Badge variant={variant} size="sm" className="capitalize">{order.status}</Badge>;
  };

  return (
    <AdminLayout title="Dashboard" breadcrumbs={[{ label: 'Home' }, { label: 'Dashboard' }]}>
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Users" value={stats.totalUsers.toLocaleString()} change={stats.userGrowth} icon={Users} color="text-indigo-600" bgColor="bg-indigo-100 dark:bg-indigo-900/30" />
        <StatCard title="Total Orders" value={stats.totalOrders.toLocaleString()} change={stats.orderGrowth} icon={ShoppingCart} color="text-emerald-600" bgColor="bg-emerald-100 dark:bg-emerald-900/30" />
        <StatCard title="Total Products" value={stats.totalProducts.toLocaleString()} change={stats.productGrowth} icon={Package} color="text-purple-600" bgColor="bg-purple-100 dark:bg-purple-900/30" />
        <StatCard title="Total Revenue" value={formatCurrency(stats.totalRevenue)} change={stats.revenueGrowth} icon={DollarSign} color="text-amber-600" bgColor="bg-amber-100 dark:bg-amber-900/30" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        {/* Revenue Chart */}
        <Card className="xl:col-span-2" padding="none">
          <div className="p-5 pb-0">
            <CardHeader>
              <div>
                <CardTitle>Revenue Overview</CardTitle>
                <p className="text-xs text-gray-400 mt-0.5">Monthly revenue for 2024</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <div className="w-3 h-3 rounded-full bg-indigo-500" />Revenue
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <div className="w-3 h-3 rounded-full bg-purple-400" />Orders
                </div>
              </div>
            </CardHeader>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={mockMonthlySales} margin={{ top: 5, right: 20, bottom: 20, left: 10 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-gray-700" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" name="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#colorRevenue)" dot={false} />
              <Area type="monotone" dataKey="orders" name="orders" stroke="#a78bfa" strokeWidth={2} fill="url(#colorOrders)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Order Status Pie */}
        <Card padding="none">
          <div className="p-5">
            <CardTitle>Order Status</CardTitle>
            <p className="text-xs text-gray-400 mt-0.5">Distribution by status</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                {pieData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}%`, '']} />
              <Legend iconType="circle" iconSize={8} formatter={(value) => <span className="text-xs text-gray-600 dark:text-gray-400">{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Monthly Bar Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <Card className="xl:col-span-2" padding="none">
          <div className="p-5 pb-2">
            <CardTitle>Monthly Orders</CardTitle>
            <p className="text-xs text-gray-400 mt-0.5">Order volume per month</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mockMonthlySales} margin={{ top: 5, right: 20, bottom: 20, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-gray-700" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="orders" name="orders" fill="#6366f1" radius={[6, 6, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardTitle>Quick Overview</CardTitle>
          <div className="mt-4 space-y-4">
            {[
              { label: 'Active Users', value: '10', total: '12', pct: 83, color: 'bg-indigo-500' },
              { label: 'Active Products', value: '9', total: '12', pct: 75, color: 'bg-purple-500' },
              { label: 'Paid Orders', value: '8', total: '10', pct: 80, color: 'bg-emerald-500' },
              { label: 'Featured Products', value: '5', total: '12', pct: 42, color: 'bg-amber-500' },
            ].map(item => (
              <div key={item.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-gray-600 dark:text-gray-400">{item.label}</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{item.value}/{item.total}</span>
                </div>
                <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Orders + Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Recent Orders */}
        <Card padding="none" className="xl:col-span-2">
          <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
            <div>
              <CardTitle>Recent Orders</CardTitle>
              <p className="text-xs text-gray-400 mt-0.5">Latest customer orders</p>
            </div>
            <button className="flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline">
              View all <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700">
                  <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Order</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Customer</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Amount</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-700/50">
                {recentOrders.map(order => (
                  <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="px-5 py-3.5">
                      <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">{order.orderNumber}</span>
                      <p className="text-xs text-gray-400 mt-0.5">{order.createdAt}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                          {order.userName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white text-xs">{order.userName}</p>
                          <p className="text-xs text-gray-400">{order.userEmail}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="font-semibold text-gray-900 dark:text-white">{formatCurrency(order.total)}</span>
                    </td>
                    <td className="px-5 py-3.5">{statusBadge(order)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <Clock className="w-4 h-4 text-gray-400" />
          </CardHeader>
          <div className="space-y-4">
            {recentActivity.map((log, i) => (
              <div key={log.id} className="flex gap-3">
                <div className="relative flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {log.userName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  {i < recentActivity.length - 1 && (
                    <div className="w-px flex-1 bg-gray-100 dark:bg-gray-700 mt-2 min-h-[16px]" />
                  )}
                </div>
                <div className="flex-1 pb-3 min-w-0">
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-snug">
                    <span className="font-semibold text-gray-900 dark:text-white">{log.userName}</span>{' '}
                    <span className="text-indigo-600 dark:text-indigo-400">{log.action.toLowerCase()}d</span>{' '}
                    in <span className="font-medium">{log.module}</span>
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5 truncate">{log.details}</p>
                  <p className="text-xs text-gray-300 dark:text-gray-600 mt-0.5">{log.createdAt}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
};
