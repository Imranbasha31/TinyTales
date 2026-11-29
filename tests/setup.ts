import React from 'react';
import { beforeAll, afterAll, vi } from 'vitest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoServer: any;

beforeAll(async () => {
  // Set test environment variables
  process.env.NODE_ENV = 'test';
  process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/tinytales_test';
  process.env.AUTH_SECRET = 'test-secret-key-for-testing-only-min-32-chars-long';
  process.env.NEXTAUTH_URL = 'http://localhost:3000';
  process.env.RAZORPAY_KEY_ID = 'rzp_test_xxx';
  process.env.RAZORPAY_KEY_SECRET = 'test_secret';
  process.env.RAZORPAY_WEBHOOK_SECRET = 'whsec_test';
  process.env.NEXT_PUBLIC_APP_URL = 'http://localhost:3000';

  // Start MongoDB memory server
  const { MongoMemoryServer } = await import('mongodb-memory-server');
  const mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  process.env.MONGODB_URI = uri;

  // Connect to database
  await mongoose.connect(uri);
  
  // Store reference for cleanup
  (global as any).__MONGO_SERVER__ = mongoServer;
});

afterAll(async () => {
  await mongoose.disconnect();
  const mongoServer = (global as any).__MONGO_SERVER__;
  if (mongoServer) {
    await mongoServer.stop();
  }
});

// Mock Next.js modules
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock('next-auth/react', () => ({
  useSession: () => ({
    data: null,
    status: 'unauthenticated',
  }),
  signIn: vi.fn(),
  signOut: vi.fn(),
}));

// Mock next-auth
vi.mock('next-auth', () => ({
  getServerSession: vi.fn(),
}));

// Mock next/image
vi.mock('next/image', () => ({
  default: ({ src, alt, ...props }: any) =>
    React.createElement('img', { src, alt, ...props }),
}));

// Mock framer-motion
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => React.createElement('div', props, children),
    span: ({ children, ...props }: any) => React.createElement('span', props, children),
    button: ({ children, ...props }: any) => React.createElement('button', props, children),
  },
  AnimatePresence: ({ children }: any) => React.createElement(React.Fragment, null, children),
}));

// Mock lucide-react
vi.mock('lucide-react', () => {
  const icon = (testId: string) => () => React.createElement('svg', { 'data-testid': testId });
  const icons = {
    Heart: icon('heart'),
    Star: icon('star'),
    Plus: icon('plus'),
    Minus: icon('minus'),
    X: icon('x'),
    ChevronLeft: icon('chevron-left'),
    ChevronRight: icon('chevron-right'),
    ChevronDown: icon('chevron-down'),
    Menu: icon('menu'),
    Search: icon('search'),
    User: icon('user'),
    ShoppingBag: icon('shopping-bag'),
    Truck: icon('truck'),
    CreditCard: icon('credit-card'),
    Shield: icon('shield'),
    CheckCircle: icon('check-circle'),
    XCircle: icon('x-circle'),
    AlertCircle: icon('alert-circle'),
    Info: icon('info'),
    Eye: icon('eye'),
    EyeOff: icon('eye-off'),
    Loader2: icon('loader'),
    MapPin: icon('map-pin'),
    Phone: icon('phone'),
    Mail: icon('mail'),
    Settings: icon('settings'),
    LayoutDashboard: icon('layout-dashboard'),
    Package: icon('package'),
    Users: icon('users'),
    DollarSign: icon('dollar-sign'),
    TrendingUp: icon('trending-up'),
    AlertTriangle: icon('alert-triangle'),
    MoreVertical: icon('more-vertical'),
    Download: icon('download'),
    Edit: icon('edit'),
    Trash2: icon('trash-2'),
    LogOut: icon('log-out'),
    Bell: icon('bell'),
    Image: icon('image'),
  };
  return icons;
});

// Mock next-cloudinary
vi.mock('next-cloudinary', () => ({
  CldImage: ({ src, ...props }: any) => React.createElement('img', { src, ...props }),
}));

// Mock @radix-ui/react-slot
vi.mock('@radix-ui/react-slot', () => ({
  Slot: ({ children }: any) => React.createElement(React.Fragment, null, children),
}));

// Suppress console errors in tests
const originalError = console.error;
beforeAll(() => {
  console.error = (...args) => {
    if (args[0]?.includes?.('Warning: ReactDOM.render is no longer supported')) return;
    if (args[0]?.includes?.('act(...)')) return;
    originalError.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
});