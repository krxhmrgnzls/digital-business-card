import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { ArrowLeft } from 'lucide-react';
import AdminLayout from '@/components/layout/AdminLayout';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import BusinessCardForm from '@/components/digital-business-card-form';
import BusinessCardPreview from '@/components/digital-business-card-preview';
import { BusinessCard, BusinessCardFormData } from '@/types/business-card';
import { getCardById, updateCard } from '@/services/mock-digital-business-card.service';

export default function EditBusinessCardPage() {
  const router = useRouter();
  const { id } = router.query;
  const [card, setCard] = useState<BusinessCard | null>(null);
  const [loading, setLoading] = useState(true);
  const [previewData, setPreviewData] = useState<BusinessCardFormData | null>(null);

  useEffect(() => {
    if (!id || typeof id !== 'string') return;
    const found = getCardById(id);
    if (found) setCard(found);
    setLoading(false);
  }, [id]);

  const handleSubmit = (data: BusinessCardFormData) => {
    if (!id || typeof id !== 'string') return;
    updateCard(id, data);
    router.push('/digital-business-cards');
  };

  if (loading) {
    return (
      <AdminLayout title="Edit Business Card">
        <div className="flex items-center justify-center h-64">
          <p className="text-[#6B7280]">Loading...</p>
        </div>
      </AdminLayout>
    );
  }

  if (!card) {
    return (
      <AdminLayout title="Card Not Found">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-lg border border-[#E5E7EB] p-8 text-center">
            <p className="text-[#4B5563] mb-4">Business card not found.</p>
            <Button onClick={() => router.push('/digital-business-cards')}>Back to Cards</Button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  const initialData: BusinessCardFormData = {
    cardName: card.cardName,
    displayName: card.displayName,
    jobTitle: card.jobTitle,
    company: card.company,
    email: card.email,
    phone: card.phone,
    address: card.address,
    shortBio: card.shortBio,
    socialLinks: card.socialLinks,
    profileImageUrl: card.profileImageUrl,
    theme: card.theme,
  };

  return (
    <AdminLayout title="Edit Business Card">
      <div className="max-w-3xl mx-auto space-y-5">
        <Button variant="ghost" size="sm" onClick={() => router.push('/digital-business-cards')}>
          <ArrowLeft size={14} className="mr-1" /> Back to Cards
        </Button>

        <div className="bg-white rounded-lg border border-[#E5E7EB] p-6 md:p-8">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-[#111827]">Edit Card</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">
              Update the details for &quot;{card.cardName}&quot;
            </p>
          </div>

          <BusinessCardForm
            initialData={initialData}
            onSubmit={handleSubmit}
            onCancel={() => router.push('/digital-business-cards')}
            onPreview={(data) => setPreviewData(data)}
            isEdit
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
