(function(){
  'use strict';
  const founderUrl = 'https://www.linkedin.com/in/elboubakry-abdessamad-a77360192/';
  const LANG_KEY = 'namaa_lang';
  const copies = {
    fr: {
      float:'Assistant Namaa', title:'Assistant Namaa', status:'Prêt à aider', intro:'Je peux expliquer Namaa, clarifier votre idée ou vous guider vers le brief projet.',
      chips:['C’est quoi Namaa ?','Quelles sorties ?','Aide-moi à démarrer'], input:'Écrivez votre idée ou question...', send:'Envoyer', voice:'Mode vocal compact',
      start:'Démarrer mon projet', founder:'Contacter le fondateur', you:'Vous', namaa:'Namaa',
      replies:{
        namaa:'Namaa est un Project Factory IA: vous donnez une idée, puis Namaa prépare une vision structurée avec concept, identité, aperçu web, marketing et direction créative.',
        outputs:'Namaa prépare 5 sorties principales: concept projet, identité de marque, aperçu site web, stratégie marketing et studio créatif.',
        start:'Parfait. Je peux ouvrir le brief maintenant: vous répondez à quelques questions, puis Namaa prépare votre dashboard projet.',
        project:'Bonne idée. Pour la structurer, commencez par le nom du projet, le domaine, la ville ou marché, puis la langue du résultat.',
        founder:'Pour une lecture stratégique plus profonde, vous pouvez contacter le fondateur Elboubakry Abdessamad.',
        default:'Je peux vous aider sur Namaa, les sorties du dashboard, ou transformer votre idée en brief clair. Donnez-moi votre idée en une phrase.'
      },
      voiceTitle:'Voice Namaa', voiceState:'Prêt pour une question courte', voiceHint:'Mode vocal léger: expliquez votre idée ou posez une question sur Namaa.', voiceListen:'Parler', voiceType:'Écrire', voiceClose:'Fermer',
      typePlaceholder:'Écrivez votre question...', listening:'Je vous écoute...', thinking:'Je prépare une réponse...', speaking:'Réponse de Namaa...', limit:'Pour aller plus loin, démarrez un projet ou contactez le fondateur.'
    },
    en: {
      float:'Namaa Assistant', title:'Namaa Assistant', status:'Ready to help', intro:'I can explain Namaa, clarify your idea, or guide you to the project brief.',
      chips:['What is Namaa?','What outputs?','Help me start'], input:'Write your idea or question...', send:'Send', voice:'Compact voice mode',
      start:'Start my project', founder:'Contact founder', you:'You', namaa:'Namaa',
      replies:{
        namaa:'Namaa is an AI Project Factory: you share an idea, and Namaa prepares a structured project vision with concept, brand, website preview, marketing and creative direction.',
        outputs:'Namaa prepares 5 main outputs: project concept, brand identity, website preview, marketing strategy and creative studio.',
        start:'Great. I can open the brief now: answer a few questions, then Namaa prepares your project dashboard.',
        project:'Good idea. To structure it, start with the project name, field, city or market, and the result language.',
        founder:'For a deeper strategic review, you can contact the founder Elboubakry Abdessamad.',
        default:'I can help with Namaa, dashboard outputs, or turning your idea into a clear brief. Share your idea in one sentence.'
      },
      voiceTitle:'Namaa Voice', voiceState:'Ready for a short question', voiceHint:'Light voice mode: explain your idea or ask about Namaa.', voiceListen:'Talk', voiceType:'Type', voiceClose:'Close',
      typePlaceholder:'Write your question...', listening:'Listening...', thinking:'Preparing a reply...', speaking:'Namaa is replying...', limit:'To go deeper, start a project or contact the founder.'
    },
    ar: {
      float:'مساعد نماء', title:'مساعد نماء', status:'جاهز للمساعدة', intro:'أستطيع شرح نماء، تنظيم فكرتك، أو توجيهك لبدء brief المشروع.',
      chips:['ما هو نماء؟','ما هي المخرجات؟','ساعدني أبدأ'], input:'اكتب فكرتك أو سؤالك...', send:'إرسال', voice:'وضع صوتي مختصر',
      start:'ابدأ مشروعي', founder:'تواصل مع المؤسس', you:'أنت', namaa:'نماء',
      replies:{
        namaa:'نماء هو مصنع مشاريع بالذكاء الاصطناعي: تدخل فكرة، ثم يحولها إلى رؤية منظمة تشمل المفهوم، الهوية، تصور الموقع، التسويق، والاتجاه الإبداعي.',
        outputs:'نماء يجهز 5 مخرجات رئيسية: مفهوم المشروع، هوية العلامة، تصور الموقع، استراتيجية التسويق، والاستوديو الإبداعي.',
        start:'ممتاز. أستطيع فتح brief الآن: تجيب على بعض الأسئلة، ثم يجهز نماء dashboard المشروع.',
        project:'فكرة جيدة. لتنظيمها، نبدأ باسم المشروع، المجال، المدينة أو السوق، ولغة النتيجة.',
        founder:'لتحليل استراتيجي أعمق، يمكنك التواصل مع المؤسس Elboubakry Abdessamad.',
        default:'أستطيع مساعدتك في فهم نماء، مخرجات dashboard، أو تحويل فكرتك إلى brief واضح. اكتب فكرتك في جملة واحدة.'
      },
      voiceTitle:'صوت نماء', voiceState:'جاهز لسؤال قصير', voiceHint:'وضع صوتي خفيف: اشرح فكرتك أو اسأل عن نماء.', voiceListen:'تحدث', voiceType:'اكتب', voiceClose:'إغلاق',
      typePlaceholder:'اكتب سؤالك...', listening:'أستمع إليك...', thinking:'أحضر إجابة...', speaking:'نماء يجيب...', limit:'للتعمق أكثر، ابدأ مشروعاً أو تواصل مع المؤسس.'
    }
  };
  function lang(){
    try{return localStorage.getItem(LANG_KEY) || localStorage.getItem('namaa_language') || document.documentElement.lang || 'fr';}catch(e){return 'fr';}
  }
  function dict(){return copies[lang()] || copies.fr;}
  function isStartIntent(text){ return /(start|begin|démarrer|commencer|projet|project|ابدأ|بدء|مشروع)/i.test(text || ''); }
  function replyFor(text){
    const t = (text || '').toLowerCase(); const d = dict().replies;
    if(/contact|founder|fondateur|linkedin|مؤسس|تواصل/.test(t)) return d.founder;
    if(/output|sortie|dashboard|stage|مخرجات|نتيجة|نتائج/.test(t)) return d.outputs;
    if(isStartIntent(t)) return d.start;
    if(/namaa|نماء|quoi|what|شنو|ما هو/.test(t)) return d.namaa;
    if(t.length > 8) return d.project;
    return d.default;
  }
  function addMsg(body, type, text){
    const msg = document.createElement('div');
    msg.className = 'chat-message ' + (type === 'user' ? 'user' : 'bot') + ' smart-chat-message';
    msg.textContent = text;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
    if(window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      gsap.fromTo(msg,{autoAlpha:0,y:8,scale:.98},{autoAlpha:1,y:0,scale:1,duration:.26,ease:'power2.out'});
    }
  }
  function openBrief(idea){
    try{ if(idea) localStorage.setItem('namaa_project_idea', idea); }catch(e){}
    if(window.openProjectPopup) window.openProjectPopup(idea ? {idea} : undefined);
    else window.location.href = 'factory.html';
  }
  function enhanceChat(){
    const panel = document.getElementById('namaaChatPanel');
    const floatBtn = document.getElementById('namaaChatFloat');
    const body = panel && panel.querySelector('.namaa-chat-body');
    const form = document.getElementById('namaaChatMiniForm');
    const input = document.getElementById('namaaChatMiniInput');
    const start = document.getElementById('chatStartProject');
    const voice = document.getElementById('openNamaaVoice');
    if(!panel || !body || !form || !input) return;
    panel.classList.add('namaa-chat-nextgen');
    const d = dict();
    const floatText = floatBtn && floatBtn.querySelector('span'); if(floatText) floatText.textContent = d.float;
    const title = panel.querySelector('.namaa-chat-title-wrap strong'); if(title) title.textContent = d.title;
    const status = panel.querySelector('.chat-status span'); if(status) status.textContent = d.status;
    input.placeholder = d.input;
    if(start) start.textContent = d.start;
    const founder = panel.querySelector('.chat-action-secondary'); if(founder) founder.textContent = d.founder;
    if(voice) voice.querySelector('span').textContent = d.voice;
    body.innerHTML = '';
    addMsg(body, 'bot', d.intro);
    const chips = document.createElement('div');
    chips.className = 'namaa-chat-smart-chips';
    d.chips.forEach(label => {
      const b = document.createElement('button'); b.type='button'; b.textContent = label;
      b.addEventListener('click', function(){
        addMsg(body, 'user', label);
        window.setTimeout(function(){ addMsg(body,'bot',replyFor(label)); }, 220);
      });
      chips.appendChild(b);
    });
    body.appendChild(chips);
    form.addEventListener('submit', function(event){
      event.preventDefault(); event.stopImmediatePropagation();
      const value = input.value.trim(); if(!value) return;
      input.value = '';
      addMsg(body, 'user', value);
      window.setTimeout(function(){
        addMsg(body, 'bot', replyFor(value));
        if(isStartIntent(value)) panel.classList.add('is-ready-to-start');
      }, 260);
    }, true);
    start && start.addEventListener('click', function(ev){
      ev.preventDefault(); ev.stopImmediatePropagation();
      panel.classList.remove('is-open'); panel.setAttribute('aria-hidden','true');
      floatBtn && floatBtn.classList.remove('is-hidden');
      openBrief(input.value.trim());
    }, true);
  }
  function enhanceVoice(){
    const overlay = document.getElementById('namaaVoiceOverlay'); if(!overlay) return;
    overlay.classList.add('namaa-voice-nextgen');
    const d = dict();
    const title = document.getElementById('namaaVoiceTitle'); if(title) title.textContent = d.voiceTitle;
    const state = document.getElementById('namaaVoiceState'); if(state) state.textContent = d.voiceState;
    const hint = document.getElementById('namaaVoiceHint'); if(hint) hint.textContent = d.voiceHint;
    const listen = document.getElementById('namaaVoiceListen'); if(listen) listen.textContent = d.voiceListen;
    const type = document.getElementById('namaaVoiceTypeToggle'); if(type) type.textContent = d.voiceType;
    const input = document.getElementById('namaaVoiceTypeInput'); if(input) input.placeholder = d.typePlaceholder;
    const userLabel = overlay.querySelector('.namaa-voice-transcript div:first-child span'); if(userLabel) userLabel.textContent = d.you;
    const answerLabel = overlay.querySelector('.namaa-voice-transcript div:nth-child(2) span'); if(answerLabel) answerLabel.textContent = d.namaa;
    const founder = overlay.querySelector('.voice-founder-cta'); if(founder) founder.textContent = d.founder;
    const project = overlay.querySelector('.voice-project-cta'); if(project) project.textContent = d.start;
    const close = overlay.querySelector('.namaa-voice-close'); if(close) close.setAttribute('aria-label', d.voiceClose);
    if(!overlay.querySelector('.namaa-voice-quick-prompts')){
      const quick = document.createElement('div'); quick.className = 'namaa-voice-quick-prompts';
      d.chips.forEach(label => {
        const b = document.createElement('button'); b.type='button'; b.textContent = label;
        b.addEventListener('click', function(){
          const user = document.getElementById('namaaVoiceUserText'); const ans = document.getElementById('namaaVoiceAnswerText');
          if(user) user.textContent = label; if(ans) ans.textContent = replyFor(label);
          if(window.speakNamaa) window.speakNamaa(replyFor(label));
        });
        quick.appendChild(b);
      });
      const stage = overlay.querySelector('.namaa-voice-stage'); stage && stage.insertAdjacentElement('afterend', quick);
    }
  }
  function mount(){ enhanceChat(); enhanceVoice(); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  window.addEventListener('namaa:language-change', mount);
})();
