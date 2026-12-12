/**
 * Foxinfo Technology - Lightweight Inline SVG Icons & Portfolio Concept Mockups
 */

window.FOXINFO_ICONS = {
  getServiceIcon(key) {
    const icons = {
      layout: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M3 9h18M9 9v11" stroke="currentColor" stroke-width="1.8"/></svg>`,
      layers: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M12 3l9 5-9 5-9-5 9-5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 12.5l9 5 9-5M3 17l9 4.5 9-4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      briefcase: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 12h18" stroke="currentColor" stroke-width="1.8"/></svg>`,
      building: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M4 21V5a2 2 0 012-2h7a2 2 0 012 2v16M15 10h3a2 2 0 012 2v9M2 21h20M8 7h3M8 11h3M8 15h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
      palette: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M12 3a9 9 0 100 18c1.1 0 2-.9 2-2 0-.6-.2-1.1-.6-1.5-.3-.4-.5-.9-.4-1.5.2-.9 1-1.5 2-1.5h2.2A3.8 3.8 0 0021 10.7C21 6.4 17 3 12 3z" stroke="currentColor" stroke-width="1.8"/><circle cx="7.5" cy="11.5" r="1" fill="currentColor"/><circle cx="10.5" cy="7.5" r="1" fill="currentColor"/><circle cx="15" cy="7.5" r="1" fill="currentColor"/></svg>`,
      user: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M4 20a8 8 0 0116 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
      target: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>`,
      newspaper: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M4 5h13v13a2 2 0 002 2H6a2 2 0 01-2-2V5z" stroke="currentColor" stroke-width="1.8"/><path d="M17 9h3v9a2 2 0 01-2 2M8 9h5M8 13h5M8 16h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
      graduation: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M2 9l10-5 10 5-10 5-10-5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
      school: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M3 10l9-6 9 6M5 10v10M19 10v10M9 20v-5h6v5M2 20h20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      hotel: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M3 7v13M21 12v8M3 16h18M7 12h11a3 3 0 013 3v1H3v-4h4z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="10" r="1.5" stroke="currentColor" stroke-width="1.5"/></svg>`,
      home: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
      cart: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M3 4h2l2.4 10.5a1 1 0 001 .8h8.8a1 1 0 001-.8L20 7H6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="19" r="1.5" fill="currentColor"/><circle cx="17" cy="19" r="1.5" fill="currentColor"/></svg>`,
      calendar: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M3 10h18M8 3v4M16 3v4M8.5 14.5l2 2 5-4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      searchBriefcase: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8"/><path d="M16 16l4.5 4.5M8.5 11h5M11 8.5v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
      code: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    };
    return icons[key] || icons.layout;
  },

  getPortfolioMockup(variant) {
    const palettes = {
      business: { bg: "#EFF6FF", accent: "#2563EB", dark: "#0A192F", card: "#FFFFFF" },
      ecommerce: { bg: "#F0F9FF", accent: "#0284C7", dark: "#0F172A", card: "#FFFFFF" },
      portfolio: { bg: "#F8FAFC", accent: "#1D4ED8", dark: "#112647", card: "#FFFFFF" },
      education: { bg: "#EEF2FF", accent: "#2563EB", dark: "#1E1B4B", card: "#FFFFFF" },
      hotel: { bg: "#F1F5F9", accent: "#0EA5E9", dark: "#0A192F", card: "#FFFFFF" },
      webapp: { bg: "#EFF6FF", accent: "#3B82F6", dark: "#061021", card: "#FFFFFF" }
    };
    const p = palettes[variant] || palettes.business;

    return `
      <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sample ${variant} website wireframe mockup">
        <rect width="480" height="300" fill="${p.bg}"/>
        <rect x="24" y="20" width="432" height="260" rx="14" fill="${p.card}" stroke="#CBD5E1" stroke-width="1.5"/>
        <rect x="24" y="20" width="432" height="30" rx="14" fill="${p.dark}"/>
        <rect x="24" y="36" width="432" height="14" fill="${p.dark}"/>
        <circle cx="44" cy="35" r="4" fill="#F87171"/>
        <circle cx="58" cy="35" r="4" fill="#FBBF24"/>
        <circle cx="72" cy="35" r="4" fill="#34D399"/>
        <rect x="150" y="29" width="180" height="12" rx="6" fill="rgba(255,255,255,0.14)"/>

        <rect x="44" y="68" width="210" height="92" rx="10" fill="${p.dark}"/>
        <rect x="58" y="84" width="76" height="9" rx="4.5" fill="${p.accent}"/>
        <rect x="58" y="102" width="160" height="12" rx="4" fill="#FFFFFF"/>
        <rect x="58" y="120" width="120" height="8" rx="4" fill="rgba(255,255,255,0.55)"/>
        <rect x="58" y="136" width="66" height="14" rx="5" fill="${p.accent}"/>

        <rect x="268" y="68" width="168" height="92" rx="10" fill="${p.bg}" stroke="#DBEAFE"/>
        <rect x="284" y="84" width="136" height="44" rx="7" fill="${p.accent}" opacity="0.18"/>
        <path d="M296 116 L326 96 L354 112 L384 90 L408 118" fill="none" stroke="${p.accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="284" y="138" width="90" height="8" rx="4" fill="#94A3B8"/>

        <rect x="44" y="176" width="122" height="84" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>
        <rect x="56" y="190" width="28" height="28" rx="7" fill="${p.accent}" opacity="0.16"/>
        <rect x="56" y="228" width="84" height="8" rx="4" fill="${p.dark}" opacity="0.8"/>
        <rect x="56" y="242" width="60" height="6" rx="3" fill="#94A3B8"/>

        <rect x="179" y="176" width="122" height="84" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>
        <rect x="191" y="190" width="28" height="28" rx="7" fill="${p.accent}" opacity="0.25"/>
        <rect x="191" y="228" width="84" height="8" rx="4" fill="${p.dark}" opacity="0.8"/>
        <rect x="191" y="242" width="60" height="6" rx="3" fill="#94A3B8"/>

        <rect x="314" y="176" width="122" height="84" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>
        <rect x="326" y="190" width="28" height="28" rx="7" fill="${p.accent}" opacity="0.16"/>
        <rect x="326" y="228" width="84" height="8" rx="4" fill="${p.dark}" opacity="0.8"/>
        <rect x="326" y="242" width="60" height="6" rx="3" fill="#94A3B8"/>
      </svg>
    `;
  }
};
