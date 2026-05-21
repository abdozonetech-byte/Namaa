export const DASHBOARD_UI = {
  fr: {
    nav: {
      dashboard: 'Navigation du dashboard',
      home: 'Retour au site Namaa',
      stages: 'Étapes du projet',
      mobileStages: 'Étapes du dashboard mobile',
      exit: 'Quitter le dashboard'
    },
    aria: {
      metadata: 'Métadonnées du projet',
      rightPanel: 'Console du projet',
      workspaceViews: 'Vues du workspace',
      metrics: 'Métriques du workspace préparé',
      snapshot: 'Aperçu du projet actuel'
    },
    slots: {
      prepared: 'Emplacement prêt',
      mapPath: 'Brief → Factory → Dashboard',
      reviewHint: 'Idée prête pour une revue fondateur.'
    }
  },
  ar: {
    nav: {
      dashboard: 'تنقل لوحة المشروع',
      home: 'العودة إلى موقع نماء',
      stages: 'مراحل المشروع',
      mobileStages: 'مراحل لوحة المشروع على الهاتف',
      exit: 'الخروج من لوحة المشروع'
    },
    aria: {
      metadata: 'معلومات المشروع',
      rightPanel: 'لوحة متابعة المشروع',
      workspaceViews: 'طرق عرض مساحة العمل',
      metrics: 'مؤشرات مساحة العمل الجاهزة',
      snapshot: 'لمحة عن المشروع الحالي'
    },
    slots: {
      prepared: 'مكان جاهز',
      mapPath: 'الموجز ← المصنع ← لوحة المشروع',
      reviewHint: 'فكرة جاهزة لمراجعة المؤسس.'
    }
  },
  en: {
    nav: {
      dashboard: 'Dashboard navigation',
      home: 'Back to Namaa site',
      stages: 'Project stages',
      mobileStages: 'Mobile dashboard stages',
      exit: 'Exit dashboard'
    },
    aria: {
      metadata: 'Project metadata',
      rightPanel: 'Project console',
      workspaceViews: 'Workspace views',
      metrics: 'Prepared workspace metrics',
      snapshot: 'Current project snapshot'
    },
    slots: {
      prepared: 'Prepared slot',
      mapPath: 'Brief → Factory → Dashboard',
      reviewHint: 'Idea ready for founder review.'
    }
  }
};

export function ui(lang = 'fr') {
  return DASHBOARD_UI[lang] || DASHBOARD_UI.fr;
}
