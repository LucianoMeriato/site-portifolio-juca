(function(){
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();

(function(){
  const intro = document.getElementById('intro');
  if (!intro) return;

  let closed = false;

  function close(){
    if (closed) return;
    closed = true;
    window.scrollTo(0, 0);
    intro.classList.add('hidden');
    setTimeout(() => intro.remove(), 760);
    window.removeEventListener('wheel', onWheel, { passive:true });
    window.removeEventListener('touchstart', onTouch, { passive:true });
    window.removeEventListener('keydown', onKey);
  }

  function onWheel(){ close(); }
  function onTouch(){ close(); }
  function onKey(e){
    const keys = ["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"," "];
    if (keys.includes(e.key)) close();
  }

  window.addEventListener('wheel', onWheel, { passive:true });
  window.addEventListener('touchstart', onTouch, { passive:true });
  window.addEventListener('keydown', onKey);
  intro.addEventListener('click', close);
})();

(function(){
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.12 });

  items.forEach(el => io.observe(el));
})();

(function(){
  const imgs = document.querySelectorAll('img[data-mshot]');
  if (!imgs.length) return;

  imgs.forEach((img) => {
    const url = img.getAttribute('data-mshot');
    if (!url) return;
    const encoded = encodeURIComponent(url);
    img.src = `https://s.wordpress.com/mshots/v1/${encoded}?w=1200`;
  });
})();

(function(){
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.reset();

    const btn = form.querySelector('button[type="submit"]');
    if (!btn) return;

    const original = btn.textContent;
    btn.textContent = "OK";
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
    }, 900);
  });
})();

(function(){
  const dict = {
    pt: {
      intro_hint: "Role para entrar",
      brand_tag: "Engenharia de Software",
      nav_about: "Sobre",
      nav_qualities: "Qualidades",
      nav_stack: "Stack",
      nav_edu: "Formação",
      nav_projects: "Projetos",
      nav_contact: "Contato",
      hero_kicker: "Portfólio",
      hero_headline: "Engenharia de Software ",
      hero_sub: "Eu sou Luciano Henrique Meriato Junior — Engenharia de Software (FIAP • 2024–2027). Estudante proativo, responsável e com aprendizado rápido, buscando evoluir com consistência e entregar resultados.",
      cta_projects: "Ver projetos",
      cta_about: "Quem sou",
      cta_email: "Email",
      profile_line: "Engenharia de Software • São Paulo – SP",
      badge_profile: "Perfil",
      pill_proactive: "Proativo",
      pill_team: "Trabalho em grupo",
      pill_leadership: "Liderança",
      pill_listener: "Ouvinte",
      pill_problem: "Resolução de problemas",
      stat_fiap: "FIAP",
      stat_english: "Inglês",
      stat_freelas_val: "Freelas",
      stat_freelas_lbl: "Aberto a projetos",
      goal_title: "Objetivo",
      goal_badge: "Carreira",
      goal_text: "Em busca da primeira oportunidade profissional para iniciar carreira e crescer dentro da empresa.",
      about_title: "Sobre",
      about_subtitle: "Quem eu sou e o que eu faço",
      about_who_title: "Quem sou eu",
      about_who_text: "Estudante de Engenharia de Software na FIAP, com forte vontade de aprender e desenvolver carreira na área. Proativo, responsável e com aprendizado rápido, buscando evoluir com consistência e entregar resultados.",
      about_do_title: "O que eu faço",
      about_do_text: "Desenvolvimento de interfaces e projetos com foco em clareza, organização e boa experiência do usuário.",
      qualities_title: "Qualidades",
      qualities_subtitle: "Soft skills",
      q1_title: "Proatividade",
      q1_text: "Antecipação, organização e ação rápida para resolver.",
      q2_title: "Trabalho em grupo",
      q2_text: "Comunicação clara e colaboração em equipe.",
      q3_title: "Liderança e escuta",
      q3_text: "Escuta ativa e direcionamento quando necessário.",
      framework_title: "Soft Skills (framework)",
      framework_subtitle: "Nome + descrição",
      f1: "Mentalidade proativa para antecipar resultados.",
      f2: "Disposição para questionar o status quo.",
      f3: "Ler e responder à dinâmica do time.",
      f4: "Decidir com base em conhecimento e contexto.",
      f5: "Comunicação para alinhar stakeholders.",
      f6: "Vontade de aprender e se adaptar.",
      f7: "Agilidade com consistência de estratégia.",
      f8: "Comunicação para inspirar e ganhar apoio.",
      f9: "Soluções e planos inovadores conforme a necessidade.",
      stack_title: "Stack (conhecimento básico)",
      stack_subtitle: "Tecnologias que já vi na faculdade e consigo usar no nível básico.",
      edu_title: "Formação",
      edu_subtitle: "Linha do tempo rápida.",
      edu1_title: "Engenharia de Software",
      edu1_text: "FIAP • 2024 – 2027 (em andamento)",
      edu2_title: "Ensino Médio",
      edu2_text: "Colégio dos Santos Anjos • Varginha",
      edu3_title: "Idiomas",
      edu3_text: "Inglês intermediário",
      edu4_title: "Contato profissional",
      edu4_text: "Email principal:",
      projects_title: "Projetos",
      projects_subtitle: "Somente 2 — com thumbnail automático (mShots).",
      p1_title: "+Potencial (Site)",
      p1_text: "Layout moderno com foco em UX/UI, navegação suave e hierarquia visual clara.",
      p2_tag: "Cartório",
      p2_title: "Cartório (Site)",
      p2_text: "Site institucional com visual limpo, organização de conteúdo e apresentação profissional de serviços.",
      p3_tag: "Formula E",
      p3_title: "Formula E (Site)",
      p3_text: "Projeto em React com visual moderno e foco em componentes, navegação e UI limpa.",
      btn_site: "Site",
      contact_title: "Contato",
      contact_subtitle: "Links diretos.",
      contact_prof_title: "Contato profissional",
      link_email_title: "Email",
      link_phone_title: "Telefone",
      link_open: "Abrir",
      link_call: "Ligar",
      msg_title: "Mensagem",
      form_name: "Nome",
      form_email: "Email",
      form_msg: "Mensagem",
      ph_name: "Seu nome",
      ph_email: "seuemail@exemplo.com",
      ph_msg: "Escreva sua mensagem...",
      form_send: "Enviar",
      form_note: "Este formulário é apenas demonstração (sem backend)."
    },
    en: {
      intro_hint: "Scroll to enter",
      brand_tag: "Software Engineering",
      nav_about: "About",
      nav_qualities: "Strengths",
      nav_stack: "Stack",
      nav_edu: "Education",
      nav_projects: "Projects",
      nav_contact: "Contact",
      hero_kicker: "Portfolio",
      hero_headline: "Software Engineering",
      hero_sub: "I’m Luciano Henrique Meriato Junior — Software Engineering (FIAP • 2024–2027). Proactive, responsible, quick learner, aiming to grow consistently and deliver results.",
      cta_projects: "View projects",
      cta_about: "About me",
      cta_email: "Email",
      profile_line: "Software Engineering • São Paulo – SP",
      badge_profile: "Profile",
      pill_proactive: "Proactive",
      pill_team: "Teamwork",
      pill_leadership: "Leadership",
      pill_listener: "Listener",
      pill_problem: "Problem solving",
      stat_fiap: "FIAP",
      stat_english: "English",
      stat_freelas_val: "Freelance",
      stat_freelas_lbl: "Open to projects",
      goal_title: "Goal",
      goal_badge: "Career",
      goal_text: "Looking for my first professional opportunity to start my career and grow within the company.",
      about_title: "About",
      about_subtitle: "Who I am and what I do",
      about_who_title: "Who I am",
      about_who_text: "Software Engineering student at FIAP, eager to learn and build a career in the field. Proactive, responsible, quick learner, aiming to grow consistently and deliver results.",
      about_do_title: "What I do",
      about_do_text: "Building interfaces and projects focused on clarity, organization, and a solid user experience.",
      qualities_title: "Strengths",
      qualities_subtitle: "Soft skills",
      q1_title: "Proactivity",
      q1_text: "Anticipation, organization, and fast action to solve.",
      q2_title: "Teamwork",
      q2_text: "Clear communication and collaboration.",
      q3_title: "Leadership & listening",
      q3_text: "Active listening and direction when needed.",
      framework_title: "Soft Skills (framework)",
      framework_subtitle: "Name + description",
      f1: "A proactive mindset to anticipate outcomes.",
      f2: "Willingness to challenge the status quo.",
      f3: "Read and respond to team dynamics.",
      f4: "Decide based on knowledge and context.",
      f5: "Communicate to align stakeholders.",
      f6: "Willingness to learn and adapt.",
      f7: "Speed with strategic consistency.",
      f8: "Communicate to inspire and gain support.",
      f9: "Innovative solutions and plans as needed.",
      stack_title: "Stack (basic knowledge)",
      stack_subtitle: "Technologies I’ve seen in college and can use at a basic level.",
      edu_title: "Education",
      edu_subtitle: "Quick timeline.",
      edu1_title: "Software Engineering",
      edu1_text: "FIAP • 2024 – 2027 (in progress)",
      edu2_title: "High School",
      edu2_text: "Colégio dos Santos Anjos • Varginha",
      edu3_title: "Languages",
      edu3_text: "Intermediate English",
      edu4_title: "Professional contact",
      edu4_text: "Primary email:",
      projects_title: "Projects",
      projects_subtitle: "Only 2 — automatic thumbnail (mShots).",
      p1_title: "+Potencial (Website)",
      p1_text: "Modern layout focused on UX/UI, smooth navigation, and clear visual hierarchy.",
      p2_tag: "Notary",
      p2_title: "Notary (Website)",
      p2_text: "Institutional website with clean visuals, organized content, and professional service presentation.",
      p3_tag: "Formula E",
      p3_title: "Formula E (Website)",
      p3_text: "React project with a modern UI focused on components, navigation, and clean interfaces.",
      btn_site: "Website",
      contact_title: "Contact",
      contact_subtitle: "Direct links.",
      contact_prof_title: "Professional contact",
      link_email_title: "Email",
      link_phone_title: "Phone",
      link_open: "Open",
      link_call: "Call",
      msg_title: "Message",
      form_name: "Name",
      form_email: "Email",
      form_msg: "Message",
      ph_name: "Your name",
      ph_email: "your@email.com",
      ph_msg: "Write your message...",
      form_send: "Send",
      form_note: "This form is a demo (no backend)."
    },
    es: {
      intro_hint: "Desplázate para entrar",
      brand_tag: "Ingeniería de Software",
      nav_about: "Sobre mí",
      nav_qualities: "Cualidades",
      nav_stack: "Stack",
      nav_edu: "Formación",
      nav_projects: "Proyectos",
      nav_contact: "Contacto",
      hero_kicker: "Portafolio",
      hero_headline: "Ingeniería de Software.",
      hero_sub: "Soy Luciano Henrique Meriato Junior — Ingeniería de Software (FIAP • 2024–2027). Proactivo, responsable y con aprendizaje rápido, buscando evolucionar con consistencia y entregar resultados.",
      cta_projects: "Ver proyectos",
      cta_about: "Quién soy",
      cta_email: "Email",
      profile_line: "Ingeniería de Software • São Paulo – SP",
      badge_profile: "Perfil",
      pill_proactive: "Proactivo",
      pill_team: "Trabajo en equipo",
      pill_leadership: "Liderazgo",
      pill_listener: "Escucha",
      pill_problem: "Resolución de problemas",
      stat_fiap: "FIAP",
      stat_english: "Inglés",
      stat_freelas_val: "Freelas",
      stat_freelas_lbl: "Abierto a proyectos",
      goal_title: "Objetivo",
      goal_badge: "Carrera",
      goal_text: "Busco mi primera oportunidad profesional para iniciar mi carrera y crecer dentro de la empresa.",
      about_title: "Sobre mí",
      about_subtitle: "Quién soy y qué hago",
      about_who_title: "Quién soy",
      about_who_text: "Estudiante de Ingeniería de Software en FIAP, con muchas ganas de aprender y desarrollar carrera en el área. Proactivo, responsable y con aprendizaje rápido, buscando evolucionar con consistencia y entregar resultados.",
      about_do_title: "Qué hago",
      about_do_text: "Desarrollo de interfaces y proyectos con foco en claridad, organización y buena experiencia de usuario.",
      qualities_title: "Cualidades",
      qualities_subtitle: "Soft skills",
      q1_title: "Proactividad",
      q1_text: "Anticipación, organización y acción rápida para resolver.",
      q2_title: "Trabajo en equipo",
      q2_text: "Comunicación clara y colaboración.",
      q3_title: "Liderazgo y escucha",
      q3_text: "Escucha activa y dirección cuando es necesario.",
      framework_title: "Soft Skills (framework)",
      framework_subtitle: "Nombre + descripción",
      f1: "Mentalidad proactiva para anticipar resultados.",
      f2: "Disposición para cuestionar el status quo.",
      f3: "Leer y responder a la dinámica del equipo.",
      f4: "Decidir con base en conocimiento y contexto.",
      f5: "Comunicación para alinear stakeholders.",
      f6: "Ganas de aprender y adaptarse.",
      f7: "Agilidad con consistencia estratégica.",
      f8: "Comunicación para inspirar y ganar apoyo.",
      f9: "Soluciones y planes innovadores según la necesidad.",
      stack_title: "Stack (conocimiento básico)",
      stack_subtitle: "Tecnologías que vi en la facultad y puedo usar a nivel básico.",
      edu_title: "Formación",
      edu_subtitle: "Línea de tiempo rápida.",
      edu1_title: "Ingeniería de Software",
      edu1_text: "FIAP • 2024 – 2027 (en curso)",
      edu2_title: "Bachillerato",
      edu2_text: "Colégio dos Santos Anjos • Varginha",
      edu3_title: "Idiomas",
      edu3_text: "Inglés intermedio",
      edu4_title: "Contacto profesional",
      edu4_text: "Email principal:",
      projects_title: "Proyectos",
      projects_subtitle: "Solo 2 — miniatura automática (mShots).",
      p1_title: "+Potencial (Sitio)",
      p1_text: "Layout moderno con foco en UX/UI, navegación suave y jerarquía visual clara.",
      p2_tag: "Cartorio",
      p2_title: "Cartório (Sitio)",
      p2_text: "Sitio institucional con visual limpio, organización de contenido y presentación profesional de servicios.",
      btn_site: "Sitio",
      contact_title: "Contacto",
      contact_subtitle: "Enlaces directos.",
      contact_prof_title: "Contacto profesional",
      link_email_title: "Email",
      link_phone_title: "Teléfono",
      link_open: "Abrir",
      link_call: "Llamar",
      msg_title: "Mensaje",
      form_name: "Nombre",
      form_email: "Email",
      form_msg: "Mensaje",
      ph_name: "Tu nombre",
      ph_email: "tu@email.com",
      ph_msg: "Escribe tu mensaje...",
      form_send: "Enviar",
      form_note: "Este formulario es una demo (sin backend)."
    }
  };

  const langBtn = document.getElementById('langBtn');
  const langMenu = document.getElementById('langMenu');
  const langLabel = document.getElementById('langLabel');

  function applyLang(lang){
    const pack = dict[lang] || dict.pt;
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (pack[key] !== undefined) el.textContent = pack[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (pack[key] !== undefined) el.setAttribute('placeholder', pack[key]);
    });

    if (langLabel) langLabel.textContent = lang.toUpperCase();
    localStorage.setItem("luciano_lang", lang);
  }

  function toggleMenu(force){
    const open = typeof force === "boolean" ? force : !langMenu.classList.contains('open');
    langMenu.classList.toggle('open', open);
    langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (langBtn && langMenu){
    langBtn.addEventListener('click', () => toggleMenu());
    document.addEventListener('click', (e) => { if (!e.target.closest('.lang')) toggleMenu(false); });
    langMenu.querySelectorAll('button[data-lang]').forEach((b) => {
      b.addEventListener('click', () => {
        applyLang(b.getAttribute('data-lang'));
        toggleMenu(false);
      });
    });

    const saved = localStorage.getItem("luciano_lang") || "pt";
    applyLang(saved);
  }
})();
