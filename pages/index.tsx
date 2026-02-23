import React from 'react';
import { useRouter } from 'next/router';
import { CreditCard, ArrowRight } from 'lucide-react';
import AdminLayout from '@/components/layout/AdminLayout';

export default function HomePage() {
  const router = useRouter();

  return (
    <AdminLayout title="Dashboard">
      <div className="max-w-5xl">
        <h2
          className="text-xl font-bold text-[#111827]"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Dashboard
        </h2>

        {/* Summary cards like FilPass dashboard */}
        <p className="text-sm font-semibold text-[#111827] mt-6 mb-3">Summary</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            className="bg-white rounded-lg border border-[#E5E7EB] p-5 hover:shadow-md transition-shadow cursor-pointer group"
            onClick={() => router.push('/digital-business-cards')}
          >
            <div className="flex items-center gap-2 mb-3">
              <CreditCard size={18} className="text-[#2D3282]" />
              <h3
                className="font-semibold text-[#111827] text-sm"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Business Cards
              </h3>
            </div>
            <p className="text-2xl font-bold text-[#111827]">0</p>
            <div className="flex items-center gap-1 mt-3 text-xs font-medium text-[#2D3282] group-hover:gap-2 transition-all">
              Manage Cards <ArrowRight size={12} />
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
