import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import { Plus, Pencil, Eye, Trash2, Search } from 'lucide-react';
import AdminLayout from '@/components/layout/AdminLayout';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import BusinessCardPreview from '@/components/digital-business-card-preview';
import { BusinessCard } from '@/types/business-card';
import { getCards, deleteCard, toggleCardStatus } from '@/services/mock-digital-business-card.service';

export default function DigitalBusinessCardListPage() {
  const router = useRouter();
  const [cards, setCards] = useState<BusinessCard[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [previewCard, setPreviewCard] = useState<BusinessCard | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const loadCards = useCallback(() => {
    setCards(getCards());
  }, []);

  useEffect(() => {
    loadCards();
  }, [loadCards]);

  const filteredCards = cards.filter(
    (card) =>
      card.cardName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    deleteCard(id);
    loadCards();
    setDeleteConfirm(null);
  };

  const handleToggleStatus = (id: string) => {
    toggleCardStatus(id);
    loadCards();
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <AdminLayout title="Digital Business Cards">
      <div className="space-y-5">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#111827]">Business Cards</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">Manage your digital business cards</p>
          </div>
          <Button onClick={() => router.push('/digital-business-cards/create')}>
            <Plus size={16} className="mr-1.5" /> Create New Card
          </Button>
        </div>

        {/* Search bar */}
        <div className="relative max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
          <input
            type="text"
            placeholder="Search cards..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-md border border-[#D1D5DB] text-sm text-[#111827]
              placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#2D3282] focus:border-[#2D3282]"
          />
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg border border-[#E5E7EB] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
                  <th className="text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider px-5 py-3">
                    Card Name
                  </th>
                  <th className="text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider px-5 py-3">
                    Owner
                  </th>
                  <th className="text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider px-5 py-3">
                    Status
                  </th>
                  <th className="text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider px-5 py-3">
                    Last Updated
                  </th>
                  <th className="text-right text-xs font-semibold text-[#6B7280] uppercase tracking-wider px-5 py-3">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {filteredCards.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-12 text-center text-sm text-[#6B7280]">
                      {searchTerm ? 'No cards match your search.' : 'No business cards yet. Create your first one!'}
                    </td>
                  </tr>
                ) : (
                  filteredCards.map((card) => (
                    <tr key={card.id} className="hover:bg-[#F9FAFB] transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="text-sm font-medium text-[#111827]">{card.cardName}</div>
                        <div className="text-xs text-[#9CA3AF]">{card.company}</div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-sm text-[#374151]">{card.displayName}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <button
                          onClick={() => handleToggleStatus(card.id)}
                          className={`
                            inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium cursor-pointer transition-colors
                            ${card.status === 'active'
                              ? 'bg-[#DCFCE7] text-[#15803D] hover:bg-[#BBF7D0]'
                              : 'bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB]'
                            }
                          `}
                        >
                          {card.status === 'active' ? 'Active' : 'Draft'}
                        </button>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-[#6B7280]">
                        {formatDate(card.updatedAt)}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-0.5">
                          <button
                            onClick={() => setPreviewCard(card)}
                            className="p-1.5 text-[#9CA3AF] hover:text-[#2D3282] hover:bg-[#EEEFF7] rounded-md transition-colors"
                            title="Preview"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => router.push(`/digital-business-cards/${card.id}`)}
                            className="p-1.5 text-[#9CA3AF] hover:text-[#2D3282] hover:bg-[#EEEFF7] rounded-md transition-colors"
                            title="Edit"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(card.id)}
                            className="p-1.5 text-[#9CA3AF] hover:text-[#DC2626] hover:bg-[#FEF2F2] rounded-md transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <Modal isOpen={!!previewCard} onClose={() => setPreviewCard(null)} title="Card Preview" size="sm">
        <div className="p-5 bg-[#F9FAFB]">
          {previewCard && <BusinessCardPreview card={previewCard} />}
        </div>
      </Modal>

      {/* Delete Confirmation */}
      <Modal isOpen={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Delete Card" size="sm">
        <div className="p-5">
          <p className="text-sm text-[#4B5563]">
            Are you sure you want to delete this business card? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-3 mt-5">
            <Button variant="secondary" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
            <Button variant="danger" onClick={() => deleteConfirm && handleDelete(deleteConfirm)}>Delete</Button>
          </div>
        </div>
      </Modal>
    </AdminLayout>
  );
}
