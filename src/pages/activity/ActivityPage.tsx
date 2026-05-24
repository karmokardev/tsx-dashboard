import React, { useState, useMemo } from 'react';
import { Search, FileText, Clock, User, Package, ShoppingCart, Settings as SettingsIcon, Shield, Download } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Table, Pagination } from '../../components/ui/Table';
import { useData } from '../../context/DataContext';
import type { ActivityLog } from '../../types';

const ITEMS_PER_PAGE = 10;

const moduleIcons: Record<string, React.ElementType> = {
  User: User, Product: Package, Order: ShoppingCart, Auth: Shield,
  Category: FileText, Settings: SettingsIcon, Report: FileText,
};

const actionColors: Record<string, 'success' | 'info' | 'danger' | 'warning' | 'purple' | 'default'> = {
  Created: 'success', Updated: 'info', Deleted: 'danger', Login: 'purple',
  Exported: 'warning', Toggled: 'default',
};

export const ActivityPage: React.FC = () => {
  const { activityLogs } = useData();
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('');
  const [actionFilter, setActionFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() =>
    activityLogs.filter(log => {
      const matchSearch = !search || log.userName.toLowerCase().includes(search.toLowerCase()) || log.details.toLowerCase().includes(search.toLowerCase());
      const matchModule = !moduleFilter || log.module === moduleFilter;
      const matchAction = !actionFilter || log.action === actionFilter;
      return matchSearch && matchModule && matchAction;
    }),
    [activityLogs, search, moduleFilter, actionFilter]
  );

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const modules = [...new Set(activityLogs.map(l => l.module))];
  const actions = [...new Set(activityLogs.map(l => l.action))];

  const exportCSV = () => {
    const rows = [
      ['User', 'Action', 'Module', 'Details', 'Timestamp'],
      ...filtered.map(l => [l.userName, l.action, l.module, l.details, l.createdAt])
    ];
    const csv = rows.map(r => r.map(v => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'activity-logs.csv'; a.click();
  };

  const columns = [
    {
      key: 'user', header: 'User',
      render: (log: ActivityLog) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {log.userName.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          <span className="text-sm font-medium text-gray-900 dark:text-white">{log.userName}</span>
        </div>
      )
    },
    {
      key: 'action', header: 'Action',
      render: (log: ActivityLog) => (
        <Badge variant={actionColors[log.action] || 'default'} size="sm">{log.action}</Badge>
      )
    },
    {
      key: 'module', header: 'Module',
      render: (log: ActivityLog) => {
        const Icon = moduleIcons[log.module] || FileText;
        return (
          <div className="flex items-center gap-1.5">
            <Icon className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-sm text-gray-600 dark:text-gray-400">{log.module}</span>
          </div>
        );
      }
    },
    {
      key: 'details', header: 'Details',
      render: (log: ActivityLog) => <span className="text-sm text-gray-600 dark:text-gray-400">{log.details}</span>
    },
    {
      key: 'createdAt', header: 'Timestamp',
      render: (log: ActivityLog) => (
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Clock className="w-3.5 h-3.5" />
          {log.createdAt}
        </div>
      )
    },
  ];

  return (
    <AdminLayout title="Activity Logs" breadcrumbs={[{ label: 'Home' }, { label: 'Activity Logs' }]}>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Logs', value: activityLogs.length },
          { label: 'Created', value: activityLogs.filter(l => l.action === 'Created').length },
          { label: 'Updated', value: activityLogs.filter(l => l.action === 'Updated').length },
          { label: 'Deleted', value: activityLogs.filter(l => l.action === 'Deleted').length },
        ].map(s => (
          <Card key={s.label} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center">
              <FileText className="w-5 h-5 text-indigo-600" />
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
            <input value={search} onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} placeholder="Search logs..." className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select value={moduleFilter} onChange={e => { setModuleFilter(e.target.value); setCurrentPage(1); }} className="px-3 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="">All Modules</option>
              {modules.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <select value={actionFilter} onChange={e => { setActionFilter(e.target.value); setCurrentPage(1); }} className="px-3 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="">All Actions</option>
              {actions.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
            <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />} onClick={exportCSV}>Export</Button>
          </div>
        </div>
        <Table columns={columns} data={paginated} keyExtractor={l => l.id} />
        {totalPages > 1 && <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} totalItems={filtered.length} itemsPerPage={ITEMS_PER_PAGE} />}
      </Card>
    </AdminLayout>
  );
};
