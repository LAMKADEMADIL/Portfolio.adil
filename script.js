/* ===== EMAILJS INIT ===== */
emailjs.init("SZSCM_-vAGeSv6BWn");

/* ===== PARTICLES ===== */
function createParticles() {
  const container = document.getElementById("particles");
  const count = 30;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: ${Math.random() * 0.5 + 0.1};
      background: ${Math.random() > 0.5 ? "#2563eb" : "#3b82f6"};
    `;
    container.appendChild(p);
  }
}
createParticles();

/* ===== HEADER SCROLL EFFECT ===== */
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
  updateActiveNav();
  toggleBackToTop();
});

/* ===== MOBILE MENU ===== */
const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("open");
  navMenu.classList.toggle("open");
});

// Close menu on nav link click
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    menuBtn.classList.remove("open");
    navMenu.classList.remove("open");
  });
});

/* ===== ACTIVE NAV LINK ===== */
function updateActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("data-section") === currentSection) {
      link.classList.add("active");
    }
  });
}

/* ===== SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add("visible");
      }, index * 80);
      animateSkillBars(entry.target);
    }
  });
}, { threshold: 0.04, rootMargin: "0px 0px -20px 0px" });

document.querySelectorAll(".reveal").forEach(el => {
  revealObserver.observe(el);
});

/* ===== ANIMATE SKILL BARS ===== */
function animateSkillBars(el) {
  const bars = el.querySelectorAll ? el.querySelectorAll(".skill-bar-fill") : [];
  bars.forEach(bar => {
    setTimeout(() => {
      bar.classList.add("animated");
    }, 300);
  });
}

// Also observe skill bars independently
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bars = entry.target.querySelectorAll(".skill-bar-fill");
      bars.forEach((bar, i) => {
        setTimeout(() => {
          bar.classList.add("animated");
        }, i * 150);
      });
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".skills-category").forEach(cat => {
  skillObserver.observe(cat);
});

/* ===== SKILLS FILTER ===== */
const skillFilterBtns = document.querySelectorAll(".skills-filter-btn");
const skillCategories = document.querySelectorAll(".skills-category[data-category]");
const skillsBento = document.querySelector(".skills-bento");

skillFilterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");

    skillFilterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    if (skillsBento) {
      skillsBento.classList.toggle("single-view", filter !== "all");
    }

    skillCategories.forEach(cat => {
      const match = filter === "all" || cat.getAttribute("data-category") === filter;
      cat.classList.toggle("is-hidden", !match);
      if (match) {
        cat.classList.add("visible");
        animateSkillBars(cat);
      }
    });
  });
});

/* ===== TYPEWRITER EFFECT ===== */
const titles = [
  "Web Full Stack",
  "Mobile (React Native)",
  "Desktop (Electron.js)",
  "Firebase Developer",
  "Junior"
];

let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const dynamicTitle = document.getElementById("dynamic-title");

function typeWriter() {
  if (!dynamicTitle) return;
  const currentTitle = titles[titleIndex];

  if (isDeleting) {
    dynamicTitle.textContent = currentTitle.substring(0, charIndex - 1);
    charIndex--;
  } else {
    dynamicTitle.textContent = currentTitle.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === currentTitle.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
    speed = 400;
  }

  setTimeout(typeWriter, speed);
}
typeWriter();

/* ===== BACK TO TOP ===== */
const backToTop = document.getElementById("back-to-top");

function toggleBackToTop() {
  if (window.scrollY > 400) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
}

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ===== EMAILJS FORM ===== */
const form = document.getElementById("contact-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const btn = form.querySelector("button[type='submit']");
  btn.textContent = "Envoi en cours...";
  btn.disabled = true;

  emailjs.sendForm("service_pe5le1b", "template_lnkqs6p", this)
    .then(() => {
      btn.textContent = "✅ Message envoyé !";
      btn.style.background = "linear-gradient(135deg, #22c55e, #16a34a)";
      form.reset();
      setTimeout(() => {
        btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Envoyer le message`;
        btn.style.background = "";
        btn.disabled = false;
      }, 3000);
    }, (error) => {
      console.error("FAILED...", error);
      btn.textContent = "❌ Erreur, réessayez";
      btn.style.background = "linear-gradient(135deg, #ef4444, #dc2626)";
      setTimeout(() => {
        btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Envoyer le message`;
        btn.style.background = "";
        btn.disabled = false;
      }, 3000);
    });
});

/* ===== CUSTOM CONFIRM MODAL LOGIC ===== */
const confirmModal = document.getElementById("custom-confirm-modal");
const confirmTitle = document.getElementById("confirm-title");
const confirmMessage = document.getElementById("confirm-message");
const confirmOkBtn = document.getElementById("confirm-ok-btn");
const confirmCancelBtn = document.getElementById("confirm-cancel-btn");

function showCustomConfirm(title, message) {
  return new Promise((resolve) => {
    confirmTitle.textContent = title;
    confirmMessage.textContent = message;
    confirmModal.classList.add("active");

    const handleOk = () => {
      confirmModal.classList.remove("active");
      cleanup();
      resolve(true);
    };

    const handleCancel = () => {
      confirmModal.classList.remove("active");
      cleanup();
      resolve(false);
    };

    const cleanup = () => {
      confirmOkBtn.removeEventListener("click", handleOk);
      confirmCancelBtn.removeEventListener("click", handleCancel);
    };

    confirmOkBtn.addEventListener("click", handleOk);
    confirmCancelBtn.addEventListener("click", handleCancel);
  });
}

// Update functions to handle async confirmation
async function confirmSend() {
  const result = await showCustomConfirm("Envoi de message", "Êtes-vous sûr d'envoyer le message ?");
  if (result) {
    // Manually trigger form submit if needed or handle in form listener
    // For the button onclick, we should return false to stop native and handle manually
  }
  return result;
}

async function handleLinkClick(e, title, message) {
  e.preventDefault();
  const url = e.currentTarget.href;
  const result = await showCustomConfirm(title, message);
  if (result) {
    window.open(url, "_blank");
  }
}

// Redirect functions
function downloadCV(e) { handleLinkClick(e, "Téléchargement", "Voulez-vous télécharger le CV ?"); }
function openlinkdin(e) { handleLinkClick(e, "LinkedIn", "Voulez-vous ouvrir mon profil LinkedIn ?"); }
function opengithub(e) { handleLinkClick(e, "GitHub", "Voulez-vous ouvrir mon profil GitHub ?"); }
function opengit(e) { handleLinkClick(e, "Git", "Voulez-vous ouvrir mon ملف Git ؟"); }
function openfacebook(e) { handleLinkClick(e, "Facebook", "Voulez-vous ouvrir mon profil Facebook ?"); }
function openintagram(e) { handleLinkClick(e, "Instagram", "Voulez-vous ouvrir mon profil Instagram ?"); }
function ovriresite(e) { handleLinkClick(e, "Pepsi Site", "Voulez-vous ouvrir mon site web Pepsi ?"); }


/* ===== SMOOTH HOVER TILT ON CARDS ===== */
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".glass-card:not(.timeline-content)").forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* ===== SAS APP SHOWCASE & GUIDE ===== */
const SAS_SHOWCASE_DATA = {
  directeur: {
    platform: "Application Desktop (Electron.js) — Espace Directeur",
    summary: "Pilotage complet de l'établissement : gestion des formateurs, import intelligent d'emplois du temps, sécurité des comptes et calcul/export des notes de discipline.",
    isMobile: false,
    steps: [
      { title: "1. Connexion & Import", text: "Importer les formateurs et l'emploi du temps global (PDF ou Excel) en quelques clics." },
      { title: "2. Sécurité & Suivi", text: "Réinitialiser les mots de passe des formateurs et suivre les absences par groupe." },
      { title: "3. Notes & Export", text: "Consulter les notes finales calculées automatiquement (/20) et exporter vers Excel." }
    ],
    screens: [
      {
        src: "images_project/Capture d'écran 2026-10-12 232027.png",
        title: "Accueil — Choix d'espace",
        caption: "Page d'entrée de l'application Desktop permettant de choisir entre l'espace Directeur et l'espace Gestionnaire."
      },
      {
        src: "images_project/Capture d'écran 2026-10-12 232900.png",
        title: "Connexion Directeur",
        caption: "Authentification sécurisée avec email ou matricule et mot de passe pour accéder au tableau de bord."
      },
      {
        src: "images_project/Capture d'écran 2026-10-12 232954.png",
        title: "Tableau de bord Directeur",
        caption: "Vue hebdomadaire des absences par groupe avec indicateurs clés (séances NJ, groupe le plus absent, groupes concernés)."
      },
      {
        src: "images_project/Capture d'écran 2026-10-12 233037.png",
        title: "Liste des Formateurs",
        caption: "Consultation, recherche par nom ou matricule, modification et suppression des formateurs enregistrés."
      },
      {
        src: "images_project/Capture d'écran 2026-10-12 233957.png",
        title: "Gestion des Formateurs (Ajout / Import)",
        caption: "Ajout manuel d'un formateur ou importation rapide d'une liste complète."
      },
      {
        src: "images_project/Capture d'écran 2026-10-12 234045.png",
        title: "Import Emploi du Temps (PDF / Excel)",
        caption: "Importateur intelligent qui extrait automatiquement les séances, groupes, salles et formateurs depuis un PDF ou Excel."
      },
      {
        src: "images_project/Capture d'écran 2026-10-12 234122.png",
        title: "Historique des Emplois du Temps",
        caption: "Vérification des séances extraites (ex. 286 séances actives) synchronisées en temps réel avec l'application mobile."
      },
      {
        src: "images_project/Capture d'écran 2026-10-12 234154.png",
        title: "Sécurité & Mots de passe",
        caption: "Gestion centralisée de la sécurité des comptes formateurs avec recherche instantanée."
      },
      {
        src: "images_project/Capture d'écran 2026-10-12 234628.png",
        title: "Réinitialisation de Compte",
        caption: "Génération d'un nouveau mot de passe avec option d'enregistrement simple ou d'envoi automatique par Email."
      },
      {
        src: "images_project/Capture d'écran 2026-10-12 234849.png",
        title: "Notes Finales par Groupe",
        caption: "Calcul automatique de la note de discipline sur 20 selon le barème (-0.5 pt par 5h d'absence non justifiée)."
      },
      {
        src: "images_project/Capture d'écran 2026-10-12 234922.png",
        title: "Détail des Notes d'un Groupe",
        caption: "Affichage détaillé des heures d'absence non justifiées et de la note finale de chaque stagiaire."
      },
      {
        src: "images_project/Capture d'écran 2026-10-12 235141.png",
        title: "Exportation Excel Personnalisée",
        caption: "Choix d'exportation de tous les groupes ou d'une sélection manuelle vers un fichier Excel prêt à imprimer."
      },
      {
        src: "images_project/Capture d'écran 2026-10-12 235218.png",
        title: "Mon Profil & Configuration Globale",
        caption: "Modification des informations du Directeur, du mot de passe et personnalisation globale du nom de l'application."
      }
    ]
  },
  gestionnaire: {
    platform: "Application Desktop (Electron.js) — Espace Gestionnaire",
    summary: "Suivi quotidien des stagiaires : contrôle des absences mensuelles, importation Excel, transferts entre groupes et impression des feuilles d'absence par lot.",
    isMobile: false,
    steps: [
      { title: "1. Importer les Stagiaires", text: "Charger les groupes et listes de stagiaires via Excel (.xlsx) en respectant le modèle." },
      { title: "2. Suivre & Transférer", text: "Consulter le tableau récapitulatif annuel (Sep–Juin) et gérer les transferts de groupe." },
      { title: "3. Imprimer par Lot", text: "Générer et imprimer automatiquement les feuilles d'absence hebdomadaires en un clic." }
    ],
    screens: [
      {
        src: "images_project/Capture d'écran 2026-10-13 003229.png",
        title: "Accueil Gestionnaire",
        caption: "Rapport hebdomadaire des absences avec statistiques en direct (stagiaires absents, total heures NJ, groupes concernés)."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 003350.png",
        title: "Table d'Absence Globale",
        caption: "Tableau récapitulatif mensuel (Sep à Juin) avec notes (/10, /15, /20), sanctions, filtres et export Excel."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 003425.png",
        title: "Gestion des Stagiaires",
        caption: "Administration des 39 groupes : ajout, édition, transfert inter-groupes et recherche par nom ou matricule."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 003620.png",
        title: "Importation Excel des Stagiaires",
        caption: "Interface glisser-déposer pour importer rapidement les groupes et stagiaires depuis un fichier Excel."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 003650.png",
        title: "Impression des Feuilles d'Absence",
        caption: "Génération par lot pour tous les groupes avec présences et absences pré-cochées selon la base de données."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 003710.png",
        title: "Mon Profil Gestionnaire",
        caption: "Consultation des coordonnées du compte Gestionnaire et mise à jour sécurisée du mot de passe."
      }
    ]
  },
  formateur: {
    platform: "Application Mobile (React Native / Expo) — Espace Formateur",
    summary: "Prise d'appel rapide en classe : consultation des séances du jour, saisie des absences, signature électronique tactile et envoi instantané vers Firebase.",
    isMobile: true,
    steps: [
      { title: "1. Consulter le Planning", text: "Voir les cours du jour (salle, groupe, présentiel/Teams) et l'emploi du temps hebdomadaire." },
      { title: "2. Cocher les Absences", text: "Sélectionner le cours et cocher rapidement les stagiaires absents pour chaque séance (S1, S2)." },
      { title: "3. Signer & Envoyer", text: "Signer tactilement sur l'écran, verrouiller les séances puis envoyer la liste finale à l'administration." }
    ],
    screens: [
      {
        src: "images_project/Capture d'écran 2026-10-13 141656.png",
        title: "Écran de Démarrage (Splash)",
        caption: "Lancement de l'application mobile React Native (Expo) développée pour les formateurs."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 142206.png",
        title: "Accueil Formateur — Cours du jour",
        caption: "Affichage automatique des séances du jour avec le groupe, la salle, le créneau et le mode (Présentielle / Teams)."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 142423.png",
        title: "Menu Rapide",
        caption: "Menu déroulant donnant accès au profil, à l'emploi du temps complet et à la déconnexion."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 142605.png",
        title: "Mon Profil Formateur",
        caption: "Consultation du matricule et de l'email avec possibilité de changer son mot de passe."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 142802.png",
        title: "Emploi du Temps — Cette Semaine",
        caption: "Planning hebdomadaire clair jour par jour (Lundi à Samedi) synchronisé depuis l'espace Directeur."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 142829.png",
        title: "Emploi du Temps — Semaine Prochaine",
        caption: "Navigation fluide entre la semaine en cours et la semaine suivante."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 142859.png",
        title: "Liste d'Appel (S1 / S2)",
        caption: "Saisie tactile des absences des stagiaires par séance (S1, S2) directement depuis le smartphone."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 143056.png",
        title: "Boutons de Validation",
        caption: "En bas de la liste, le formateur clique sur « Signer & Verrouiller » avant de pouvoir envoyer la liste."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 143120.png",
        title: "Pavé de Signature Tactile",
        caption: "Ouverture de la zone de signature manuscrite pour authentifier la feuille d'appel."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 143145.png",
        title: "Signature Validée",
        caption: "Le formateur trace sa signature puis clique sur « Valider la signature » (ou « Effacer » pour recommencer)."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 143212.png",
        title: "Séances Verrouillées",
        caption: "Les cases passent en mode verrouillé (cadenas) et le bouton vert « Envoyer la liste finale » devient actif."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 143252.png",
        title: "Confirmation d'Envoi",
        caption: "Boîte de confirmation évitant tout envoi accidentel avant la transmission irréversible vers Firebase."
      },
      {
        src: "images_project/Capture d'écran 2026-10-13 143318.png",
        title: "Statut « Envoyé »",
        caption: "La séance passe en vert avec le badge « ENVOYÉ », confirmant la réception côté Directeur et Gestionnaire."
      }
    ]
  }
};

(function initSasShowcase() {
  const showcase = document.getElementById("sas-showcase");
  if (!showcase) return;

  const roleBtns = showcase.querySelectorAll(".sas-role-btn");
  const guidePlatform = document.getElementById("sas-guide-platform");
  const guideSummary = document.getElementById("sas-guide-summary");
  const guideSteps = document.getElementById("sas-guide-steps");
  const stageMedia = document.getElementById("sas-stage-media");
  const mainImg = document.getElementById("sas-main-img");
  const counterEl = document.getElementById("sas-counter");
  const titleEl = document.getElementById("sas-screen-title");
  const captionEl = document.getElementById("sas-screen-caption");
  const thumbsEl = document.getElementById("sas-thumbs");
  const prevBtn = document.getElementById("sas-prev-btn");
  const nextBtn = document.getElementById("sas-next-btn");
  const zoomBtn = document.getElementById("sas-zoom-btn");

  const lightbox = document.getElementById("sas-lightbox");
  const lbImg = document.getElementById("sas-lb-img");
  const lbCounter = document.getElementById("sas-lb-counter");
  const lbTitle = document.getElementById("sas-lb-title");
  const lbCaption = document.getElementById("sas-lb-caption");
  const lbClose = document.getElementById("sas-lb-close");
  const lbPrev = document.getElementById("sas-lb-prev");
  const lbNext = document.getElementById("sas-lb-next");

  let activeRole = "directeur";
  let activeIndex = 0;

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function renderScreen(index) {
    const roleData = SAS_SHOWCASE_DATA[activeRole];
    const total = roleData.screens.length;
    activeIndex = (index + total) % total;
    const item = roleData.screens[activeIndex];
    const encodedSrc = encodeURI(item.src);
    const counterText = `${pad(activeIndex + 1)} / ${pad(total)}`;

    stageMedia.classList.toggle("is-mobile", roleData.isMobile);
    mainImg.src = encodedSrc;
    mainImg.alt = item.title;
    counterEl.textContent = counterText;
    titleEl.textContent = item.title;
    captionEl.textContent = item.caption;

    thumbsEl.querySelectorAll(".sas-thumb-btn").forEach((btn, idx) => {
      const isActive = idx === activeIndex;
      btn.classList.toggle("active", isActive);
      if (isActive) {
        btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    });

    if (lightbox && lightbox.classList.contains("active")) {
      lbImg.src = encodedSrc;
      lbImg.alt = item.title;
      lbCounter.textContent = counterText;
      lbTitle.textContent = item.title;
      lbCaption.textContent = item.caption;
    }
  }

  function renderRole(roleKey) {
    activeRole = roleKey;
    const roleData = SAS_SHOWCASE_DATA[roleKey];

    roleBtns.forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-role") === roleKey);
    });

    guidePlatform.textContent = roleData.platform;
    guideSummary.textContent = roleData.summary;

    guideSteps.innerHTML = "";
    roleData.steps.forEach((step, i) => {
      const card = document.createElement("div");
      card.className = "sas-guide-step";

      const num = document.createElement("span");
      num.className = "sas-guide-num";
      num.textContent = String(i + 1);

      const content = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = step.title.replace(/^\d+\.\s*/, "");
      const span = document.createElement("span");
      span.textContent = step.text;

      content.appendChild(strong);
      content.appendChild(span);
      card.appendChild(num);
      card.appendChild(content);
      guideSteps.appendChild(card);
    });

    thumbsEl.innerHTML = "";
    roleData.screens.forEach((screen, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `sas-thumb-btn${roleData.isMobile ? " is-mobile" : ""}`;
      btn.title = screen.title;

      const img = document.createElement("img");
      img.src = encodeURI(screen.src);
      img.alt = screen.title;
      img.loading = "lazy";

      const num = document.createElement("span");
      num.className = "sas-thumb-num";
      num.textContent = pad(idx + 1);

      btn.appendChild(img);
      btn.appendChild(num);
      btn.addEventListener("click", () => renderScreen(idx));
      thumbsEl.appendChild(btn);
    });

    renderScreen(0);
  }

  function openLightbox() {
    if (!lightbox) return;
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    renderScreen(activeIndex);
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  roleBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      renderRole(btn.getAttribute("data-role"));
    });
  });

  prevBtn.addEventListener("click", () => renderScreen(activeIndex - 1));
  nextBtn.addEventListener("click", () => renderScreen(activeIndex + 1));
  zoomBtn.addEventListener("click", openLightbox);
  stageMedia.addEventListener("click", openLightbox);

  if (lightbox) {
    lbClose.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", () => renderScreen(activeIndex - 1));
    lbNext.addEventListener("click", () => renderScreen(activeIndex + 1));
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("active")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") renderScreen(activeIndex - 1);
      if (e.key === "ArrowRight") renderScreen(activeIndex + 1);
    });
  }

  renderRole("directeur");
})();

/* ===== THEME TOGGLE SYSTEM ===== */
const themeToggle = document.getElementById("theme-toggle");
const themes = ["dark", "light", "midnight"];
let currentTheme = localStorage.getItem("theme") || "dark";
document.body.setAttribute("data-theme", currentTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    let nextIndex = (themes.indexOf(currentTheme) + 1) % themes.length;
    currentTheme = themes[nextIndex];
    document.body.setAttribute("data-theme", currentTheme);
    localStorage.setItem("theme", currentTheme);
  });
}