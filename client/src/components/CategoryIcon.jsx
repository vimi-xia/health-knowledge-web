export default function CategoryIcon({ category, size = 48 }) {
  const icons = {
    '呼吸系统': (
      <svg viewBox="0 0 48 48" width={size} height={size}>
        <circle cx="24" cy="24" r="20" fill="#5BA4CF22" stroke="#5BA4CF" strokeWidth="1.5"/>
        <path d="M16 24 Q20 16 24 24 Q28 32 32 24" fill="none" stroke="#5BA4CF" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="24" cy="24" r="4" fill="#5BA4CF44"/>
      </svg>
    ),
    '消化系统': (
      <svg viewBox="0 0 48 48" width={size} height={size}>
        <circle cx="24" cy="24" r="20" fill="#2A9D8F22" stroke="#2A9D8F" strokeWidth="1.5"/>
        <rect x="18" y="16" width="12" height="16" rx="6" fill="#2A9D8F44" stroke="#2A9D8F" strokeWidth="1.5"/>
        <circle cx="22" cy="21" r="2" fill="#2A9D8F"/>
        <circle cx="26" cy="21" r="2" fill="#2A9D8F"/>
      </svg>
    ),
    '五官科': (
      <svg viewBox="0 0 48 48" width={size} height={size}>
        <circle cx="24" cy="24" r="20" fill="#6C9BCF22" stroke="#6C9BCF" strokeWidth="1.5"/>
        <ellipse cx="18" cy="22" rx="4" ry="5" fill="#6C9BCF44" stroke="#6C9BCF" strokeWidth="1.5"/>
        <ellipse cx="30" cy="22" rx="4" ry="5" fill="#6C9BCF44" stroke="#6C9BCF" strokeWidth="1.5"/>
        <circle cx="19" cy="21" r="1.5" fill="#264653"/>
        <circle cx="31" cy="21" r="1.5" fill="#264653"/>
      </svg>
    ),
    '皮肤科': (
      <svg viewBox="0 0 48 48" width={size} height={size}>
        <circle cx="24" cy="24" r="20" fill="#F4A26122" stroke="#F4A261" strokeWidth="1.5"/>
        <path d="M16 20 Q20 14 24 18 Q28 14 32 20" fill="none" stroke="#F4A261" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="16" cy="28" r="3" fill="#F4A26144" stroke="#F4A261" strokeWidth="1"/>
        <circle cx="24" cy="30" r="3" fill="#F4A26144" stroke="#F4A261" strokeWidth="1"/>
        <circle cx="32" cy="28" r="3" fill="#F4A26144" stroke="#F4A261" strokeWidth="1"/>
      </svg>
    ),
    '神经系统': (
      <svg viewBox="0 0 48 48" width={size} height={size}>
        <circle cx="24" cy="24" r="20" fill="#9B5DE522" stroke="#9B5DE5" strokeWidth="1.5"/>
        <circle cx="24" cy="20" r="6" fill="#9B5DE544" stroke="#9B5DE5" strokeWidth="1.5"/>
        <circle cx="18" cy="30" r="3" fill="#9B5DE544" stroke="#9B5DE5" strokeWidth="1"/>
        <circle cx="30" cy="30" r="3" fill="#9B5DE544" stroke="#9B5DE5" strokeWidth="1"/>
      </svg>
    ),
    '运动系统': (
      <svg viewBox="0 0 48 48" width={size} height={size}>
        <circle cx="24" cy="24" r="20" fill="#B5838D22" stroke="#B5838D" strokeWidth="1.5"/>
        <circle cx="24" cy="16" r="4" fill="#B5838D44" stroke="#B5838D" strokeWidth="1.5"/>
        <line x1="24" y1="20" x2="24" y2="28" stroke="#B5838D" strokeWidth="3" strokeLinecap="round"/>
        <line x1="24" y1="24" x2="18" y2="32" stroke="#B5838D" strokeWidth="2" strokeLinecap="round"/>
        <line x1="24" y1="24" x2="30" y2="32" stroke="#B5838D" strokeWidth="2" strokeLinecap="round"/>
        <line x1="24" y1="28" x2="18" y2="22" stroke="#B5838D" strokeWidth="2" strokeLinecap="round"/>
        <line x1="24" y1="28" x2="30" y2="22" stroke="#B5838D" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    '口腔科': (
      <svg viewBox="0 0 48 48" width={size} height={size}>
        <circle cx="24" cy="24" r="20" fill="#E9C46A22" stroke="#E9C46A" strokeWidth="1.5"/>
        <ellipse cx="24" cy="26" rx="10" ry="7" fill="#E9C46A44" stroke="#E9C46A" strokeWidth="1.5"/>
        <path d="M14 26 Q24 32 34 26" fill="none" stroke="#E9C46A" strokeWidth="2"/>
      </svg>
    ),
    '内分泌/代谢': (
      <svg viewBox="0 0 48 48" width={size} height={size}>
        <circle cx="24" cy="24" r="20" fill="#F2CC8F22" stroke="#F2CC8F" strokeWidth="1.5"/>
        <circle cx="24" cy="24" r="3" fill="#F2CC8F"/>
        <circle cx="24" cy="24" r="8" fill="none" stroke="#F2CC8F" strokeWidth="1.5" strokeDasharray="3 2"/>
        <circle cx="24" cy="24" r="14" fill="none" stroke="#F2CC8F" strokeWidth="1.5" strokeDasharray="4 3"/>
      </svg>
    ),
  };

  return icons[category] || icons['呼吸系统'];
}
