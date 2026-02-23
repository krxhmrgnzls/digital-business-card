import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { ArrowLeft } from 'lucide-react';
import AdminLayout from '@/components/layout/AdminLayout';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import BusinessCardForm from '@/components/digital-business-card-form';
import BusinessCardPreview from '@/components/digital-business-card-preview';
import { BusinessCardFormData } from '@/types/business-card';
import { createCard } from '@/services/mock-digital-business-card.service';

export default function CreateBusinessCardPage() {
  const router = useRouter();
  const [previewData, setPreviewData] = useState<BusinessCardFormData | null>(null);

  const handleSubmit = (data: BusinessCardFormData) => {
    createCard(data);
    router.push('/digital-business-cards');
  };

  return (
    <AdminLayout title="Create Business Card">
      <div className="max-w-3xl mx-auto space-y-5">
        <Button variant="ghost" size="sm" onClick={() => router.push('/digital-business-cards')}>
          <ArrowLeft size={14} className="mr-1" /> Back to Cards
        </Button>

        <div className="bg-white rounded-lg border border-[#E5E7EB] p-6 md:p-8">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-[#111827]">Create New Card</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">Fill in the details below to create a new digital business card.</p>
          </div>

          <BusinessCardForm
            onSubmit={handleSubmit}
            onCancel={() => router.push('/digital-business-cards')}
            onPreview={(data) => setPreviewData(data)}
          />
        </div>
      </div>

      <Modal isOpen={!!previewData} onClose={() => setPreviewData(null)} title="Card Preview" size="sm">
        <div className="p-5 bg-[#F9FAFB]">
          {previewData && <BusinessCardPreview card={previewData} />}
        </div>
      </Modal>
    </AdminLayout>
  );
}
