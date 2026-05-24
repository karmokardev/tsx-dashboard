import React, { useState } from 'react';
import { Code, Copy, Check, Zap, Lock, Package, ShoppingCart, Users } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { cn } from '../../utils/cn';

const endpoints = [
  {
    group: 'Authentication',
    icon: Lock,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50 dark:bg-indigo-900/20',
    items: [
      { method: 'POST', path: '/api/auth/login', desc: 'Login with email and password', auth: false },
      { method: 'POST', path: '/api/auth/register', desc: 'Register a new user', auth: false },
      { method: 'POST', path: '/api/auth/logout', desc: 'Logout and invalidate token', auth: true },
      { method: 'GET', path: '/api/auth/user', desc: 'Get authenticated user details', auth: true },
      { method: 'POST', path: '/api/auth/forgot-password', desc: 'Request password reset link', auth: false },
    ]
  },
  {
    group: 'Users',
    icon: Users,
    color: 'text-purple-600',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
    items: [
      { method: 'GET', path: '/api/users', desc: 'List all users with pagination', auth: true },
      { method: 'GET', path: '/api/users/{id}', desc: 'Get a specific user', auth: true },
      { method: 'POST', path: '/api/users', desc: 'Create a new user', auth: true },
      { method: 'PUT', path: '/api/users/{id}', desc: 'Update user details', auth: true },
      { method: 'DELETE', path: '/api/users/{id}', desc: 'Delete a user (soft delete)', auth: true },
      { method: 'PATCH', path: '/api/users/{id}/status', desc: 'Toggle user status', auth: true },
    ]
  },
  {
    group: 'Products',
    icon: Package,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    items: [
      { method: 'GET', path: '/api/products', desc: 'List all products with filters', auth: false },
      { method: 'GET', path: '/api/products/{id}', desc: 'Get product details', auth: false },
      { method: 'GET', path: '/api/products/featured', desc: 'Get featured products', auth: false },
      { method: 'POST', path: '/api/products', desc: 'Create a new product', auth: true },
      { method: 'PUT', path: '/api/products/{id}', desc: 'Update product details', auth: true },
      { method: 'DELETE', path: '/api/products/{id}', desc: 'Delete a product', auth: true },
      { method: 'PATCH', path: '/api/products/{id}/toggle-featured', desc: 'Toggle featured status', auth: true },
    ]
  },
  {
    group: 'Orders',
    icon: ShoppingCart,
    color: 'text-amber-600',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    items: [
      { method: 'GET', path: '/api/orders', desc: 'List all orders with filters', auth: true },
      { method: 'GET', path: '/api/orders/{id}', desc: 'Get order details', auth: true },
      { method: 'POST', path: '/api/orders', desc: 'Create a new order', auth: true },
      { method: 'PATCH', path: '/api/orders/{id}/status', desc: 'Update order status', auth: true },
      { method: 'PATCH', path: '/api/orders/{id}/payment', desc: 'Update payment status', auth: true },
      { method: 'GET', path: '/api/orders/{id}/invoice', desc: 'Get invoice data', auth: true },
    ]
  },
];

const methodColors: Record<string, string> = {
  GET: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  POST: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  PUT: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  PATCH: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  DELETE: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

const sampleRequest = `// Authentication
const response = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'user@example.com', password: 'secret' })
});
const { token, user } = await response.json();

// Authenticated Request
const products = await fetch('/api/products', {
  headers: {
    'Authorization': \`Bearer \${token}\`,
    'Accept': 'application/json'
  }
});`;

const sampleResponse = `{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI...",
    "user": {
      "id": 1,
      "name": "James Morrison",
      "email": "james@adminpro.io",
      "role": "super_admin"
    }
  },
  "message": "Login successful"
}`;

export const ApiDocsPage: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [activeGroup, setActiveGroup] = useState('Authentication');

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <AdminLayout title="API Documentation" breadcrumbs={[{ label: 'Home' }, { label: 'API Docs' }]}>
      <div className="max-w-5xl mx-auto">
        {/* Hero */}
        <div className="mb-6 p-6 bg-gradient-to-r from-indigo-600 to-purple-700 rounded-2xl text-white">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold">AdminPro REST API</h2>
              <p className="text-indigo-200 text-sm">v1.0.0 — Secured with Laravel Sanctum</p>
            </div>
          </div>
          <p className="text-indigo-100 text-sm">
            All API endpoints require a Bearer token in the Authorization header (except public routes).
            Use <code className="bg-white/10 px-1.5 py-0.5 rounded text-xs font-mono">/api/auth/login</code> to obtain your token.
          </p>
          <div className="flex gap-3 mt-3">
            <div className="flex items-center gap-1.5 text-xs bg-white/10 px-3 py-1.5 rounded-full">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Base URL: https://api.adminpro.io/v1
            </div>
            <div className="flex items-center gap-1.5 text-xs bg-white/10 px-3 py-1.5 rounded-full">
              <Lock className="w-3 h-3" />
              JWT Bearer Token Auth
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
          {/* Sidebar */}
          <Card padding="sm" className="lg:sticky top-20 h-fit">
            <p className="text-xs font-semibold text-gray-400 uppercase mb-3">Endpoints</p>
            <nav className="space-y-1">
              {endpoints.map(ep => (
                <button
                  key={ep.group}
                  onClick={() => setActiveGroup(ep.group)}
                  className={cn(
                    'w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left',
                    activeGroup === ep.group
                      ? 'bg-indigo-600 text-white'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                  )}
                >
                  <ep.icon className="w-4 h-4" />
                  {ep.group}
                </button>
              ))}
            </nav>
          </Card>

          {/* Content */}
          <div className="lg:col-span-3 space-y-5">
            {endpoints.filter(ep => ep.group === activeGroup).map(ep => (
              <Card key={ep.group}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center', ep.bg)}>
                    <ep.icon className={cn('w-5 h-5', ep.color)} />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">{ep.group} API</h3>
                </div>
                <div className="space-y-2">
                  {ep.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/30 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors">
                      <span className={cn('px-2 py-0.5 text-xs font-mono font-bold rounded w-14 text-center flex-shrink-0', methodColors[item.method])}>
                        {item.method}
                      </span>
                      <code className="text-sm font-mono text-indigo-600 dark:text-indigo-400 flex-1">{item.path}</code>
                      <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">{item.desc}</span>
                      {item.auth && <Badge variant="warning" size="sm"><Lock className="w-2.5 h-2.5 mr-0.5 inline" />Auth</Badge>}
                    </div>
                  ))}
                </div>
              </Card>
            ))}

            {/* Code Examples */}
            <Card>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Code className="w-5 h-5 text-indigo-600" /> Code Examples
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: 'Request Example', code: sampleRequest, key: 'request' },
                  { title: 'Response Format', code: sampleResponse, key: 'response' },
                ].map(example => (
                  <div key={example.key}>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs font-semibold text-gray-500 uppercase">{example.title}</p>
                      <button
                        onClick={() => copyToClipboard(example.code, example.key)}
                        className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                      >
                        {copied === example.key ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied === example.key ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                    <pre className="bg-gray-900 dark:bg-gray-950 text-gray-100 text-xs rounded-xl p-4 overflow-x-auto whitespace-pre-wrap leading-relaxed font-mono border border-gray-700">
                      {example.code}
                    </pre>
                  </div>
                ))}
              </div>
            </Card>

            {/* Auth Info */}
            <Card className="border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-900/10">
              <h3 className="font-semibold text-indigo-900 dark:text-indigo-200 mb-3 flex items-center gap-2">
                <Lock className="w-4 h-4" /> Authentication
              </h3>
              <div className="space-y-2 text-sm text-indigo-700 dark:text-indigo-300">
                <p>All protected endpoints require a Bearer token in the Authorization header:</p>
                <code className="block bg-indigo-100 dark:bg-indigo-900/30 px-3 py-2 rounded-lg font-mono text-xs">
                  Authorization: Bearer {'<your-sanctum-token>'}
                </code>
                <p className="text-xs text-indigo-600/70 dark:text-indigo-400/70">
                  Tokens expire after 24 hours. Use the refresh endpoint to get a new token.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
