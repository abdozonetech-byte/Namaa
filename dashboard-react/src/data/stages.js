export const stages = [
  { id: 'overview', number: '00', icon: 'overview', label: { fr: 'Vue globale', ar: 'نظرة عامة', en: 'Overview' }, status: { fr: 'Prêt', ar: 'جاهز', en: 'Ready' } },
  { id: 'concept', number: '01', icon: 'concept', label: { fr: 'Concept', ar: 'الفكرة', en: 'Concept' }, status: { fr: 'Préparé', ar: 'مجهز', en: 'Prepared' } },
  { id: 'brand', number: '02', icon: 'brand', label: { fr: 'Marque', ar: 'الهوية', en: 'Brand' }, status: { fr: 'Préparé', ar: 'مجهز', en: 'Prepared' } },
  { id: 'website', number: '03', icon: 'website', label: { fr: 'Site web', ar: 'الموقع', en: 'Website' }, status: { fr: 'Préparé', ar: 'مجهز', en: 'Prepared' } },
  { id: 'marketing', number: '04', icon: 'marketing', label: { fr: 'Marketing', ar: 'التسويق', en: 'Marketing' }, status: { fr: 'Préparé', ar: 'مجهز', en: 'Prepared' } },
  { id: 'creative', number: '05', icon: 'creative', label: { fr: 'Créatif', ar: 'الإبداع', en: 'Creative' }, status: { fr: 'Préparé', ar: 'مجهز', en: 'Prepared' } }
];

export const stageDescriptions = {
  overview: {
    fr: 'Vue claire sur le brief, la préparation des étapes et les prochains espaces de contenu.',
    ar: 'نظرة واضحة على موجز المشروع، جاهزية المراحل، ومساحات المحتوى القادمة.',
    en: 'A clear view of the brief, stage readiness, and upcoming content spaces.'
  },
  concept: {
    fr: 'Emplacements prêts pour le concept, les signaux marché et les notes stratégiques.',
    ar: 'أماكن جاهزة للفكرة، إشارات السوق، والملاحظات الاستراتيجية.',
    en: 'Slots ready for the concept, market signals, and strategic notes.'
  },
  brand: {
    fr: 'Emplacements prêts pour l’identité, les directions logo, la palette et les mockups.',
    ar: 'أماكن جاهزة للهوية، اتجاهات الشعار، الألوان والموكابات.',
    en: 'Slots ready for identity, logo directions, palette, and mockups.'
  },
  website: {
    fr: 'Emplacements prêts pour les previews desktop/mobile et le rôle du site.',
    ar: 'أماكن جاهزة لمعاينات الديسكتوب والموبايل ودور الموقع.',
    en: 'Slots ready for desktop/mobile previews and website role.'
  },
  marketing: {
    fr: 'Emplacements prêts pour les canaux, KPIs, funnel et angles de campagne.',
    ar: 'أماكن جاهزة للقنوات، المؤشرات، القمع وزوايا الحملات.',
    en: 'Slots ready for channels, KPIs, funnel, and campaign angles.'
  },
  creative: {
    fr: 'Emplacements prêts pour les idées créatives et les adaptations plateformes.',
    ar: 'أماكن جاهزة للأفكار الإبداعية وتكييفها مع المنصات.',
    en: 'Slots ready for creative ideas and platform adaptations.'
  }
};

export const stageSlots = {
  overview: ['Project brief', 'Stage readiness', 'Workspace map', 'Founder review'],
  concept: ['Core concept', 'Market signal', 'Audience', 'Strategic notes'],
  brand: ['Brand direction', 'Logo system', 'Mockups', 'Palette'],
  website: ['Desktop preview', 'Mobile preview', 'Website role', 'Conversion path'],
  marketing: ['Channel mix', 'KPI path', 'Funnel logic', 'Campaign angle'],
  creative: ['Creative board', 'Reel / Ad concept', 'Content pillars', 'Platform adaptation']
};
