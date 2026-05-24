import type {
  User, Category, Product, Order, ActivityLog, MediaFile,
  Settings, MonthlySales, DashboardStats
} from '../types';

export const mockUsers: User[] = [
  { id: '1', name: 'James Morrison', email: 'james@adminpro.io', phone: '+1-555-0101', address: '123 Main St, New York, NY', role: 'super_admin', status: 'active', createdAt: '2024-01-15', lastLogin: '2025-01-10' },
  { id: '2', name: 'Sarah Williams', email: 'sarah@adminpro.io', phone: '+1-555-0102', address: '456 Oak Ave, Los Angeles, CA', role: 'admin', status: 'active', createdAt: '2024-02-20', lastLogin: '2025-01-09' },
  { id: '3', name: 'Michael Chen', email: 'michael@adminpro.io', phone: '+1-555-0103', address: '789 Pine Rd, Chicago, IL', role: 'staff', status: 'active', createdAt: '2024-03-10', lastLogin: '2025-01-08' },
  { id: '4', name: 'Emily Johnson', email: 'emily@adminpro.io', phone: '+1-555-0104', address: '321 Elm St, Houston, TX', role: 'staff', status: 'inactive', createdAt: '2024-04-05', lastLogin: '2024-12-15' },
  { id: '5', name: 'David Brown', email: 'david@adminpro.io', phone: '+1-555-0105', address: '654 Maple Dr, Phoenix, AZ', role: 'admin', status: 'active', createdAt: '2024-05-12', lastLogin: '2025-01-07' },
  { id: '6', name: 'Jessica Davis', email: 'jessica@adminpro.io', phone: '+1-555-0106', address: '987 Cedar Ln, Philadelphia, PA', role: 'staff', status: 'active', createdAt: '2024-06-18', lastLogin: '2025-01-06' },
  { id: '7', name: 'Robert Wilson', email: 'robert@adminpro.io', phone: '+1-555-0107', address: '147 Birch Blvd, San Antonio, TX', role: 'staff', status: 'active', createdAt: '2024-07-22', lastLogin: '2025-01-05' },
  { id: '8', name: 'Linda Martinez', email: 'linda@adminpro.io', phone: '+1-555-0108', address: '258 Walnut Way, San Diego, CA', role: 'staff', status: 'inactive', createdAt: '2024-08-14', lastLogin: '2024-11-20' },
  { id: '9', name: 'Thomas Anderson', email: 'thomas@adminpro.io', phone: '+1-555-0109', address: '369 Spruce Ct, Dallas, TX', role: 'admin', status: 'active', createdAt: '2024-09-03', lastLogin: '2025-01-04' },
  { id: '10', name: 'Patricia Taylor', email: 'patricia@adminpro.io', phone: '+1-555-0110', address: '741 Aspen Ave, San Jose, CA', role: 'staff', status: 'active', createdAt: '2024-10-11', lastLogin: '2025-01-03' },
  { id: '11', name: 'Christopher Lee', email: 'chris@adminpro.io', phone: '+1-555-0111', address: '852 Poplar St, Austin, TX', role: 'staff', status: 'active', createdAt: '2024-11-07', lastLogin: '2025-01-02' },
  { id: '12', name: 'Nancy White', email: 'nancy@adminpro.io', phone: '+1-555-0112', address: '963 Willow Rd, Jacksonville, FL', role: 'staff', status: 'inactive', createdAt: '2024-12-01', lastLogin: '2024-12-30' },
];

export const mockCategories: Category[] = [
  { id: '1', name: 'Electronics', slug: 'electronics', icon: '💻', status: 'active', productCount: 45, createdAt: '2024-01-10' },
  { id: '2', name: 'Clothing', slug: 'clothing', icon: '👗', status: 'active', productCount: 120, createdAt: '2024-01-15' },
  { id: '3', name: 'Home & Garden', slug: 'home-garden', icon: '🏠', status: 'active', productCount: 78, createdAt: '2024-02-01' },
  { id: '4', name: 'Sports', slug: 'sports', icon: '⚽', status: 'active', productCount: 55, createdAt: '2024-02-10' },
  { id: '5', name: 'Books', slug: 'books', icon: '📚', status: 'active', productCount: 230, createdAt: '2024-02-20' },
  { id: '6', name: 'Smartphones', slug: 'smartphones', icon: '📱', status: 'active', parentId: '1', productCount: 25, createdAt: '2024-03-01' },
  { id: '7', name: 'Laptops', slug: 'laptops', icon: '💻', status: 'inactive', parentId: '1', productCount: 12, createdAt: '2024-03-10' },
  { id: '8', name: 'Men\'s Wear', slug: 'mens-wear', icon: '👔', status: 'active', parentId: '2', productCount: 60, createdAt: '2024-03-15' },
  { id: '9', name: 'Women\'s Wear', slug: 'womens-wear', icon: '👗', status: 'active', parentId: '2', productCount: 60, createdAt: '2024-03-20' },
  { id: '10', name: 'Furniture', slug: 'furniture', icon: '🛋️', status: 'active', parentId: '3', productCount: 35, createdAt: '2024-04-01' },
];

export const mockProducts: Product[] = [
  { id: '1', name: 'iPhone 15 Pro Max', slug: 'iphone-15-pro-max', categoryId: '6', price: 1199.99, discountPrice: 1099.99, sku: 'APL-IP15PM', stock: 50, description: 'The latest Apple flagship smartphone with titanium design and advanced camera system.', thumbnail: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop', gallery: [], status: 'active', featured: true, createdAt: '2024-09-15' },
  { id: '2', name: 'MacBook Pro 14"', slug: 'macbook-pro-14', categoryId: '7', price: 1999.99, discountPrice: 1849.99, sku: 'APL-MBP14', stock: 25, description: 'Powerful laptop with M3 Pro chip, stunning Liquid Retina XDR display.', thumbnail: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop', gallery: [], status: 'active', featured: true, createdAt: '2024-08-20' },
  { id: '3', name: 'Nike Air Max 270', slug: 'nike-air-max-270', categoryId: '4', price: 149.99, discountPrice: 119.99, sku: 'NKE-AM270', stock: 200, description: 'Max cushioning meets lightweight design in this versatile lifestyle shoe.', thumbnail: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop', gallery: [], status: 'active', featured: false, createdAt: '2024-07-10' },
  { id: '4', name: 'Samsung 4K Smart TV 55"', slug: 'samsung-4k-smart-tv-55', categoryId: '1', price: 799.99, discountPrice: 649.99, sku: 'SAM-TV55', stock: 30, description: 'Crystal clear 4K UHD display with smart TV capabilities and Tizen OS.', thumbnail: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=300&h=300&fit=crop', gallery: [], status: 'active', featured: true, createdAt: '2024-06-05' },
  { id: '5', name: 'Levi\'s 501 Jeans', slug: 'levis-501-jeans', categoryId: '8', price: 79.99, discountPrice: 59.99, sku: 'LEV-501', stock: 350, description: 'Classic straight-leg jeans with iconic Levi\'s 501 fit and heritage style.', thumbnail: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop', gallery: [], status: 'active', featured: false, createdAt: '2024-05-15' },
  { id: '6', name: 'Sony WH-1000XM5', slug: 'sony-wh-1000xm5', categoryId: '1', price: 399.99, discountPrice: 349.99, sku: 'SNY-WH1000XM5', stock: 75, description: 'Industry-leading noise canceling headphones with exceptional sound quality.', thumbnail: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop', gallery: [], status: 'active', featured: true, createdAt: '2024-04-20' },
  { id: '7', name: 'Wooden Dining Table', slug: 'wooden-dining-table', categoryId: '10', price: 599.99, sku: 'FRN-WDT01', stock: 15, description: 'Solid oak dining table perfect for family gatherings, seats 6 comfortably.', thumbnail: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop', gallery: [], status: 'active', featured: false, createdAt: '2024-03-25' },
  { id: '8', name: 'The Great Gatsby', slug: 'the-great-gatsby', categoryId: '5', price: 14.99, discountPrice: 9.99, sku: 'BK-TGG01', stock: 500, description: 'F. Scott Fitzgerald\'s classic novel of the Jazz Age and the American Dream.', thumbnail: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=300&fit=crop', gallery: [], status: 'active', featured: false, createdAt: '2024-02-14' },
  { id: '9', name: 'Yoga Mat Premium', slug: 'yoga-mat-premium', categoryId: '4', price: 89.99, discountPrice: 69.99, sku: 'SPT-YMP01', stock: 120, description: 'Non-slip premium yoga mat with alignment lines, ideal for all yoga types.', thumbnail: 'https://images.unsplash.com/photo-1601925228843-a4d1d0f41a64?w=300&h=300&fit=crop', gallery: [], status: 'active', featured: false, createdAt: '2024-01-30' },
  { id: '10', name: 'Summer Floral Dress', slug: 'summer-floral-dress', categoryId: '9', price: 59.99, discountPrice: 44.99, sku: 'CLT-SFD01', stock: 180, description: 'Light and breezy floral dress perfect for summer outings and occasions.', thumbnail: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=300&h=300&fit=crop', gallery: [], status: 'draft', featured: false, createdAt: '2024-01-10' },
  { id: '11', name: 'Garden Tool Set', slug: 'garden-tool-set', categoryId: '3', price: 49.99, sku: 'HGR-GTS01', stock: 90, description: 'Complete 12-piece garden tool set with ergonomic handles for easy use.', thumbnail: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=300&fit=crop', gallery: [], status: 'inactive', featured: false, createdAt: '2023-12-20' },
  { id: '12', name: 'Samsung Galaxy S24', slug: 'samsung-galaxy-s24', categoryId: '6', price: 899.99, discountPrice: 799.99, sku: 'SAM-GS24', stock: 65, description: 'Galaxy AI phone with exceptional camera capabilities and all-day battery life.', thumbnail: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&h=300&fit=crop', gallery: [], status: 'active', featured: true, createdAt: '2024-01-25' },
];

export const mockOrders: Order[] = [
  { id: '1', orderNumber: 'ORD-2025-001', userId: '3', userName: 'Michael Chen', userEmail: 'michael@adminpro.io', items: [{ productId: '1', productName: 'iPhone 15 Pro Max', quantity: 1, price: 1099.99 }, { productId: '6', productName: 'Sony WH-1000XM5', quantity: 1, price: 349.99 }], total: 1449.98, status: 'delivered', paymentStatus: 'paid', shippingAddress: '789 Pine Rd, Chicago, IL', createdAt: '2025-01-02', updatedAt: '2025-01-07' },
  { id: '2', orderNumber: 'ORD-2025-002', userId: '5', userName: 'David Brown', userEmail: 'david@adminpro.io', items: [{ productId: '2', productName: 'MacBook Pro 14"', quantity: 1, price: 1849.99 }], total: 1849.99, status: 'processing', paymentStatus: 'paid', shippingAddress: '654 Maple Dr, Phoenix, AZ', createdAt: '2025-01-04', updatedAt: '2025-01-05' },
  { id: '3', orderNumber: 'ORD-2025-003', userId: '6', userName: 'Jessica Davis', userEmail: 'jessica@adminpro.io', items: [{ productId: '3', productName: 'Nike Air Max 270', quantity: 2, price: 239.98 }, { productId: '9', productName: 'Yoga Mat Premium', quantity: 1, price: 69.99 }], total: 309.97, status: 'shipped', paymentStatus: 'paid', shippingAddress: '987 Cedar Ln, Philadelphia, PA', createdAt: '2025-01-05', updatedAt: '2025-01-06' },
  { id: '4', orderNumber: 'ORD-2025-004', userId: '7', userName: 'Robert Wilson', userEmail: 'robert@adminpro.io', items: [{ productId: '4', productName: 'Samsung 4K Smart TV 55"', quantity: 1, price: 649.99 }], total: 649.99, status: 'pending', paymentStatus: 'unpaid', shippingAddress: '147 Birch Blvd, San Antonio, TX', createdAt: '2025-01-06', updatedAt: '2025-01-06' },
  { id: '5', orderNumber: 'ORD-2025-005', userId: '10', userName: 'Patricia Taylor', userEmail: 'patricia@adminpro.io', items: [{ productId: '5', productName: 'Levi\'s 501 Jeans', quantity: 3, price: 179.97 }, { productId: '10', productName: 'Summer Floral Dress', quantity: 2, price: 89.98 }], total: 269.95, status: 'delivered', paymentStatus: 'paid', shippingAddress: '741 Aspen Ave, San Jose, CA', createdAt: '2025-01-01', updatedAt: '2025-01-05' },
  { id: '6', orderNumber: 'ORD-2025-006', userId: '11', userName: 'Christopher Lee', userEmail: 'chris@adminpro.io', items: [{ productId: '7', productName: 'Wooden Dining Table', quantity: 1, price: 599.99 }], total: 599.99, status: 'processing', paymentStatus: 'paid', shippingAddress: '852 Poplar St, Austin, TX', createdAt: '2025-01-07', updatedAt: '2025-01-07' },
  { id: '7', orderNumber: 'ORD-2025-007', userId: '4', userName: 'Emily Johnson', userEmail: 'emily@adminpro.io', items: [{ productId: '8', productName: 'The Great Gatsby', quantity: 5, price: 49.95 }], total: 49.95, status: 'cancelled', paymentStatus: 'refunded', shippingAddress: '321 Elm St, Houston, TX', createdAt: '2025-01-03', updatedAt: '2025-01-04' },
  { id: '8', orderNumber: 'ORD-2025-008', userId: '9', userName: 'Thomas Anderson', userEmail: 'thomas@adminpro.io', items: [{ productId: '12', productName: 'Samsung Galaxy S24', quantity: 2, price: 1599.98 }], total: 1599.98, status: 'shipped', paymentStatus: 'paid', shippingAddress: '369 Spruce Ct, Dallas, TX', createdAt: '2025-01-06', updatedAt: '2025-01-08' },
  { id: '9', orderNumber: 'ORD-2025-009', userId: '2', userName: 'Sarah Williams', userEmail: 'sarah@adminpro.io', items: [{ productId: '11', productName: 'Garden Tool Set', quantity: 1, price: 49.99 }, { productId: '3', productName: 'Nike Air Max 270', quantity: 1, price: 119.99 }], total: 169.98, status: 'delivered', paymentStatus: 'paid', shippingAddress: '456 Oak Ave, Los Angeles, CA', createdAt: '2024-12-28', updatedAt: '2025-01-02' },
  { id: '10', orderNumber: 'ORD-2025-010', userId: '1', userName: 'James Morrison', userEmail: 'james@adminpro.io', items: [{ productId: '6', productName: 'Sony WH-1000XM5', quantity: 1, price: 349.99 }], total: 349.99, status: 'pending', paymentStatus: 'unpaid', shippingAddress: '123 Main St, New York, NY', createdAt: '2025-01-09', updatedAt: '2025-01-09' },
];

export const mockActivityLogs: ActivityLog[] = [
  { id: '1', userId: '1', userName: 'James Morrison', action: 'Created', module: 'Product', details: 'Created new product: iPhone 15 Pro Max', createdAt: '2025-01-10 09:15:00' },
  { id: '2', userId: '2', userName: 'Sarah Williams', action: 'Updated', module: 'Order', details: 'Updated order ORD-2025-001 status to Delivered', createdAt: '2025-01-10 09:30:00' },
  { id: '3', userId: '3', userName: 'Michael Chen', action: 'Deleted', module: 'Category', details: 'Deleted category: Old Electronics', createdAt: '2025-01-10 10:00:00' },
  { id: '4', userId: '5', userName: 'David Brown', action: 'Login', module: 'Auth', details: 'User logged in from 192.168.1.1', createdAt: '2025-01-10 10:15:00' },
  { id: '5', userId: '2', userName: 'Sarah Williams', action: 'Created', module: 'User', details: 'Created new user account: Linda Martinez', createdAt: '2025-01-10 10:45:00' },
  { id: '6', userId: '1', userName: 'James Morrison', action: 'Updated', module: 'Settings', details: 'Updated SMTP configuration settings', createdAt: '2025-01-10 11:00:00' },
  { id: '7', userId: '9', userName: 'Thomas Anderson', action: 'Created', module: 'Order', details: 'New order placed: ORD-2025-010', createdAt: '2025-01-09 14:30:00' },
  { id: '8', userId: '6', userName: 'Jessica Davis', action: 'Updated', module: 'Product', details: 'Updated stock for Samsung Galaxy S24', createdAt: '2025-01-09 15:00:00' },
  { id: '9', userId: '3', userName: 'Michael Chen', action: 'Exported', module: 'Report', details: 'Exported monthly sales report as CSV', createdAt: '2025-01-09 15:30:00' },
  { id: '10', userId: '1', userName: 'James Morrison', action: 'Toggled', module: 'User', details: 'Deactivated user: Nancy White', createdAt: '2025-01-09 16:00:00' },
];

export const mockMediaFiles: MediaFile[] = [
  { id: '1', name: 'iphone-15-hero.jpg', url: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop', size: 245000, type: 'image/jpeg', uploadedAt: '2025-01-10' },
  { id: '2', name: 'macbook-pro-desk.jpg', url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop', size: 312000, type: 'image/jpeg', uploadedAt: '2025-01-09' },
  { id: '3', name: 'nike-airmax-white.jpg', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop', size: 189000, type: 'image/jpeg', uploadedAt: '2025-01-08' },
  { id: '4', name: 'samsung-tv-living.jpg', url: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=300&h=300&fit=crop', size: 420000, type: 'image/jpeg', uploadedAt: '2025-01-07' },
  { id: '5', name: 'levis-jeans-display.jpg', url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop', size: 278000, type: 'image/jpeg', uploadedAt: '2025-01-06' },
  { id: '6', name: 'sony-headphones-studio.jpg', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop', size: 356000, type: 'image/jpeg', uploadedAt: '2025-01-05' },
  { id: '7', name: 'dining-table-oak.jpg', url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop', size: 512000, type: 'image/jpeg', uploadedAt: '2025-01-04' },
  { id: '8', name: 'book-collection.jpg', url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=300&fit=crop', size: 198000, type: 'image/jpeg', uploadedAt: '2025-01-03' },
  { id: '9', name: 'yoga-mat-studio.jpg', url: 'https://images.unsplash.com/photo-1601925228843-a4d1d0f41a64?w=300&h=300&fit=crop', size: 267000, type: 'image/jpeg', uploadedAt: '2025-01-02' },
  { id: '10', name: 'summer-dress-model.jpg', url: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=300&h=300&fit=crop', size: 389000, type: 'image/jpeg', uploadedAt: '2025-01-01' },
  { id: '11', name: 'garden-tools-set.jpg', url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=300&fit=crop', size: 234000, type: 'image/jpeg', uploadedAt: '2024-12-31' },
  { id: '12', name: 'galaxy-s24-display.jpg', url: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&h=300&fit=crop', size: 301000, type: 'image/jpeg', uploadedAt: '2024-12-30' },
];

export const mockSettings: Settings = {
  siteName: 'AdminPro',
  siteEmail: 'admin@adminpro.io',
  phone: '+1-555-0100',
  address: '100 Tech Avenue, San Francisco, CA 94107',
  metaTitle: 'AdminPro — Modern Admin Dashboard',
  metaDescription: 'A comprehensive, scalable admin dashboard built with modern technologies.',
  metaKeywords: 'admin, dashboard, management, analytics, crm',
  smtpHost: 'smtp.mailgun.org',
  smtpPort: '587',
  smtpUser: 'postmaster@adminpro.io',
  smtpPass: '••••••••••••',
  smtpEncryption: 'TLS',
  facebook: 'https://facebook.com/adminpro',
  twitter: 'https://twitter.com/adminpro',
  instagram: 'https://instagram.com/adminpro',
  youtube: 'https://youtube.com/adminpro',
};

export const mockMonthlySales: MonthlySales[] = [
  { month: 'Jan', revenue: 42500, orders: 185 },
  { month: 'Feb', revenue: 38200, orders: 162 },
  { month: 'Mar', revenue: 51800, orders: 223 },
  { month: 'Apr', revenue: 47300, orders: 201 },
  { month: 'May', revenue: 56900, orders: 245 },
  { month: 'Jun', revenue: 63200, orders: 278 },
  { month: 'Jul', revenue: 71500, orders: 312 },
  { month: 'Aug', revenue: 68900, orders: 295 },
  { month: 'Sep', revenue: 74200, orders: 320 },
  { month: 'Oct', revenue: 82100, orders: 357 },
  { month: 'Nov', revenue: 91500, orders: 398 },
  { month: 'Dec', revenue: 105800, orders: 456 },
];

export const mockDashboardStats: DashboardStats = {
  totalUsers: mockUsers.length,
  totalOrders: mockOrders.length,
  totalProducts: mockProducts.length,
  totalRevenue: mockOrders.filter(o => o.paymentStatus === 'paid').reduce((sum, o) => sum + o.total, 0),
  userGrowth: 12.5,
  orderGrowth: 8.3,
  productGrowth: 5.2,
  revenueGrowth: 18.7,
};
