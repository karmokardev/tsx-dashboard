export type Role = 'super_admin' | 'admin' | 'staff';
export type UserStatus = 'active' | 'inactive';
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentStatus = 'paid' | 'unpaid' | 'refunded';
export type ProductStatus = 'active' | 'inactive' | 'draft';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  role: Role;
  status: UserStatus;
  avatar?: string;
  createdAt: string;
  lastLogin?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  status: 'active' | 'inactive';
  parentId?: string;
  productCount: number;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  price: number;
  discountPrice?: number;
  sku: string;
  stock: number;
  description: string;
  thumbnail: string;
  gallery: string[];
  status: ProductStatus;
  featured: boolean;
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  userName: string;
  userEmail: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  shippingAddress: string;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  module: string;
  details: string;
  createdAt: string;
}

export interface MediaFile {
  id: string;
  name: string;
  url: string;
  size: number;
  type: string;
  uploadedAt: string;
}

export interface Settings {
  siteName: string;
  siteEmail: string;
  phone: string;
  address: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  smtpHost: string;
  smtpPort: string;
  smtpUser: string;
  smtpPass: string;
  smtpEncryption: string;
  facebook: string;
  twitter: string;
  instagram: string;
  youtube: string;
}

export interface DashboardStats {
  totalUsers: number;
  totalOrders: number;
  totalProducts: number;
  totalRevenue: number;
  userGrowth: number;
  orderGrowth: number;
  productGrowth: number;
  revenueGrowth: number;
}

export interface MonthlySales {
  month: string;
  revenue: number;
  orders: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}

export type SortDirection = 'asc' | 'desc';
export type ThemeMode = 'light' | 'dark';
