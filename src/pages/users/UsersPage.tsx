import React, { useState, useMemo } from 'react';
import {
  Plus, Search, Pencil, Trash2, Eye, Download,
  ToggleLeft, ToggleRight, UserCheck, UserX, ShieldCheck
} from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal, ConfirmModal } from '../../components/ui/Modal';
import { Input, Select } from '../../components/ui/Input';
import { Table, Pagination } from '../../components/ui/Table';
import { useData } from '../../context/DataContext';
import { useApp } from '../../context/AppContext';
import type { User, Role, UserStatus } from '../../types';

const roleOptions = [
  { value: '', label: 'All Roles' },
  { value: 'super_admin', label: 'Super Admin' },
  { value: 'admin', label: 'Admin' },
  { value: 'staff', label: 'Staff' },
];

const statusOptions = [
  { value: '', label: 'All Status' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
];

const getRoleBadge = (role: Role): React.ReactNode => {
  const badges: Record<Role, React.ReactNode> = {
    super_admin: <Badge variant="purple" size="sm"><ShieldCheck className="w-3 h-3 mr-1 inline" />Super Admin</Badge>,
    admin: <Badge variant="info" size="sm">Admin</Badge>,
    staff: <Badge variant="default" size="sm">Staff</Badge>,
  };
  return badges[role];
};

const emptyUser: Partial<User> & { password: string } = {
  name: '', email: '', phone: '', address: '', role: 'staff', status: 'active', password: ''
};

const ITEMS_PER_PAGE = 8;

export const UsersPage: React.FC = () => {
  const { users, setUsers } = useData();
  const { addToast, currentUser } = useApp();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [viewUser, setViewUser] = useState<User | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState<typeof emptyUser>(emptyUser);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [bulkSelected, setBulkSelected] = useState<string[]>([]);

  const filtered = useMemo(() => {
    return users.filter(u => {
      const matchSearch = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()) || u.phone.includes(search);
      const matchRole = !roleFilter || u.role === roleFilter;
      const matchStatus = !statusFilter || u.status === statusFilter;
      return matchSearch && matchRole && matchStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name?.trim()) errs.name = 'Name is required';
    if (!form.email?.trim()) errs.email = 'Email is required';
    if (!editUser && !form.password) errs.password = 'Password is required for new users';
    return errs;
  };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setFormErrors(errs); return; }
    if (editUser) {
      setUsers(prev => prev.map(u => u.id === editUser.id ? { ...u, ...form } as User : u));
      addToast('success', 'User updated successfully');
      setEditUser(null);
    } else {
      const newUser: User = {
        id: Date.now().toString(),
        name: form.name!,
        email: form.email!,
        phone: form.phone || '',
        address: form.address || '',
        role: form.role as Role,
        status: form.status as UserStatus,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setUsers(prev => [newUser, ...prev]);
      addToast('success', 'User created successfully');
      setIsAddOpen(false);
    }
    setForm(emptyUser);
    setFormErrors({});
  };

  const handleDelete = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    addToast('success', 'User deleted successfully');
    setDeleteId(null);
  };

  const toggleStatus = (user: User) => {
    if (user.id === currentUser?.id) { addToast('error', 'You cannot change your own status'); return; }
    setUsers(prev => prev.map(u => u.id === user.id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u));
    addToast('success', `User ${user.status === 'active' ? 'deactivated' : 'activated'}`);
  };

  const handleBulkDelete = () => {
    setUsers(prev => prev.filter(u => !bulkSelected.includes(u.id)));
    addToast('success', `${bulkSelected.length} users deleted`);
    setBulkSelected([]);
  };

  const exportCSV = () => {
    const rows = [
      ['Name', 'Email', 'Phone', 'Role', 'Status', 'Created At'],
      ...filtered.map(u => [u.name, u.email, u.phone, u.role, u.status, u.createdAt])
    ];
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'users.csv'; a.click();
    addToast('success', 'CSV exported successfully');
  };

  const openEdit = (user: User) => {
    setEditUser(user);
    setForm({ ...user, password: '' });
    setFormErrors({});
  };

  const columns = [
    {
      key: 'select', header: '',
      render: (u: User) => (
        <input type="checkbox" checked={bulkSelected.includes(u.id)}
          onChange={e => setBulkSelected(prev => e.target.checked ? [...prev, u.id] : prev.filter(id => id !== u.id))}
          className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
      )
    },
    {
      key: 'user', header: 'User',
      render: (u: User) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {u.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{u.name}</p>
            <p className="text-xs text-gray-400">{u.email}</p>
          </div>
        </div>
      )
    },
    { key: 'phone', header: 'Phone', render: (u: User) => <span className="text-sm text-gray-600 dark:text-gray-400">{u.phone || '—'}</span> },
    { key: 'role', header: 'Role', render: (u: User) => getRoleBadge(u.role) },
    {
      key: 'status', header: 'Status',
      render: (u: User) => (
        <button onClick={() => toggleStatus(u)} className="flex items-center gap-1.5 group">
          {u.status === 'active'
            ? <><ToggleRight className="w-5 h-5 text-emerald-500 group-hover:text-emerald-600" /><span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Active</span></>
            : <><ToggleLeft className="w-5 h-5 text-gray-400 group-hover:text-gray-500" /><span className="text-xs font-medium text-gray-500">Inactive</span></>
          }
        </button>
      )
    },
    { key: 'createdAt', header: 'Joined', render: (u: User) => <span className="text-xs text-gray-400">{u.createdAt}</span> },
    {
      key: 'actions', header: 'Actions',
      render: (u: User) => (
        <div className="flex items-center gap-1.5">
          <button onClick={() => setViewUser(u)} className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors" title="View"><Eye className="w-4 h-4" /></button>
          <button onClick={() => openEdit(u)} className="p-1.5 rounded-lg text-gray-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors" title="Edit"><Pencil className="w-4 h-4" /></button>
          <button onClick={() => setDeleteId(u.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors" title="Delete"><Trash2 className="w-4 h-4" /></button>
        </div>
      )
    },
  ];

  const UserForm = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Input label="Full Name" value={form.name || ''} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} error={formErrors.name} placeholder="John Doe" />
        <Input label="Email" type="email" value={form.email || ''} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} error={formErrors.email} placeholder="john@example.com" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Input label="Phone" value={form.phone || ''} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+1-555-0000" />
        <Input label="Password" type="password" value={form.password || ''} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} error={formErrors.password} placeholder={editUser ? 'Leave blank to keep current' : 'Min 8 characters'} />
      </div>
      <Input label="Address" value={form.address || ''} onChange={e => setForm(p => ({ ...p, address: e.target.value }))} placeholder="123 Main St, City, State" />
      <div className="grid grid-cols-2 gap-4">
        <Select label="Role" value={form.role || 'staff'} onChange={e => setForm(p => ({ ...p, role: e.target.value as Role }))}
          options={[{ value: 'super_admin', label: 'Super Admin' }, { value: 'admin', label: 'Admin' }, { value: 'staff', label: 'Staff' }]} />
        <Select label="Status" value={form.status || 'active'} onChange={e => setForm(p => ({ ...p, status: e.target.value as UserStatus }))}
          options={[{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }]} />
      </div>
    </div>
  );

  return (
    <AdminLayout title="User Management" breadcrumbs={[{ label: 'Home' }, { label: 'Users' }]}>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Users', value: users.length, icon: UserCheck, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20' },
          { label: 'Active', value: users.filter(u => u.status === 'active').length, icon: UserCheck, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20' },
          { label: 'Inactive', value: users.filter(u => u.status === 'inactive').length, icon: UserX, color: 'text-red-600 bg-red-50 dark:bg-red-900/20' },
          { label: 'Admins', value: users.filter(u => u.role !== 'staff').length, icon: ShieldCheck, color: 'text-purple-600 bg-purple-50 dark:bg-purple-900/20' },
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
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={search} onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} placeholder="Search users by name, email, phone..." className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select value={roleFilter} onChange={e => { setRoleFilter(e.target.value); setCurrentPage(1); }} className="px-3 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              {roleOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setCurrentPage(1); }} className="px-3 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              {statusOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            {bulkSelected.length > 0 && (
              <Button variant="danger" size="sm" icon={<Trash2 className="w-4 h-4" />} onClick={handleBulkDelete}>
                Delete ({bulkSelected.length})
              </Button>
            )}
            <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />} onClick={exportCSV}>Export</Button>
            <Button size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => { setForm(emptyUser); setFormErrors({}); setIsAddOpen(true); }}>Add User</Button>
          </div>
        </div>

        <Table columns={columns} data={paginated} keyExtractor={u => u.id} />

        {totalPages > 1 && (
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} totalItems={filtered.length} itemsPerPage={ITEMS_PER_PAGE} />
        )}
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isAddOpen || !!editUser}
        onClose={() => { setIsAddOpen(false); setEditUser(null); setFormErrors({}); }}
        title={editUser ? 'Edit User' : 'Add New User'}
        size="xl"
        footer={
          <>
            <Button variant="outline" onClick={() => { setIsAddOpen(false); setEditUser(null); }}>Cancel</Button>
            <Button onClick={handleSave}>{editUser ? 'Update User' : 'Create User'}</Button>
          </>
        }
      >
        <UserForm />
      </Modal>

      {/* View Modal */}
      <Modal isOpen={!!viewUser} onClose={() => setViewUser(null)} title="User Details" size="md">
        {viewUser && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
                {viewUser.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{viewUser.name}</h3>
                <p className="text-sm text-gray-500">{viewUser.email}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  {getRoleBadge(viewUser.role)}
                  <Badge variant={viewUser.status === 'active' ? 'success' : 'danger'} size="sm" className="capitalize">{viewUser.status}</Badge>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Phone', value: viewUser.phone || '—' },
                { label: 'Joined', value: viewUser.createdAt },
                { label: 'Last Login', value: viewUser.lastLogin || 'Never' },
                { label: 'Address', value: viewUser.address || '—' },
              ].map(item => (
                <div key={item.label} className="p-3 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                  <p className="text-xs text-gray-400 mb-0.5">{item.label}</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirm */}
      <ConfirmModal
        isOpen={!!deleteId} onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && handleDelete(deleteId)}
        title="Delete User"
        message="Are you sure you want to delete this user? This action cannot be undone."
        confirmText="Delete User" type="danger"
      />
    </AdminLayout>
  );
};
