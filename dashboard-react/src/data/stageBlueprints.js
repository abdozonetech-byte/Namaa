export const stageBlueprints = {
  overview: {
    layout: 'overview',
    eyebrow: { fr: 'Système préparé', ar: 'نظام مجهز', en: 'Prepared system' },
    title: { fr: 'Vue globale du projet', ar: 'النظرة العامة للمشروع', en: 'Project overview' },
    description: {
      fr: 'Une base propre pour lire le brief, vérifier les étapes et préparer les prochains contenus.',
      ar: 'قاعدة منظمة لقراءة الموجز، التحقق من المراحل، وتجهيز المحتوى القادم.',
      en: 'A clean base to read the brief, check stages, and prepare upcoming content.'
    },
    slots: [
      {
        id: 'brief', type: 'summary', size: 'wide', number: 'A1',
        title: { fr: 'Brief du projet', ar: 'موجز المشروع', en: 'Project brief' },
        hint: { fr: 'Nom, domaine, marché et langue.', ar: 'الاسم، المجال، السوق واللغة.', en: 'Name, field, market, and language.' }
      },
      {
        id: 'readiness', type: 'meter', size: 'compact', number: 'A2',
        title: { fr: 'Préparation des étapes', ar: 'جاهزية المراحل', en: 'Stage readiness' },
        hint: { fr: 'État des espaces à remplir.', ar: 'حالة أماكن المحتوى القادمة.', en: 'Prepared spaces for future content.' }
      },
      {
        id: 'map', type: 'timeline', size: 'wide', number: 'A3',
        title: { fr: 'Carte du workspace', ar: 'خريطة مساحة العمل', en: 'Workspace map' },
        hint: { fr: 'Brief → Factory → Dashboard → Review.', ar: 'الموجز ← المصنع ← الداشبورد ← المراجعة.', en: 'Brief → Factory → Dashboard → Review.' }
      },
      {
        id: 'review', type: 'action', size: 'compact', number: 'A4',
        title: { fr: 'Revue fondateur', ar: 'مراجعة المؤسس', en: 'Founder review' },
        hint: { fr: 'Zone réservée au futur CTA.', ar: 'مكان CTA مستقبلي.', en: 'Future CTA placeholder.' }
      }
    ]
  },
  concept: {
    layout: 'concept',
    eyebrow: { fr: 'Étape 01', ar: 'المرحلة 01', en: 'Stage 01' },
    title: { fr: 'Étude initiale du marché marocain', ar: 'الدراسة الأولية للسوق المغربي', en: 'Moroccan Market Readiness Study' },
    description: {
      fr: 'Lecture client centrée sur le Maroc : contexte local, signaux marché, concurrence, cadre de départ, décision et sources.',
      ar: 'قراءة موجهة للعميل داخل السوق المغربي: السياق المحلي، إشارات السوق، المنافسة، إطار الانطلاق، القرار والمصادر.',
      en: 'Client-facing Morocco-focused reading: local context, market signals, competition, starting framework, decision, and sources.'
    },
    slots: [
      {
        id: 'snapshot', type: 'summary', size: 'wide', number: '01',
        title: { fr: 'Décision rapide', ar: 'قرار أولي سريع', en: 'Quick decision' },
        hint: { fr: 'Nom, domaine, ville, région et portée locale/nationale.', ar: 'الاسم، المجال، المدينة، الجهة، وهل المشروع محلي أو وطني.', en: 'Name, field, city, region, and local/national scope.' }
      },
      {
        id: 'context', type: 'meter', size: 'wide', number: '02',
        title: { fr: 'Ville & région', ar: 'المدينة والجهة', en: 'City & region' },
        hint: { fr: 'Ville, hub régional, distance indicative et rôle économique.', ar: 'المدينة، المركز الجهوي، المسافة التقريبية والدور الاقتصادي.', en: 'City, regional hub, approximate distance, and economic role.' }
      },
      {
        id: 'marketSignal', type: 'insight', size: 'hero', number: '03',
        title: { fr: 'واقع السوق', ar: 'واقع السوق', en: 'Market reality' },
        hint: { fr: 'Lecture préliminaire de la demande et de l’activité.', ar: 'قراءة أولية للطلب والنشاط.', en: 'Preliminary reading of demand and activity.' }
      },
      {
        id: 'competition', type: 'notes', size: 'compact', number: '04',
        title: { fr: 'ضغط المنافسة', ar: 'ضغط المنافسة', en: 'Competition pressure' },
        hint: { fr: 'Pression estimée et risque de banalisation.', ar: 'ضغط تقديري وخطر التشابه مع المنافسين.', en: 'Estimated pressure and risk of generic positioning.' }
      },
      {
        id: 'readiness', type: 'meter', size: 'compact', number: '05',
        title: { fr: 'جاهزية الانطلاق', ar: 'جاهزية الانطلاق', en: 'Launch readiness' },
        hint: { fr: 'Premiers points à vérifier au Maroc.', ar: 'أول نقاط يجب التحقق منها في المغرب.', en: 'First points to verify in Morocco.' }
      },
      {
        id: 'validation', type: 'timeline', size: 'wide', number: '06',
        title: { fr: 'Plan de validation', ar: 'خطة التحقق', en: 'Validation plan' },
        hint: { fr: 'Décision courte et 3 à 4 actions avant investissement.', ar: 'قرار مختصر و3 إلى 4 خطوات قبل الاستثمار.', en: 'Short decision and 3 to 4 actions before investment.' }
      },
      {
        id: 'sources', type: 'source', size: 'wide', number: '07',
        title: { fr: 'Sources compactes', ar: 'مصادر مختصرة', en: 'Compact sources' },
        hint: { fr: 'Sources réellement utilisées dans cette lecture.', ar: 'المصادر المستعملة فعلاً في هذه القراءة.', en: 'Sources actually used in this reading.' }
      }
    ]
  },
  brand: {
    layout: 'brand',
    eyebrow: { fr: 'Étape 02', ar: 'المرحلة 02', en: 'Stage 02' },
    title: { fr: 'Identité de marque', ar: 'الهوية البصرية', en: 'Brand Identity' },
    description: {
      fr: 'Structure prête pour logos, palette, ton de marque et mockups réalistes.',
      ar: 'هيكلة جاهزة للشعارات، الألوان، النبرة والموكابات الواقعية.',
      en: 'Prepared structure for logos, palette, tone, and realistic mockups.'
    },
    slots: [
      {
        id: 'direction', type: 'brand', size: 'wide', number: '01',
        title: { fr: 'Direction de marque', ar: 'اتجاه الهوية', en: 'Brand direction' },
        hint: { fr: 'Positionnement visuel court.', ar: 'تموضع بصري مختصر.', en: 'Short visual positioning.' }
      },
      {
        id: 'logo', type: 'logo', size: 'compact', number: '02',
        title: { fr: 'Système logo', ar: 'نظام الشعار', en: 'Logo system' },
        hint: { fr: 'Wordmark, symbole, combinaison.', ar: 'كتابي، رمز، مركب.', en: 'Wordmark, symbol, combination.' }
      },
      {
        id: 'palette', type: 'palette', size: 'compact', number: '03',
        title: { fr: 'Palette', ar: 'الألوان', en: 'Palette' },
        hint: { fr: 'Couleurs et contraste.', ar: 'الألوان والتباين.', en: 'Colors and contrast.' }
      },
      {
        id: 'mockups', type: 'mockup', size: 'hero', number: '04',
        title: { fr: 'Mockups premium', ar: 'موكابات احترافية', en: 'Premium mockups' },
        hint: { fr: 'Espaces pour visuels générés plus tard.', ar: 'أماكن لصور سيتم توليدها لاحقاً.', en: 'Spaces for future generated visuals.' }
      }
    ]
  },
  website: {
    layout: 'website',
    eyebrow: { fr: 'Étape 03', ar: 'المرحلة 03', en: 'Stage 03' },
    title: { fr: 'Aperçu du site', ar: 'معاينة الموقع', en: 'Website Preview' },
    description: {
      fr: 'Préparation desktop et mobile avec zones dédiées à la confiance et la conversion.',
      ar: 'تحضير ديسكتوب/موبايل مع مناطق مخصصة للتحويل والثقة.',
      en: 'Desktop/mobile preparation with dedicated conversion and trust areas.'
    },
    slots: [
      {
        id: 'desktop', type: 'device', size: 'hero', number: '01',
        title: { fr: 'Aperçu desktop', ar: 'معاينة الديسكتوب', en: 'Desktop preview' },
        hint: { fr: 'Grand mockup scrollable futur.', ar: 'موكاب كبير قابل للسكرول لاحقاً.', en: 'Future large scrollable mockup.' }
      },
      {
        id: 'mobile', type: 'phone', size: 'compact', number: '02',
        title: { fr: 'Aperçu mobile', ar: 'معاينة الموبايل', en: 'Mobile preview' },
        hint: { fr: 'Expérience téléphone dédiée.', ar: 'تجربة هاتف مخصصة.', en: 'Dedicated phone experience.' }
      },
      {
        id: 'role', type: 'notes', size: 'compact', number: '03',
        title: { fr: 'Rôle du site', ar: 'دور الموقع', en: 'Website role' },
        hint: { fr: 'SEO, confiance, conversion.', ar: 'SEO، الثقة، التحويل.', en: 'SEO, trust, conversion.' }
      },
      {
        id: 'conversion', type: 'timeline', size: 'wide', number: '04',
        title: { fr: 'Parcours de conversion', ar: 'مسار التحويل', en: 'Conversion path' },
        hint: { fr: 'Visiteur → preuve → contact.', ar: 'زائر ← دليل ← تواصل.', en: 'Visitor → proof → contact.' }
      }
    ]
  },
  marketing: {
    layout: 'marketing',
    eyebrow: { fr: 'Étape 04', ar: 'المرحلة 04', en: 'Stage 04' },
    title: { fr: 'Stratégie marketing', ar: 'استراتيجية التسويق', en: 'Marketing Strategy' },
    description: {
      fr: 'Espaces pour canaux, funnel, KPIs et angles de campagne adaptés au projet.',
      ar: 'أماكن للقنوات، القمع، المؤشرات وزوايا الحملات حسب المشروع.',
      en: 'Slots for channels, funnel, KPIs, and campaign angles adapted to the project.'
    },
    slots: [
      {
        id: 'channels', type: 'channels', size: 'hero', number: '01',
        title: { fr: 'Mix des canaux', ar: 'مزيج القنوات', en: 'Channel mix' },
        hint: { fr: 'Meta, TikTok, Google, LinkedIn selon le cas.', ar: 'Meta، TikTok، Google، LinkedIn حسب الحالة.', en: 'Meta, TikTok, Google, LinkedIn depending on case.' }
      },
      {
        id: 'kpi', type: 'meter', size: 'compact', number: '02',
        title: { fr: 'Parcours KPI', ar: 'مسار المؤشرات', en: 'KPI path' },
        hint: { fr: 'Awareness → leads → conversion.', ar: 'الوعي ← العملاء المحتملون ← التحويل.', en: 'Awareness → leads → conversion.' }
      },
      {
        id: 'funnel', type: 'timeline', size: 'compact', number: '03',
        title: { fr: 'Logique du funnel', ar: 'منطق القمع', en: 'Funnel logic' },
        hint: { fr: 'TOFU / MOFU / BOFU.', ar: 'TOFU / MOFU / BOFU.', en: 'TOFU / MOFU / BOFU.' }
      },
      {
        id: 'angle', type: 'notes', size: 'wide', number: '04',
        title: { fr: 'Angle de campagne', ar: 'زاوية الحملة', en: 'Campaign angle' },
        hint: { fr: 'Hook, promise, CTA.', ar: 'Hook، وعد، CTA.', en: 'Hook, promise, CTA.' }
      }
    ]
  },
  creative: {
    layout: 'creative',
    eyebrow: { fr: 'Étape 05', ar: 'المرحلة 05', en: 'Stage 05' },
    title: { fr: 'Studio créatif', ar: 'الاستوديو الإبداعي', en: 'Creative Studio' },
    description: {
      fr: 'Base visuelle pour formats sociaux, contenus et adaptations par plateforme.',
      ar: 'قاعدة بصرية لصيغ السوشيال، المحتوى وتكييف المنصات.',
      en: 'Visual base for social formats, content, and platform adaptations.'
    },
    slots: [
      {
        id: 'board', type: 'creative-board', size: 'hero', number: '01',
        title: { fr: 'Planche créative', ar: 'لوحة الإبداع', en: 'Creative board' },
        hint: { fr: 'Direction visuelle et inspirations.', ar: 'الاتجاه البصري والإلهام.', en: 'Visual direction and inspirations.' }
      },
      {
        id: 'reel', type: 'phone', size: 'compact', number: '02',
        title: { fr: 'Concept Reel / Ads', ar: 'فكرة ريل / إعلان', en: 'Reel / Ad concept' },
        hint: { fr: 'Format vertical futur.', ar: 'صيغة عمودية لاحقة.', en: 'Future vertical format.' }
      },
      {
        id: 'pillars', type: 'tags', size: 'compact', number: '03',
        title: { fr: 'Piliers de contenu', ar: 'أعمدة المحتوى', en: 'Content pillars' },
        hint: { fr: 'Éducation, preuve, conversion.', ar: 'تعليم، دليل، تحويل.', en: 'Education, proof, conversion.' }
      },
      {
        id: 'platforms', type: 'channels', size: 'wide', number: '04',
        title: { fr: 'Adaptation plateforme', ar: 'تكييف المنصات', en: 'Platform adaptation' },
        hint: { fr: 'Instagram, Facebook, TikTok, LinkedIn.', ar: 'Instagram، Facebook، TikTok، LinkedIn.', en: 'Instagram, Facebook, TikTok, LinkedIn.' }
      }
    ]
  }
};
