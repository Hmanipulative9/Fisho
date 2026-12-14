/**
 * Converts English digits (0-9) to Bangla digits (০-৯)
 */
export function toBanglaDigits(num: string | number | undefined | null): string {
  if (num === undefined || num === null) return '';
  const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return num.toString().replace(/\d/g, (digit) => banglaDigits[parseInt(digit)]);
}

/**
 * Converts Bangla digits (০-৯) to English digits (0-9)
 */
export function toEnglishDigits(str: string | undefined | null): string {
  if (!str) return '';
  const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return str.replace(/[০-৯]/g, (digit) => banglaDigits.indexOf(digit).toString());
}

export const BRAND_NAME = 'Fisho';

export const STORAGE_KEYS = {
  siteSettings: 'fisho_site_settings',
  cart: 'fisho_cart',
  adminSession: 'fisho_admin_session',
  localFish: 'fisho_local_fish',
  localOrders: 'fisho_local_orders',
} as const;

export const DEMO_CONTACT = {
  phoneDisplay: '+880 1700-000000',
  phoneDisplayBn: '+৮৮০ ১৭০০-০০০০০০',
  phonePlaceholder: '01700000000',
  phoneHref: 'tel:+8801700000000',
  emailAddress: 'contact@fisho.demo',
  orderNotifyEmail: 'orders@fisho.demo',
  facebookUrl: 'https://facebook.com/fisho.demo',
  whatsappUrl: 'https://wa.me/8801700000000',
} as const;

export interface SiteSettings {
  facebookUrl: string;
  whatsappUrl: string;
  emailAddress: string;
  deliveryInside: number;
  deliveryOutside: number;
  maintenanceMode: boolean;
  adminEmail: string;
  adminPassword: string;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  facebookUrl: DEMO_CONTACT.facebookUrl,
  whatsappUrl: DEMO_CONTACT.whatsappUrl,
  emailAddress: DEMO_CONTACT.emailAddress,
  deliveryInside: 80,
  deliveryOutside: 130,
  maintenanceMode: false,
  adminEmail: process.env.NEXT_PUBLIC_ADMIN_EMAIL || '',
  adminPassword: process.env.NEXT_PUBLIC_ADMIN_PASSWORD || ''
};

export function getSiteSettings(): SiteSettings {
  if (typeof window === 'undefined') {
    return DEFAULT_SETTINGS;
  }
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.siteSettings);
    if (stored) {
      return {
        ...DEFAULT_SETTINGS,
        ...JSON.parse(stored)
      };
    }
  } catch (e) {
    console.error('Failed to parse site settings:', e);
  }
  return DEFAULT_SETTINGS;
}

export function saveSiteSettings(settings: Partial<SiteSettings>): void {
  if (typeof window === 'undefined') return;
  try {
    const current = getSiteSettings();
    const updated = { ...current, ...settings };
    localStorage.setItem(STORAGE_KEYS.siteSettings, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save site settings:', e);
  }
}
