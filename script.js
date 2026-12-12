const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Données de démonstration : remplace-les par tes propres projets.
const projects = {
  project1: {
    kicker: "SAÉ / UNIVERSITÉ · PROJET 01",
    title: "Nom de ton projet",
    context: "Présente la situation de départ, le besoin auquel le projet répond et les objectifs attendus.",
    work: "Décris précisément ta contribution : conception, câblage, programmation, essais, documentation… Distingue ton travail de celui du groupe.",
    skill: "Explique le lien direct entre les tâches réalisées et la compétence BUT2 ainsi que ses apprentissages critiques.",
    proof: "Ajoute le résultat obtenu et les preuves disponibles : schéma, photo, code, mesures, vidéo ou compte rendu.",
    review: "Qu'est-ce qui a bien fonctionné ? Quelle difficulté as-tu rencontrée ? Que ferais-tu différemment avec le recul ?"
  },
  project2: {
    kicker: "PROJET PERSONNEL / TUTORÉ · PROJET 02",
    title: "Nom de ton projet",
    context: "Décris le contexte, le cahier des charges et le résultat que tu cherchais à atteindre.",
    work: "Indique les étapes que tu as menées, les outils utilisés et les décisions techniques dont tu as été responsable.",
    skill: "Relie une ou plusieurs étapes à un apprentissage critique précis de ta compétence.",
    proof: "Présente un résultat vérifiable : prototype, simulation, programme, mesures ou documentation.",
    review: "Identifie tes points forts, tes limites et les prochaines étapes pour progresser."
  },
  project3: {
    kicker: "ENTREPRISE / SAE · PROJET 03",
    title: "Nom de ton projet",
    context: "Explique le besoin initial et les contraintes du contexte (techniques, organisationnelles ou de sécurité).",
    work: "Précise ton rôle, ton niveau d'autonomie et les échanges avec les personnes impliquées.",
    skill: "Montre en quoi cette expérience mobilise la compétence choisie et ses apprentissages critiques.",
    proof: "Ajoute des éléments concrets en veillant à ne divulguer aucune information confidentielle.",
    review: "Qu'as-tu appris de cette situation ? Quelles compétences restent à consolider ?"
  }
};

const dialog = document.querySelector("#project-dialog");
document.querySelectorAll(".details-button").forEach(button => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    document.querySelector("#dialog-kicker").textContent = project.kicker;
    document.querySelector("#dialog-title").textContent = project.title;
    document.querySelector("#dialog-context").textContent = project.context;
    document.querySelector("#dialog-work").textContent = project.work;
    document.querySelector("#dialog-skill").textContent = project.skill;
    document.querySelector("#dialog-proof").textContent = project.proof;
    document.querySelector("#dialog-review").textContent = project.review;
    dialog.showModal();
  });
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

// Apparition discrète des éléments au défilement.
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".section-heading, .learning-card, .project-card, .reflection-grid > div").forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});
