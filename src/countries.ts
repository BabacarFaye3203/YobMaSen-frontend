// utils/countries.ts
export interface Country {
  code: string;
  name: string;
  flag: string;
  phoneCode: string;
  currency?: string;
}

export const COUNTRIES: Country[] = [
  { code: 'SN', name: 'Sénégal', flag: '🇸🇳', phoneCode: '+221', currency: 'XOF' },
  { code: 'MA', name: 'Maroc', flag: '🇲🇦', phoneCode: '+212', currency: 'MAD' },
  { code: 'FR', name: 'France', flag: '🇫🇷', phoneCode: '+33', currency: 'EUR' },
  { code: 'BE', name: 'Belgique', flag: '🇧🇪', phoneCode: '+32', currency: 'EUR' },
  { code: 'US', name: 'États-Unis', flag: '🇺🇸', phoneCode: '+1', currency: 'USD' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', phoneCode: '+1', currency: 'CAD' },
  { code: 'GB', name: 'Royaume-Uni', flag: '🇬🇧', phoneCode: '+44', currency: 'GBP' },
  { code: 'DE', name: 'Allemagne', flag: '🇩🇪', phoneCode: '+49', currency: 'EUR' },
  { code: 'IT', name: 'Italie', flag: '🇮🇹', phoneCode: '+39', currency: 'EUR' },
  { code: 'ES', name: 'Espagne', flag: '🇪🇸', phoneCode: '+34', currency: 'EUR' },
  { code: 'PT', name: 'Portugal', flag: '🇵🇹', phoneCode: '+351', currency: 'EUR' },
  { code: 'NL', name: 'Pays-Bas', flag: '🇳🇱', phoneCode: '+31', currency: 'EUR' },
  { code: 'CH', name: 'Suisse', flag: '🇨🇭', phoneCode: '+41', currency: 'CHF' },
  { code: 'LU', name: 'Luxembourg', flag: '🇱🇺', phoneCode: '+352', currency: 'EUR' },
  { code: 'AT', name: 'Autriche', flag: '🇦🇹', phoneCode: '+43', currency: 'EUR' },
  { code: 'SE', name: 'Suède', flag: '🇸🇪', phoneCode: '+46', currency: 'SEK' },
  { code: 'NO', name: 'Norvège', flag: '🇳🇴', phoneCode: '+47', currency: 'NOK' },
  { code: 'DK', name: 'Danemark', flag: '🇩🇰', phoneCode: '+45', currency: 'DKK' },
  { code: 'FI', name: 'Finlande', flag: '🇫🇮', phoneCode: '+358', currency: 'EUR' },
  { code: 'GR', name: 'Grèce', flag: '🇬🇷', phoneCode: '+30', currency: 'EUR' },
  { code: 'TR', name: 'Turquie', flag: '🇹🇷', phoneCode: '+90', currency: 'TRY' },
  { code: 'RU', name: 'Russie', flag: '🇷🇺', phoneCode: '+7', currency: 'RUB' },
  { code: 'CN', name: 'Chine', flag: '🇨🇳', phoneCode: '+86', currency: 'CNY' },
  { code: 'JP', name: 'Japon', flag: '🇯🇵', phoneCode: '+81', currency: 'JPY' },
  { code: 'KR', name: 'Corée du Sud', flag: '🇰🇷', phoneCode: '+82', currency: 'KRW' },
  { code: 'IN', name: 'Inde', flag: '🇮🇳', phoneCode: '+91', currency: 'INR' },
  { code: 'BR', name: 'Brésil', flag: '🇧🇷', phoneCode: '+55', currency: 'BRL' },
  { code: 'MX', name: 'Mexique', flag: '🇲🇽', phoneCode: '+52', currency: 'MXN' },
  { code: 'AR', name: 'Argentine', flag: '🇦🇷', phoneCode: '+54', currency: 'ARS' },
  { code: 'ZA', name: 'Afrique du Sud', flag: '🇿🇦', phoneCode: '+27', currency: 'ZAR' },
  { code: 'NG', name: 'Nigéria', flag: '🇳🇬', phoneCode: '+234', currency: 'NGN' },
  { code: 'GH', name: 'Ghana', flag: '🇬🇭', phoneCode: '+233', currency: 'GHS' },
  { code: 'CI', name: 'Côte d\'Ivoire', flag: '🇨🇮', phoneCode: '+225', currency: 'XOF' },
  { code: 'ML', name: 'Mali', flag: '🇲🇱', phoneCode: '+223', currency: 'XOF' },
  { code: 'BF', name: 'Burkina Faso', flag: '🇧🇫', phoneCode: '+226', currency: 'XOF' },
  { code: 'GN', name: 'Guinée', flag: '🇬🇳', phoneCode: '+224', currency: 'GNF' },
  { code: 'TG', name: 'Togo', flag: '🇹🇬', phoneCode: '+228', currency: 'XOF' },
  { code: 'BJ', name: 'Bénin', flag: '🇧🇯', phoneCode: '+229', currency: 'XOF' },
  { code: 'NE', name: 'Niger', flag: '🇳🇪', phoneCode: '+227', currency: 'XOF' },
  { code: 'MR', name: 'Mauritanie', flag: '🇲🇷', phoneCode: '+222', currency: 'MRU' },
  { code: 'DZ', name: 'Algérie', flag: '🇩🇿', phoneCode: '+213', currency: 'DZD' },
  { code: 'TN', name: 'Tunisie', flag: '🇹🇳', phoneCode: '+216', currency: 'TND' },
  { code: 'LY', name: 'Libye', flag: '🇱🇾', phoneCode: '+218', currency: 'LYD' },
  { code: 'EG', name: 'Égypte', flag: '🇪🇬', phoneCode: '+20', currency: 'EGP' },
  { code: 'KE', name: 'Kenya', flag: '🇰🇪', phoneCode: '+254', currency: 'KES' },
  { code: 'ET', name: 'Éthiopie', flag: '🇪🇹', phoneCode: '+251', currency: 'ETB' },
  { code: 'UG', name: 'Ouganda', flag: '🇺🇬', phoneCode: '+256', currency: 'UGX' },
  { code: 'TZ', name: 'Tanzanie', flag: '🇹🇿', phoneCode: '+255', currency: 'TZS' },
  { code: 'AO', name: 'Angola', flag: '🇦🇴', phoneCode: '+244', currency: 'AOA' },
  { code: 'MZ', name: 'Mozambique', flag: '🇲🇿', phoneCode: '+258', currency: 'MZN' },
  { code: 'ZM', name: 'Zambie', flag: '🇿🇲', phoneCode: '+260', currency: 'ZMW' },
  { code: 'ZW', name: 'Zimbabwe', flag: '🇿🇼', phoneCode: '+263', currency: 'ZWL' },
  { code: 'AU', name: 'Australie', flag: '🇦🇺', phoneCode: '+61', currency: 'AUD' },
  { code: 'NZ', name: 'Nouvelle-Zélande', flag: '🇳🇿', phoneCode: '+64', currency: 'NZD' },
  { code: 'SG', name: 'Singapour', flag: '🇸🇬', phoneCode: '+65', currency: 'SGD' },
  { code: 'MY', name: 'Malaisie', flag: '🇲🇾', phoneCode: '+60', currency: 'MYR' },
  { code: 'ID', name: 'Indonésie', flag: '🇮🇩', phoneCode: '+62', currency: 'IDR' },
  { code: 'TH', name: 'Thaïlande', flag: '🇹🇭', phoneCode: '+66', currency: 'THB' },
  { code: 'VN', name: 'Viêt Nam', flag: '🇻🇳', phoneCode: '+84', currency: 'VND' },
  { code: 'PH', name: 'Philippines', flag: '🇵🇭', phoneCode: '+63', currency: 'PHP' },
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰', phoneCode: '+92', currency: 'PKR' },
  { code: 'BD', name: 'Bangladesh', flag: '🇧🇩', phoneCode: '+880', currency: 'BDT' },
  { code: 'LK', name: 'Sri Lanka', flag: '🇱🇰', phoneCode: '+94', currency: 'LKR' },
  { code: 'IR', name: 'Iran', flag: '🇮🇷', phoneCode: '+98', currency: 'IRR' },
  { code: 'IQ', name: 'Irak', flag: '🇮🇶', phoneCode: '+964', currency: 'IQD' },
  { code: 'SA', name: 'Arabie Saoudite', flag: '🇸🇦', phoneCode: '+966', currency: 'SAR' },
  { code: 'AE', name: 'Émirats Arabes Unis', flag: '🇦🇪', phoneCode: '+971', currency: 'AED' },
  { code: 'QA', name: 'Qatar', flag: '🇶🇦', phoneCode: '+974', currency: 'QAR' },
  { code: 'KW', name: 'Koweït', flag: '🇰🇼', phoneCode: '+965', currency: 'KWD' },
  { code: 'OM', name: 'Oman', flag: '🇴🇲', phoneCode: '+968', currency: 'OMR' },
  { code: 'BH', name: 'Bahreïn', flag: '🇧🇭', phoneCode: '+973', currency: 'BHD' },
  { code: 'JO', name: 'Jordanie', flag: '🇯🇴', phoneCode: '+962', currency: 'JOD' },
  { code: 'LB', name: 'Liban', flag: '🇱🇧', phoneCode: '+961', currency: 'LBP' },
  { code: 'SY', name: 'Syrie', flag: '🇸🇾', phoneCode: '+963', currency: 'SYP' },
  { code: 'IL', name: 'Israël', flag: '🇮🇱', phoneCode: '+972', currency: 'ILS' },
  { code: 'PS', name: 'Palestine', flag: '🇵🇸', phoneCode: '+970', currency: 'ILS' }
];

export const getCountries = (): Country[] => {
  return COUNTRIES.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
};

export const getCountryByCode = (code: string): Country | undefined => {
  return COUNTRIES.find(country => country.code === code);
};

export const searchCountries = (searchTerm: string): Country[] => {
  if (!searchTerm) return getCountries();
  
  const term = searchTerm.toLowerCase();
  return COUNTRIES.filter(country => 
    country.name.toLowerCase().includes(term) ||
    country.code.toLowerCase().includes(term) ||
    country.phoneCode.includes(term)
  ).sort((a, b) => a.name.localeCompare(b.name, 'fr'));
};