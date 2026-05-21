import json
from pathlib import Path

root = Path('.')
stage_path = root/'assets/data/namaa-kb/stages/website.json'
manifest_path = root/'assets/data/namaa-kb/manifest.json'
docs_dir = root/'docs'
tests_dir = root/'tests'
docs_dir.mkdir(exist_ok=True)
tests_dir.mkdir(exist_ok=True)

website = {
  "version": "1.1.0",
  "lastUpgrade": "04A Stage 03 Website Preview Knowledge Foundation",
  "name": {
    "ar": "معاينة الموقع",
    "fr": "Aperçu du site",
    "en": "Website Preview"
  },
  "purpose": "Prepare a client-facing website strategy and preview foundation for trust, clarity, SEO and conversion without duplicating the later marketing strategy stage.",
  "stageRole": {
    "ar": "تحويل فكرة المشروع إلى بنية موقع أولية واضحة: نوع الموقع، الأقسام، الثقة، التحويل، SEO، وتجربة الديسكتوب والموبايل.",
    "fr": "Transformer l’idée en structure web initiale claire : type de site, sections, confiance, conversion, SEO et expérience desktop/mobile.",
    "en": "Turn the idea into a clear first website structure: website type, sections, trust, conversion, SEO, and desktop/mobile experience."
  },
  "outputPrinciples": [
    "Stage 03 is website strategy and preview, not ads, funnel budget, or full marketing plan.",
    "The output must be client-facing: no prompts, JSON names, internal source IDs, or renderer instructions.",
    "The website recommendation must adapt to category, city/market scope, trust need, and selected language.",
    "The preview must prioritize mobile-first clarity while keeping a premium desktop mockup.",
    "Every recommended section must have a clear role: understand, trust, compare, contact, or convert.",
    "Do not claim that a real website is built; present a structured preview and strategic website plan."
  ],
  "dashboardBlueprint": {
    "sections": [
      {
        "id": "website_snapshot",
        "title": { "ar": "خلاصة نوع الموقع", "fr": "Synthèse du site", "en": "Website snapshot" },
        "role": "Show the recommended website type, primary goal, conversion route and scope."
      },
      {
        "id": "page_architecture",
        "title": { "ar": "هيكلة الصفحة", "fr": "Architecture de page", "en": "Page architecture" },
        "role": "Define the core sections and their order for the first version."
      },
      {
        "id": "desktop_mobile_preview",
        "title": { "ar": "معاينة ديسكتوب وموبايل", "fr": "Aperçu desktop & mobile", "en": "Desktop & mobile preview" },
        "role": "Guide the future visual preview using realistic device frames and scrollable content."
      },
      {
        "id": "trust_conversion",
        "title": { "ar": "الثقة والتحويل", "fr": "Confiance & conversion", "en": "Trust & conversion" },
        "role": "Choose proof elements, CTAs and contact path."
      },
      {
        "id": "seo_content_basis",
        "title": { "ar": "أساس SEO والمحتوى", "fr": "Base SEO & contenu", "en": "SEO & content basis" },
        "role": "Recommend minimum SEO, local intent and content structure without creating a marketing plan."
      },
      {
        "id": "website_risks",
        "title": { "ar": "ما يجب تجنبه", "fr": "À éviter", "en": "What to avoid" },
        "role": "Prevent weak website patterns: generic copy, unclear CTA, heavy animation, and fake proof."
      }
    ],
    "layoutIntent": "A visual Stage 03 renderer should later use a large desktop mockup, a phone mockup, and concise supporting cards."
  },
  "websiteArchetypes": {
    "conversion_landing": {
      "label": { "ar": "صفحة هبوط للتحويل", "fr": "Landing page de conversion", "en": "Conversion landing page" },
      "bestFor": ["local services", "lead generation", "single offer", "appointment booking"],
      "goal": { "ar": "دفع الزائر إلى طلب عرض أو التواصل بسرعة.", "fr": "Amener le visiteur à demander une offre ou contacter rapidement.", "en": "Move the visitor toward a quote request or fast contact." }
    },
    "trust_service_site": {
      "label": { "ar": "موقع خدمات مبني على الثقة", "fr": "Site de service basé sur la confiance", "en": "Trust-based service website" },
      "bestFor": ["agency", "consulting", "medical", "education", "B2B services"],
      "goal": { "ar": "شرح القيمة وبناء الثقة قبل التواصل.", "fr": "Expliquer la valeur et bâtir la confiance avant le contact.", "en": "Explain value and build trust before contact." }
    },
    "catalog_showcase": {
      "label": { "ar": "موقع كتالوج وعرض", "fr": "Site catalogue / vitrine", "en": "Catalog / showcase site" },
      "bestFor": ["real estate", "restaurant", "e-commerce early stage", "product lines"],
      "goal": { "ar": "عرض الاختيارات بوضوح مع طريق تواصل بسيط.", "fr": "Présenter les options clairement avec un chemin de contact simple.", "en": "Present options clearly with a simple contact route." }
    },
    "local_seo_site": {
      "label": { "ar": "موقع محلي للظهور في البحث", "fr": "Site local orienté recherche", "en": "Local SEO website" },
      "bestFor": ["clinic", "cleaning", "restaurant", "local service", "training center"],
      "goal": { "ar": "الظهور في نية البحث المحلية وبناء الثقة.", "fr": "Capter l’intention locale et renforcer la confiance.", "en": "Capture local search intent and build trust." }
    }
  },
  "coreSections": [
    {
      "id": "hero",
      "role": "first_clarity",
      "title": { "ar": "قسم البداية", "fr": "Hero section", "en": "Hero section" },
      "mustContain": {
        "ar": ["وعد واضح", "لمن هذا المشروع", "CTA واحد بارز"],
        "fr": ["Promesse claire", "Pour qui", "Un CTA principal"],
        "en": ["Clear promise", "Who it is for", "One primary CTA"]
      }
    },
    {
      "id": "problem_solution",
      "role": "understanding",
      "title": { "ar": "المشكل والحل", "fr": "Problème & solution", "en": "Problem & solution" },
      "mustContain": {
        "ar": ["المشكل الحقيقي", "الحل المقترح", "لماذا الآن"],
        "fr": ["Problème réel", "Solution proposée", "Pourquoi maintenant"],
        "en": ["Real problem", "Proposed solution", "Why now"]
      }
    },
    {
      "id": "offer",
      "role": "value",
      "title": { "ar": "العرض", "fr": "Offre", "en": "Offer" },
      "mustContain": {
        "ar": ["ماذا يحصل العميل", "ماذا لا يدخل في العرض", "طريقة البدء"],
        "fr": ["Ce que le client reçoit", "Ce qui n’est pas inclus", "Comment commencer"],
        "en": ["What the customer gets", "What is not included", "How to start"]
      }
    },
    {
      "id": "proof",
      "role": "trust",
      "title": { "ar": "إثبات الثقة", "fr": "Preuves de confiance", "en": "Trust proof" },
      "mustContain": {
        "ar": ["تقييمات أو شهادات", "صور/نتائج عند توفرها", "ضمانات أو شفافية"],
        "fr": ["Avis ou témoignages", "Photos/résultats si disponibles", "Garanties ou transparence"],
        "en": ["Reviews or testimonials", "Photos/results when available", "Guarantees or transparency"]
      }
    },
    {
      "id": "process",
      "role": "confidence",
      "title": { "ar": "طريقة العمل", "fr": "Méthode", "en": "Process" },
      "mustContain": {
        "ar": ["3 خطوات فقط", "زمن أو مسار واضح", "ما يحدث بعد التواصل"],
        "fr": ["3 étapes", "Chemin clair", "Ce qui se passe après le contact"],
        "en": ["3 steps", "Clear path", "What happens after contact"]
      }
    },
    {
      "id": "faq",
      "role": "friction_reduction",
      "title": { "ar": "أسئلة مختصرة", "fr": "FAQ courte", "en": "Short FAQ" },
      "mustContain": {
        "ar": ["السعر أو طريقة الطلب عند الإمكان", "المدة", "التواصل"],
        "fr": ["Prix ou demande si possible", "Délai", "Contact"],
        "en": ["Price or request method when possible", "Timing", "Contact"]
      }
    },
    {
      "id": "final_cta",
      "role": "conversion",
      "title": { "ar": "الدعوة النهائية", "fr": "CTA final", "en": "Final CTA" },
      "mustContain": {
        "ar": ["CTA واضح", "واتساب أو نموذج", "رسالة طمأنة قصيرة"],
        "fr": ["CTA clair", "WhatsApp ou formulaire", "Message rassurant"],
        "en": ["Clear CTA", "WhatsApp or form", "Short reassurance message"]
      }
    }
  ],
  "conversionMechanics": {
    "primaryRoutes": ["whatsapp", "lead_form", "booking", "phone", "email"],
    "moroccoDefault": {
      "route": "whatsapp_or_lead_form",
      "reason": {
        "ar": "في السوق المغربي، التواصل السريع مهم، لكن الصفحة يجب أن تجمع معلومات كافية قبل المحادثة.",
        "fr": "Au Maroc, le contact rapide est important, mais la page doit collecter assez d’informations avant la conversation.",
        "en": "In Morocco, fast contact matters, but the page should collect enough information before the conversation."
      }
    },
    "rules": [
      "Use one dominant CTA per screen; secondary contact can appear as a softer option.",
      "Do not place too many contact buttons before the value is clear.",
      "For high-trust services, proof should appear before the strong conversion section."
    ]
  },
  "devicePreviewSpec": {
    "desktop": {
      "role": "show brand credibility, section order and conversion path in a wide layout",
      "minimumVisibleBlocks": ["hero", "proof", "offer", "process", "final_cta"],
      "styleRules": ["large realistic browser frame", "internal scrolling", "no explanatory paragraphs inside the mockup area"]
    },
    "mobile": {
      "role": "show mobile-first clarity and contact behavior",
      "minimumVisibleBlocks": ["hero", "sticky CTA", "proof snippet", "short offer", "FAQ/contact"],
      "styleRules": ["phone frame", "clear button tap area", "no compressed desktop layout", "Arabic text must not overlap"]
    }
  },
  "seoTrustRules": {
    "local": [
      "Use city and service intent naturally in the first screen and SEO title.",
      "Include address/service area when relevant.",
      "Add FAQ for search intent, not long generic paragraphs."
    ],
    "nationalOrOnline": [
      "Use category/value intent rather than only city wording.",
      "Show delivery/service scope clearly.",
      "Separate proof and conversion for users who do not know the brand yet."
    ],
    "trustSignals": ["reviews", "case study", "before/after where ethical", "team/founder credibility", "certification or legal clarity", "transparent process"]
  },
  "categoryProfiles": {
    "agency_service": {
      "websiteType": "trust_service_site",
      "heroAngle": {
        "ar": "نظام نمو واضح بدل خدمات تسويق متفرقة.",
        "fr": "Un système de croissance clair au lieu de services marketing dispersés.",
        "en": "A clear growth system instead of scattered marketing services."
      },
      "mustHaveSections": ["hero", "problem_solution", "offer", "proof", "process", "faq", "final_cta"],
      "trustElements": ["case studies", "audit sample", "founder expertise", "clear process", "results logic"],
      "conversionRoute": "lead_form_or_whatsapp",
      "avoid": {
        "ar": ["قائمة خدمات طويلة بلا تموقع", "وعود نتائج غير قابلة للإثبات", "CTA كثير بلا مسار"],
        "fr": ["Liste de services longue sans positionnement", "Promesses non prouvables", "Trop de CTA sans chemin"],
        "en": ["Long service list without positioning", "Unprovable promises", "Too many CTAs without a path"]
      }
    },
    "medical_beauty": {
      "websiteType": "local_seo_site",
      "heroAngle": {
        "ar": "ثقة، أمان، ووضوح قبل الحجز.",
        "fr": "Confiance, sécurité et clarté avant la prise de rendez-vous.",
        "en": "Trust, safety, and clarity before booking."
      },
      "mustHaveSections": ["hero", "proof", "offer", "process", "faq", "final_cta"],
      "trustElements": ["professional credentials", "hygiene/safety", "reviews", "consultation process", "real clinic photos"],
      "conversionRoute": "booking_or_whatsapp",
      "avoid": {
        "ar": ["صور مبالغ فيها", "وعود طبية قطعية", "غياب معلومات الثقة"],
        "fr": ["Images exagérées", "Promesses médicales absolues", "Manque de preuves de confiance"],
        "en": ["Exaggerated imagery", "Absolute medical promises", "Missing trust proof"]
      }
    },
    "cleaning_service": {
      "websiteType": "conversion_landing",
      "heroAngle": {
        "ar": "خدمة تنظيف واضحة، سهلة الحجز، ومبنية على الثقة.",
        "fr": "Un service de ménage clair, simple à réserver et basé sur la confiance.",
        "en": "A clear cleaning service that is easy to book and trust-based."
      },
      "mustHaveSections": ["hero", "proof", "offer", "process", "faq", "final_cta"],
      "trustElements": ["reviews", "team/process", "price starting point", "service area", "WhatsApp booking"],
      "conversionRoute": "whatsapp_or_booking",
      "avoid": {
        "ar": ["إخفاء السعر بالكامل", "غياب منطقة الخدمة", "نموذج طويل جداً"],
        "fr": ["Cacher totalement le prix", "Ne pas préciser la zone", "Formulaire trop long"],
        "en": ["Fully hiding price", "No service area", "Too long form"]
      }
    },
    "restaurant_food": {
      "websiteType": "catalog_showcase",
      "heroAngle": {
        "ar": "تجربة شهية وسريعة الفهم تقود إلى الحجز أو الطلب.",
        "fr": "Une expérience appétissante et claire qui mène à la réservation ou commande.",
        "en": "An appetizing and clear experience that leads to booking or ordering."
      },
      "mustHaveSections": ["hero", "offer", "proof", "process", "faq", "final_cta"],
      "trustElements": ["menu highlights", "photos", "location", "reviews", "reservation/order CTA"],
      "conversionRoute": "phone_whatsapp_or_maps",
      "avoid": {
        "ar": ["صور ضعيفة", "غياب المينيو أو الموقع", "CTA غير واضح"],
        "fr": ["Photos faibles", "Menu ou localisation absents", "CTA flou"],
        "en": ["Weak photos", "Missing menu/location", "Unclear CTA"]
      }
    },
    "ecommerce": {
      "websiteType": "catalog_showcase",
      "heroAngle": {
        "ar": "منتجات واضحة، ثقة في الدفع/التوصيل، وتجربة شراء بسيطة.",
        "fr": "Produits clairs, confiance paiement/livraison et achat simple.",
        "en": "Clear products, payment/delivery trust, and simple buying experience."
      },
      "mustHaveSections": ["hero", "offer", "proof", "faq", "final_cta"],
      "trustElements": ["delivery policy", "payment clarity", "returns", "reviews", "product photos"],
      "conversionRoute": "catalog_checkout_or_whatsapp",
      "avoid": {
        "ar": ["صور منتجات غير موحدة", "غياب سياسة التوصيل", "خطوات شراء طويلة"],
        "fr": ["Photos produit incohérentes", "Politique livraison absente", "Achat trop long"],
        "en": ["Inconsistent product photos", "Missing delivery policy", "Too many buying steps"]
      }
    },
    "real_estate": {
      "websiteType": "catalog_showcase",
      "heroAngle": {
        "ar": "مشروع عقاري واضح يبرز الموقع، الثقة، وطريقة الحجز.",
        "fr": "Un projet immobilier clair qui montre localisation, confiance et réservation.",
        "en": "A clear real estate experience showing location, trust and reservation path."
      },
      "mustHaveSections": ["hero", "offer", "proof", "process", "faq", "final_cta"],
      "trustElements": ["project location", "plans", "developer credibility", "visit booking", "legal clarity"],
      "conversionRoute": "lead_form_or_phone",
      "avoid": {
        "ar": ["صور بلا معلومات", "غياب السعر/الموقع التقريبي", "نموذج تواصل غير مؤهل"],
        "fr": ["Images sans infos", "Prix/localisation absents", "Formulaire non qualifiant"],
        "en": ["Images without info", "Missing price/location", "Unqualified lead form"]
      }
    },
    "education_training": {
      "websiteType": "trust_service_site",
      "heroAngle": {
        "ar": "مسار تعلم واضح، نتيجة مفهومة، وطريقة تسجيل سهلة.",
        "fr": "Un parcours clair, un résultat compréhensible et une inscription simple.",
        "en": "A clear learning path, understandable outcome and easy enrollment."
      },
      "mustHaveSections": ["hero", "problem_solution", "offer", "proof", "process", "faq", "final_cta"],
      "trustElements": ["program outline", "trainer credibility", "student outcomes", "schedule", "enrollment CTA"],
      "conversionRoute": "lead_form_or_whatsapp",
      "avoid": {
        "ar": ["برنامج مبهم", "غياب مستوى المتعلم", "CTA تسجيل قبل توضيح القيمة"],
        "fr": ["Programme flou", "Niveau non précisé", "Inscription avant valeur claire"],
        "en": ["Vague program", "Undefined learner level", "Enrollment CTA before clear value"]
      }
    }
  },
  "outputSchema": {
    "websiteType": "selected archetype key",
    "heroAngle": "one concise client-facing promise",
    "sections": "ordered list of recommended sections with role and micro-copy hints",
    "devicePreview": "desktop and mobile preview plan",
    "trustConversion": "proof elements and CTA route",
    "seoBasis": "local/national SEO notes without a full marketing strategy",
    "avoid": "client-facing warnings"
  },
  "fallback": {
    "summary": {
      "ar": "الموقع يجب أن يحول الفكرة إلى تجربة واضحة تقود الزائر نحو الثقة والتواصل.",
      "fr": "Le site doit transformer l’idée en expérience claire qui mène à la confiance et au contact.",
      "en": "The website should turn the idea into a clear experience that builds trust and leads to contact."
    },
    "cards": [
      {
        "title": { "ar": "هيكلة التحويل", "fr": "Structure de conversion", "en": "Conversion structure" },
        "status": { "ar": "واضحة", "fr": "Claire", "en": "Clear" },
        "insight": {
          "ar": "ابدأ بوعد واضح، إثبات ثقة، شرح مختصر، ثم CTA واحد قوي.",
          "fr": "Commencez par une promesse claire, des preuves de confiance, une explication courte, puis un CTA fort.",
          "en": "Start with a clear promise, trust proof, a short explanation, then one strong CTA."
        },
        "points": {
          "ar": ["ديسكتوب منظم", "موبايل سريع", "مسار تواصل واضح"],
          "fr": ["Desktop organisé", "Mobile rapide", "Chemin de contact clair"],
          "en": ["Organized desktop", "Fast mobile", "Clear contact path"]
        }
      }
    ],
    "final": {
      "status": { "ar": "موقع للتحويل والثقة", "fr": "Site orienté confiance & conversion", "en": "Trust and conversion website" },
      "reason": {
        "ar": "الزائر يحتاج أن يفهم العرض ويثق قبل أن يتواصل.",
        "fr": "Le visiteur doit comprendre l’offre et faire confiance avant de contacter.",
        "en": "Visitors need to understand the offer and trust it before contacting."
      },
      "nextStep": {
        "ar": "بناء معاينة ديسكتوب وموبايل للصفحة الأولى.",
        "fr": "Construire un aperçu desktop et mobile de la première page.",
        "en": "Build a desktop and mobile preview of the first page."
      }
    }
  },
  "contextKeys": ["websiteType", "hero", "sections", "desktop", "mobile", "seo", "trust", "conversion", "cta", "localIntent"]
}

stage_path.write_text(json.dumps(website, ensure_ascii=False, indent=2), encoding='utf-8')

manifest = json.loads(manifest_path.read_text(encoding='utf-8'))
manifest['version'] = '3.8.0'
manifest['lastUpgradeSummary'] = 'Started Stage 03 Website Preview with a website strategy knowledge foundation: archetypes, category profiles, section roles, device preview rules, trust/conversion and SEO basis.'
manifest.setdefault('stageMetadata', {})['website'] = {
    "version": "1.1.0",
    "upgrade": "04A",
    "purpose": "Stage 03 website preview knowledge foundation with Morocco-aware website archetypes, section architecture, device preview, trust/conversion and SEO guidance."
}
manifest.setdefault('updates', []).append({
    "upgrade": "04A",
    "name": "Stage 03 Website Preview Knowledge Foundation",
    "date": "2026-05-20",
    "scope": "Stage 03 offline website strategy data only",
    "status": "implemented"
})
manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding='utf-8')

(docs_dir/'UPGRADE_04A_STAGE03_WEBSITE_PREVIEW_KNOWLEDGE_FOUNDATION.md').write_text("""# Upgrade 04A — Stage 03 Website Preview Knowledge Foundation

## Scope
This upgrade starts Stage 03 / Website Preview from the data layer only. It does not change the dashboard renderer yet.

## Added
- Website archetypes: conversion landing, trust service site, catalog/showcase, local SEO site.
- Core website sections with role-based structure.
- Device preview rules for realistic desktop and mobile mockups.
- Trust and conversion rules for Morocco-oriented projects.
- Local/national SEO basis without turning Stage 03 into Marketing Strategy.
- Category profiles for agency/service, medical/beauty, cleaning, restaurant/food, e-commerce, real estate and education/training.

## Not touched
Stage 01, Stage 02, Factory, Gemini UI, PDF, navbar, popup flow, mobile menu and dashboard visual rendering were not changed.
""", encoding='utf-8')

(test := tests_dir/'namaa-04a-stage03-website-foundation.test.js').write_text(r"""
import fs from 'node:fs';
import assert from 'node:assert/strict';

const website = JSON.parse(fs.readFileSync('assets/data/namaa-kb/stages/website.json', 'utf8'));
const manifest = JSON.parse(fs.readFileSync('assets/data/namaa-kb/manifest.json', 'utf8'));

assert.equal(website.version, '1.1.0');
assert.equal(website.lastUpgrade, '04A Stage 03 Website Preview Knowledge Foundation');
assert.ok(website.websiteArchetypes.conversion_landing);
assert.ok(website.websiteArchetypes.trust_service_site);
assert.ok(website.devicePreviewSpec.desktop);
assert.ok(website.devicePreviewSpec.mobile);
assert.ok(Array.isArray(website.coreSections));
assert.ok(website.coreSections.length >= 7);

const requiredProfiles = ['agency_service','medical_beauty','cleaning_service','restaurant_food','ecommerce','real_estate','education_training'];
for (const key of requiredProfiles) {
  assert.ok(website.categoryProfiles[key], `Missing category profile ${key}`);
  assert.ok(website.categoryProfiles[key].websiteType, `Missing website type for ${key}`);
  assert.ok(Array.isArray(website.categoryProfiles[key].mustHaveSections), `Missing sections for ${key}`);
  assert.ok(website.categoryProfiles[key].mustHaveSections.includes('hero'), `Hero required for ${key}`);
}

assert.equal(manifest.version, '3.8.0');
assert.equal(manifest.stageMetadata.website.upgrade, '04A');
console.log('Upgrade 04A Stage 03 website knowledge foundation QA passed.');
""", encoding='utf-8')

print('patched 04A')
