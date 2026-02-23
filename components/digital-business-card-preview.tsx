import React from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Facebook,
  Globe,
  Twitter,
  ExternalLink,
  User,
} from 'lucide-react';
import { BusinessCard, BusinessCardFormData, SocialLink } from '@/types/business-card';

type CardData = BusinessCard | BusinessCardFormData;

interface BusinessCardPreviewProps {
  card: CardData;
}

function getPlatformIcon(platform: SocialLink['platform']) {
  const size = 16;
  switch (platform) {
    case 'linkedin': return <Linkedin size={size} />;
    case 'facebook': return <Facebook size={size} />;
    case 'x': return <Twitter size={size} />;
    case 'website': return <Globe size={size} />;
    default: return <ExternalLink size={size} />;
  }
}

function getPlatformLabel(platform: SocialLink['platform']) {
  switch (platform) {
    case 'linkedin': return 'LinkedIn';
    case 'facebook': return 'Facebook';
    case 'x': return 'X';
    case 'website': return 'Website';
    default: return 'Link';
  }
}

function getInitials(name: string): string {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
}

export default function BusinessCardPreview({ card }: BusinessCardPreviewProps) {
  const accentColor = card.theme?.accentColor || '#2D3282';
  const layout = card.theme?.layout || 'modern';

  // --- MODERN LAYOUT ---
  if (layout === 'modern') {
    return (
      <div className="w-[320px] mx-auto bg-white rounded-lg shadow-lg overflow-hidden border border-[#E5E7EB]">
        <div className="h-20 relative" style={{ backgroundColor: accentColor }}>
          <div className="absolute -bottom-9 left-1/2 -translate-x-1/2">
            <div className="w-[72px] h-[72px] rounded-full border-[3px] border-white bg-[#F3F4F6] flex items-center justify-center overflow-hidden shadow-md">
              {card.profileImageUrl ? (
                <img src={card.profileImageUrl} alt={card.displayName} className="w-full h-full object-cover" />
              ) : (
                <span className="text-base font-bold text-[#9CA3AF]">{getInitials(card.displayName || 'NA')}</span>
              )}
            </div>
          </div>
        </div>

        <div className="pt-12 pb-5 px-5 text-center">
          <h3 className="text-base font-bold text-[#111827]">{card.displayName || 'Your Name'}</h3>
          <p className="text-xs text-[#6B7280] mt-0.5">{card.jobTitle || 'Job Title'}</p>
          <p className="text-xs font-semibold mt-0.5" style={{ color: accentColor }}>{card.company || 'Company'}</p>

          {card.shortBio && (
            <p className="text-[11px] text-[#6B7280] mt-2.5 leading-relaxed">{card.shortBio}</p>
          )}

          <div className="flex justify-center gap-2.5 mt-4">
            <button className="flex items-center gap-1 px-3.5 py-1.5 rounded-md text-white text-xs font-medium hover:opacity-90" style={{ backgroundColor: accentColor }}>
              <Mail size={13} /> Email
            </button>
            <button className="flex items-center gap-1 px-3.5 py-1.5 rounded-md text-white text-xs font-medium hover:opacity-90" style={{ backgroundColor: accentColor }}>
              <Phone size={13} /> Call
            </button>
          </div>

          <div className="mt-4 space-y-1.5 text-left">
            {card.email && (
              <div className="flex items-center gap-2 text-[11px] text-[#4B5563]">
                <Mail size={13} className="text-[#9CA3AF] shrink-0" />
                <span className="truncate">{card.email}</span>
              </div>
            )}
            {card.phone && (
              <div className="flex items-center gap-2 text-[11px] text-[#4B5563]">
                <Phone size={13} className="text-[#9CA3AF] shrink-0" />
                <span>{card.phone}</span>
              </div>
            )}
            {card.address && (
              <div className="flex items-center gap-2 text-[11px] text-[#4B5563]">
                <MapPin size={13} className="text-[#9CA3AF] shrink-0" />
                <span>{card.address}</span>
              </div>
            )}
          </div>

          {card.socialLinks.filter((l) => l.url).length > 0 && (
            <div className="flex justify-center gap-2 mt-4">
              {card.socialLinks.filter((l) => l.url).map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={getPlatformLabel(link.platform)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                  style={{ backgroundColor: accentColor }}
                >
                  {getPlatformIcon(link.platform)}
                </a>
              ))}
            </div>
          )}

          <div className="mt-4 pt-3 border-t border-[#E5E7EB]">
            <div className="w-16 h-16 mx-auto bg-[#F3F4F6] rounded-md flex items-center justify-center">
              <span className="text-[9px] text-[#9CA3AF] font-medium">QR Code</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- COMPACT LAYOUT ---
  if (layout === 'compact') {
    return (
      <div className="w-[320px] mx-auto bg-white rounded-lg shadow-lg overflow-hidden border border-[#E5E7EB]">
        <div className="p-5">
          <div className="flex items-center gap-3">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center overflow-hidden shrink-0"
              style={{ backgroundColor: `${accentColor}18` }}
            >
              {card.profileImageUrl ? (
                <img src={card.profileImageUrl} alt={card.displayName} className="w-full h-full object-cover" />
              ) : (
                <User size={24} style={{ color: accentColor }} />
              )}
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-[#111827] truncate">{card.displayName || 'Your Name'}</h3>
              <p className="text-xs text-[#6B7280] truncate">{card.jobTitle || 'Job Title'}</p>
              <p className="text-xs font-semibold truncate" style={{ color: accentColor }}>{card.company || 'Company'}</p>
            </div>
          </div>

          {card.shortBio && (
            <p className="text-[11px] text-[#6B7280] mt-3 leading-relaxed">{card.shortBio}</p>
          )}

          <div className="mt-3 space-y-1">
            {card.email && (
              <div className="flex items-center gap-2 text-[11px] text-[#4B5563]">
                <Mail size={13} className="text-[#9CA3AF] shrink-0" /> <span className="truncate">{card.email}</span>
              </div>
            )}
            {card.phone && (
              <div className="flex items-center gap-2 text-[11px] text-[#4B5563]">
                <Phone size={13} className="text-[#9CA3AF] shrink-0" /> <span>{card.phone}</span>
              </div>
            )}
            {card.address && (
              <div className="flex items-center gap-2 text-[11px] text-[#4B5563]">
                <MapPin size={13} className="text-[#9CA3AF] shrink-0" /> <span>{card.address}</span>
              </div>
            )}
          </div>

          <div className="flex gap-2 mt-3">
            <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-md text-white text-xs font-medium hover:opacity-90" style={{ backgroundColor: accentColor }}>
              <Mail size={13} /> Email
            </button>
            <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-md text-white text-xs font-medium hover:opacity-90" style={{ backgroundColor: accentColor }}>
              <Phone size={13} /> Call
            </button>
          </div>

          {card.socialLinks.filter((l) => l.url).length > 0 && (
            <div className="flex gap-2 mt-3">
              {card.socialLinks.filter((l) => l.url).map((link, i) => (
                <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" title={getPlatformLabel(link.platform)}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white hover:opacity-80"
                  style={{ backgroundColor: accentColor }}>
                  {getPlatformIcon(link.platform)}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // --- MINIMAL LAYOUT ---
  return (
    <div className="w-[320px] mx-auto bg-white rounded-lg shadow-lg overflow-hidden border border-[#E5E7EB]">
      <div className="p-5 text-center">
        <div
          className="w-14 h-14 rounded-full mx-auto flex items-center justify-center overflow-hidden mb-3"
          style={{ backgroundColor: `${accentColor}15` }}
        >
          {card.profileImageUrl ? (
            <img src={card.profileImageUrl} alt={card.displayName} className="w-full h-full object-cover" />
          ) : (
            <span className="text-base font-bold" style={{ color: accentColor }}>{getInitials(card.displayName || 'NA')}</span>
          )}
        </div>

        <h3 className="text-base font-bold text-[#111827]">{card.displayName || 'Your Name'}</h3>
        <p className="text-xs text-[#6B7280]">
          {card.jobTitle || 'Job Title'} · {card.company || 'Company'}
        </p>

        {card.shortBio && (
          <p className="text-[11px] text-[#9CA3AF] mt-2">{card.shortBio}</p>
        )}

        <div className="flex justify-center gap-2.5 mt-4">
          {card.email && (
            <a href={`mailto:${card.email}`} className="p-2 rounded-full hover:opacity-80" style={{ backgroundColor: `${accentColor}15`, color: accentColor }}>
              <Mail size={16} />
            </a>
          )}
          {card.phone && (
            <a href={`tel:${card.phone}`} className="p-2 rounded-full hover:opacity-80" style={{ backgroundColor: `${accentColor}15`, color: accentColor }}>
              <Phone size={16} />
            </a>
          )}
          {card.address && (
            <span className="p-2 rounded-full" style={{ backgroundColor: `${accentColor}15`, color: accentColor }}>
              <MapPin size={16} />
            </span>
          )}
        </div>

        {card.socialLinks.filter((l) => l.url).length > 0 && (
          <div className="flex justify-center gap-2 mt-3">
            {card.socialLinks.filter((l) => l.url).map((link, i) => (
              <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" title={getPlatformLabel(link.platform)}
                className="p-2 rounded-full hover:opacity-80"
                style={{ backgroundColor: `${accentColor}15`, color: accentColor }}>
                {getPlatformIcon(link.platform)}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
