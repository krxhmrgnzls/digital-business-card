import React, { useState, useRef } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import TextArea from '@/components/ui/TextArea';
import Select from '@/components/ui/Select';
import { BusinessCardFormData, SocialLink } from '@/types/business-card';

const ACCENT_COLORS = [
  { value: '#2D3282', label: 'FilPass Indigo' },
  { value: '#2563EB', label: 'Blue' },
  { value: '#0EA5E9', label: 'Sky Blue' },
  { value: '#16A34A', label: 'Green' },
  { value: '#CA8A04', label: 'Amber' },
  { value: '#DC2626', label: 'Red' },
  { value: '#7C3AED', label: 'Purple' },
  { value: '#0D9488', label: 'Teal' },
];

const LAYOUT_OPTIONS = [
  { value: 'modern', label: 'Modern' },
  { value: 'compact', label: 'Compact' },
  { value: 'minimal', label: 'Minimal' },
];

const PLATFORM_OPTIONS = [
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'x', label: 'X (Twitter)' },
  { value: 'website', label: 'Website' },
  { value: 'other', label: 'Other' },
];

interface BusinessCardFormProps {
  initialData?: BusinessCardFormData;
  onSubmit: (data: BusinessCardFormData) => void;
  onCancel: () => void;
  onPreview?: (data: BusinessCardFormData) => void;
  isEdit?: boolean;
}

const defaultFormData: BusinessCardFormData = {
  cardName: '',
  displayName: '',
  jobTitle: '',
  company: '',
  email: '',
  phone: '',
  address: '',
  shortBio: '',
  socialLinks: [{ platform: 'linkedin', url: '' }],
  profileImageUrl: '',
  theme: {
    accentColor: '#2D3282',
    layout: 'modern',
  },
};

export default function BusinessCardForm({
  initialData,
  onSubmit,
  onCancel,
  onPreview,
  isEdit = false,
}: BusinessCardFormProps) {
  const [formData, setFormData] = useState<BusinessCardFormData>(initialData || defaultFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateField = (field: keyof BusinessCardFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const updateSocialLink = (index: number, field: keyof SocialLink, value: string) => {
    setFormData((prev) => {
      const links = [...prev.socialLinks];
      links[index] = { ...links[index], [field]: value };
      return { ...prev, socialLinks: links };
    });
  };

  const addSocialLink = () => {
    if (formData.socialLinks.length >= 5) return;
    setFormData((prev) => ({
      ...prev,
      socialLinks: [...prev.socialLinks, { platform: 'linkedin', url: '' }],
    }));
  };

  const removeSocialLink = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.filter((_, i) => i !== index),
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({ ...prev, profileImageUrl: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.cardName.trim()) newErrors.cardName = 'Card name is required';
    if (!formData.displayName.trim()) newErrors.displayName = 'Display name is required';
    if (!formData.jobTitle.trim()) newErrors.jobTitle = 'Job title is required';
    if (!formData.company.trim()) newErrors.company = 'Company is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Information */}
      <section>
        <h3 className="text-sm font-semibold text-[#111827] uppercase tracking-wider mb-4">
          Basic Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Card Name"
            isRequired
            placeholder='e.g., "Sales Card - Dale"'
            value={formData.cardName}
            onChange={(e) => updateField('cardName', e.target.value)}
            error={errors.cardName}
            helperText="Internal label for this card"
          />
          <Input
            label="Display Name"
            isRequired
            placeholder="e.g., Dale Cunanan"
            value={formData.displayName}
            onChange={(e) => updateField('displayName', e.target.value)}
            error={errors.displayName}
          />
          <Input
            label="Job Title"
            isRequired
            placeholder="e.g., Sales Manager"
            value={formData.jobTitle}
            onChange={(e) => updateField('jobTitle', e.target.value)}
            error={errors.jobTitle}
          />
          <Input
            label="Company"
            isRequired
            placeholder="e.g., FilPass Inc."
            value={formData.company}
            onChange={(e) => updateField('company', e.target.value)}
            error={errors.company}
          />
          <Input
            label="Email"
            isRequired
            type="email"
            placeholder="dale@filpass.com"
            value={formData.email}
            onChange={(e) => updateField('email', e.target.value)}
            error={errors.email}
          />
          <Input
            label="Phone"
            isRequired
            type="tel"
            placeholder="+63 917 123 4567"
            value={formData.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            error={errors.phone}
          />
          <div className="md:col-span-2">
            <Input
              label="Address"
              placeholder="City, Country"
              value={formData.address || ''}
              onChange={(e) => updateField('address', e.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <TextArea
              label="Short Bio"
              placeholder="A brief description about yourself..."
              value={formData.shortBio || ''}
              onChange={(e) => updateField('shortBio', e.target.value)}
              helperText="Max 200 characters"
              maxLength={200}
            />
          </div>
        </div>
      </section>

      {/* Profile Image */}
      <section>
        <h3 className="text-sm font-semibold text-[#111827] uppercase tracking-wider mb-4">
          Profile Image
        </h3>
        <div className="flex items-center gap-4">
          <div
            className="w-20 h-20 rounded-full bg-[#F3F4F6] border-2 border-dashed border-[#D1D5DB] flex items-center justify-center overflow-hidden cursor-pointer hover:border-[#2D3282] transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            {formData.profileImageUrl ? (
              <img src={formData.profileImageUrl} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <span className="text-xs text-[#9CA3AF] text-center leading-tight px-1">Upload</span>
            )}
          </div>
          <div>
            <Button type="button" variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
              Choose Image
            </Button>
            {formData.profileImageUrl && (
              <button
                type="button"
                className="ml-2 text-xs text-[#DC2626] hover:text-[#B91C1C] font-medium"
                onClick={() => setFormData((prev) => ({ ...prev, profileImageUrl: '' }))}
              >
                Remove
              </button>
            )}
            <p className="text-xs text-[#6B7280] mt-1">PNG, JPG up to 2MB (mock upload)</p>
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        </div>
      </section>

      {/* Social Links */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-[#111827] uppercase tracking-wider">
            Social Links
          </h3>
          {formData.socialLinks.length < 5 && (
            <Button type="button" variant="ghost" size="sm" onClick={addSocialLink}>
              <Plus size={14} className="mr-1" /> Add Link
            </Button>
          )}
        </div>
        <div className="space-y-3">
          {formData.socialLinks.map((link, index) => (
            <div key={index} className="flex items-end gap-3">
              <div className="w-40">
                <Select
                  label={index === 0 ? 'Platform' : ''}
                  options={PLATFORM_OPTIONS}
                  value={link.platform}
                  onChange={(e) => updateSocialLink(index, 'platform', e.target.value as SocialLink['platform'])}
                />
              </div>
              <div className="flex-1">
                <Input
                  label={index === 0 ? 'URL' : ''}
                  placeholder="https://..."
                  value={link.url}
                  onChange={(e) => updateSocialLink(index, 'url', e.target.value)}
                />
              </div>
              {formData.socialLinks.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeSocialLink(index)}
                  className="p-2 text-[#9CA3AF] hover:text-[#DC2626] transition-colors mb-0.5"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Theme Options */}
      <section>
        <h3 className="text-sm font-semibold text-[#111827] uppercase tracking-wider mb-4">
          Theme
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#374151] mb-2">Accent Color</label>
            <div className="flex flex-wrap gap-2">
              {ACCENT_COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  title={color.label}
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      theme: { ...prev.theme, accentColor: color.value },
                    }))
                  }
                  className={`
                    w-8 h-8 rounded-full transition-all
                    ${formData.theme.accentColor === color.value
                      ? 'ring-2 ring-offset-2 ring-[#2D3282] scale-110'
                      : 'hover:scale-105'
                    }
                  `}
                  style={{ backgroundColor: color.value }}
                />
              ))}
            </div>
          </div>
          <Select
            label="Layout Style"
            options={LAYOUT_OPTIONS}
            value={formData.theme.layout}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                theme: { ...prev.theme, layout: e.target.value as 'compact' | 'modern' | 'minimal' },
              }))
            }
          />
        </div>
      </section>

      {/* Actions */}
      <div className="flex items-center justify-between pt-6 border-t border-[#E5E7EB]">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <div className="flex items-center gap-3">
          {onPreview && (
            <Button type="button" variant="outline" onClick={() => onPreview(formData)}>
              Preview
            </Button>
          )}
          <Button type="submit">
            {isEdit ? 'Update Card' : 'Save Card'}
          </Button>
        </div>
      </div>
    </form>
  );
}
