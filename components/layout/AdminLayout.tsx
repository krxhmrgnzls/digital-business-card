import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  LayoutDashboard,
  Users,
  FileStack,
  CheckSquare,
  Paintbrush,
  List,
  FileText,
  Code,
  BookOpen,
  ClipboardList,
  UserCircle,
  Settings,
  Scale,
  CreditCard,
  ChevronDown,
  Menu,
  X,
  User,
} from 'lucide-react';

// ---- Sidebar navigation structure matching FilPass ----
interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  hasSubmenu?: boolean;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const navSections: NavSection[] = [
  {
    title: '',
    items: [
      { label: 'Dashboard', href: '/', icon: <LayoutDashboard size={18} /> },
    ],
  },
  {
    title: 'COMPANY',
    items: [
      { label: 'Recipient', href: '#recipient', icon: <Users size={18} /> },
      { label: 'Business Cards', href: '/digital-business-cards', icon: <CreditCard size={18} /> },
    ],
  },
  {
    title: 'ISSUANCE',
    items: [
      { label: 'Batch Issuance', href: '#batch', icon: <FileStack size={18} />, hasSubmenu: true },
      { label: 'Approval', href: '#approval', icon: <CheckSquare size={18} /> },
    ],
  },
  {
    title: 'TEMPLATE',
    items: [
      { label: 'Design', href: '#design', icon: <Paintbrush size={18} /> },
    ],
  },
  {
    title: 'WORKFLOW',
    items: [
      { label: 'List', href: '#list', icon: <List size={18} /> },
      { label: 'Applications', href: '#applications', icon: <FileText size={18} /> },
    ],
  },
  {
    title: 'DEVELOPER',
    items: [
      { label: 'API', href: '#api', icon: <Code size={18} /> },
      { label: 'Documentation', href: '#docs', icon: <BookOpen size={18} /> },
    ],
  },
  {
    title: 'ACCOUNT',
    items: [
      { label: 'Audit Log', href: '#audit', icon: <ClipboardList size={18} />, hasSubmenu: true },
      { label: 'Accounts', href: '#accounts', icon: <UserCircle size={18} /> },
      { label: 'Settings', href: '#settings', icon: <Settings size={18} />, hasSubmenu: true },
      { label: 'Legal', href: '#legal', icon: <Scale size={18} /> },
    ],
  },
];

interface AdminLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export default function AdminLayout({ children, title }: AdminLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  const isActive = (href: string) => {
    if (href === '/') return router.pathname === '/';
    if (href.startsWith('#')) return false;
    return router.pathname.startsWith(href);
  };

  const sidebarContent = (
    <>
      {/* Logo area */}
      <div className="h-14 flex items-center justify-between px-4 border-b border-[#E5E7EB] shrink-0">
        <span
          className="text-xl tracking-tight text-[#2D3282]"
          style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}
        >
          FilPass
        </span>
        {/* Desktop hamburger */}
        <button className="hidden lg:flex p-1 text-[#6B7280] hover:text-[#111827] rounded">
          <Menu size={20} />
        </button>
        {/* Mobile close */}
        <button
          className="lg:hidden p-1 text-[#6B7280] hover:text-[#111827] rounded"
          onClick={() => setMobileOpen(false)}
        >
          <X size={20} />
        </button>
      </div>

      {/* Nav sections */}
      <nav className="flex-1 overflow-y-auto py-2">
        {navSections.map((section, sIdx) => (
          <div key={sIdx} className={section.title ? 'mt-3' : ''}>
            {/* Section header */}
            {section.title && (
              <div className="px-4 pt-1 pb-2 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">
                {section.title}
              </div>
            )}

            {/* Items */}
            {section.items.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-2 text-[13px] font-semibold transition-colors duration-100
                    ${active
                      ? 'bg-[#2D3282] text-white'
                      : 'text-[#374151] hover:bg-[#F3F4F6]'
                    }
                  `}
                >
                  <span className={`shrink-0 ${active ? 'text-white' : 'text-[#6B7280]'}`}>
                    {item.icon}
                  </span>
                  <span className="flex-1">{item.label}</span>
                  {item.hasSubmenu && (
                    <ChevronDown size={14} className={active ? 'text-white/70' : 'text-[#9CA3AF]'} />
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </>
  );

  return (
    <div className="min-h-screen bg-[#F7F7F8] flex">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-[#111827]/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-[200px] bg-white border-r border-[#E5E7EB] flex flex-col
          transition-transform duration-200
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {sidebarContent}
      </aside>

      {/* Main area */}
      <main className="flex-1 flex flex-col min-h-screen min-w-0">
        {/* Top bar */}
        <header className="h-14 bg-white border-b border-[#E5E7EB] flex items-center justify-between px-4 lg:px-6 shrink-0">
          <div className="flex items-center gap-3">
            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] rounded"
            >
              <Menu size={20} />
            </button>
            <h1
              className="text-base font-semibold text-[#111827]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {title || 'Dashboard'}
            </h1>
          </div>

          {/* Right side - profile icon */}
          <div className="flex items-center">
            <button className="p-1.5 text-[#6B7280] hover:text-[#111827] rounded">
              <User size={20} />
            </button>
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 p-4 lg:p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
