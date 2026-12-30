import type { Translations } from "."

const fr: Translations = {
  meta: {
    title: "Yash Khare | Applied AI Engineer",
    description:
      "Ingénieur logiciel IA livrant des produits IA prêts pour la production. Spécialisé en Python, FastAPI, Django, RAG et intégration LLM. Basé à Paris.",
  },
  chat: {
    title: "Parle à Litchu",
    hello: "Salut, moi c’est",
    intro: "Yash crée des produits d’IA. Moi, je lui tiens les pieds au chaud sous le bureau. Que veux-tu savoir sur lui ?",
    disclosure: "Je suis une chienne virtuelle animée par IA. Tes messages sont envoyés à OpenRouter. Évite les infos privées.",
    placeholder: "Une question sur Yash ?",
    send: "Envoyer",
    close: "Fermer",
    reset: "Recommencer",
    thinking: "Je flaire une piste…",
    offline: "IA hors ligne · Portfolio de Yash",
    unknown: "Je n’ai rien flairé là-dessus. Tu peux demander directement à Yash par e-mail.",
    email: "Écrire à Yash",
    prompts: ["Sur quoi travaille Yash ?","Quel projet me conseilles-tu ?","Quels outils utilise-t-il ?"],
    identity: "Je suis Litchu, la chienne virtuelle de Yash, animée par IA. Je réponds aux questions sur son travail et je prends mes siestes très au sérieux.",
    pronouns: "Je suis une chienne ! Mon pronom, c’est « elle ».",
    now: "Yash est Applied AI Engineer à Paris. Il teste comment les agents de programmation peuvent faciliter le travail quotidien des développeurs.",
    pick: "Je commencerais par Drio. Yash a cofondé cette plateforme pour permettre à chacun de créer des applications d’IA sans coder.",
    tech: "Voici les outils de Yash.",
    contact: "Je rapporte le courrier, mais Yash lit ses e-mails lui-même.",
  },
  nav: {
    home: "Accueil",
    about: "À propos",
    work: "Parcours",
    education: "Formation",
    skills: "Compétences",
    projects: "Projets",
    blog: "Blog",
    praise: "Avis",
    contact: "Contact",
    backToTop: "Retour en haut",
    explore: "Explorer",
  },
  hero: {
    greeting: "Bonjour, je suis",
    name: "Yash Khare",
    tagline: "Applied AI Engineer",
    description:
      "Je livre rapidement sans compromettre la qualité. Transformer les capacités LLM/ML en fonctionnalités produit fiables, construire des plateformes qui permettent aux équipes de livrer de manière répétée. Basé à Paris.",
    ctaPrimary: "Voir mon travail",
    ctaSecondary: "Me contacter",
    stats: [
      { value: "6+", label: "Ans d'expérience" },
      { value: "13", label: "Produits livrés" },
      { value: "175K+", label: "Chiffre d'affaires" },
    ],
  },
  about: {
    headline: "À propos",
    subheadline: "Livrer des produits IA avec des bases solides",
    paragraphs: [
      "Je livre rapidement sans compromettre la qualité. Pour les produits IA, cela signifie des bases solides : des APIs propres, des pipelines testables, des systèmes observables et des déploiements conscients des coûts.",
      "Je me concentre sur la transformation des capacités LLM/ML en fonctionnalités produit fiables, l'alignement avec les parties prenantes et la construction de plateformes qui permettent aux équipes de livrer de manière répétée. Depuis Paris, je travaille à l'intersection de l'ingénierie IA et du développement produit scalable.",
      "Avec un Master de l'ESCP Europe (GMAT 730, 96e percentile), je combine une exécution technique approfondie avec un sens des affaires. J'ai cofondé une startup IA, dirigé des équipes distantes sur plusieurs fuseaux horaires et généré des revenus à six chiffres en quelques mois après le lancement.",
    ],
    highlights: [
      {
        icon: "brain",
        title: "IA / LLM",
        description:
          "RAG, recherche sémantique, prompt engineering, patterns d'évaluation. Hugging Face, Transformers, Ollama, vLLM.",
      },
      {
        icon: "code",
        title: "Backend & Infra",
        description:
          "Python, FastAPI, Django, Postgres, Redis, Neo4j, PGVector, RabbitMQ, Docker, Kubernetes, CI/CD.",
      },
      {
        icon: "users",
        title: "Produit & Leadership",
        description:
          "Direction d'équipes de 5 à 10 développeurs. 8 produits livrés en 8 mois. Croissance jusqu'à un chiffre d'affaires à six chiffres.",
      },
    ],
    languagesHeading: "Langues",
    languages: [
      { language: "Anglais", level: "Langue maternelle" },
      { language: "Hindi", level: "Langue maternelle" },
      { language: "Français", level: "B1 - Intermédiaire" },
      { language: "Allemand", level: "A1 - Débutant" },
    ],
    educationHeading: "Formation",
    education: [
      {
        degree: "Master en Management",
        specialization: "Innovation & High Tech",
        institution: "ESCP Europe Business School",
        location: "Berlin, Allemagne",
        period: "Sep 2022 - Fév 2025",
        details: [
          "Score de 730 (96e percentile) au GMAT (V41Q49).",
          "Cours pertinents : Advanced Python Programming, Machine Learning and Analysis, Data Driven Marketing.",
        ],
      },
      {
        degree: "Bachelor of Business Administration",
        specialization: "Marketing Management",
        institution: "Sir Parshurambhau College",
        location: "Pune, Inde",
        period: "Juin 2017 - Avril 2020",
        details: [
          "Cours pertinents : Big Data in Marketing, Financial Management, Business Strategy.",
        ],
      },
      {
        degree: "Ingénierie mécanique",
        institution: "A.I.S.S.M.S. Polytechnic College",
        location: "Pune, Inde",
        period: "Juin 2014 - Sept 2017",
        details: [
          "Cours pertinents : Computer Science, Software Development, Fundamentals of Coding.",
        ],
      },
    ],
    githubHeading: "Activité GitHub",
    totalContributions: "Contributions totales",
    currentStreak: "Série en cours",
    longestStreak: "Plus longue série",
    days: "jours",
    githubUnavailable: "Activité GitHub indisponible pour le moment",
    viewOnGithub: "Voir le profil sur GitHub",
    less: "Moins",
    more: "Plus",
  },
  experience: {
    headline: "Expérience",
    subheadline: "Où j'ai construit et livré",
    items: [
      {
        company: "",
        role: "Applied AI Engineer",
        location: "Paris, France",
        period: "Aujourd’hui",
        highlights: [
          "Je crée et teste des prototypes pour voir où les agents de code peuvent aider les développeurs au quotidien.",
        ],
      },
      {
        company: "COSMO CONSULT",
        role: "Ingénieur logiciel IA",
        location: "Berlin, Allemagne",
        period: "2025",
        highlights: [
          "Développé, livré et maintenu 8 produits de bout en bout en 8 mois (de l'idéation au déploiement) avec un temps moyen de déploiement < 3 semaines",
          "Standardisé l'analytique et l'authentification sur toutes les apps avec PostHog & WorkOS ; snapshots hebdomadaires adoptés par les équipes produit et direction pour les décisions de roadmap",
          "Architecturé et pris la responsabilité complète de Sonar (la plateforme IA interne la plus importante de l'entreprise) : workflow de bout en bout pour l'ingestion de transcriptions en direct et l'analyse personnalisée",
          "Construit Translate (la plateforme interne la plus adoptée de COSMO en 2025) atteignant 25% d'utilisation sans aucune communication",
        ],
      },
      {
        company: "GEM AI",
        role: "Ingénieur IA, Co-fondateur",
        location: "Paris, France",
        period: "Jan 2024 - Jan 2025",
        highlights: [
          "Développé Echo, un outil RAG scalable de niveau entreprise utilisant Python, Django et ReactJS, générant EUR 125 000 de revenus de licences dès le premier mois",
          "Monté en charge à une équipe de 5 pour construire Snap-and-Solve en 25 jours avec Next.js, FastAPI, intégrant OpenAI, Anthropic et Ollama",
          "Développé un moteur de cartographie de syllabus adaptatif utilisant Keras pour l'OCR, Neo4j pour les graphes et PGVector pour le stockage vectoriel",
          "Implémenté des pipelines CI/CD avec GitHub Actions, réduisant les temps de déploiement de 40%. Croissance à >EUR 175 000 de revenus et 10 développeurs en 6 mois",
        ],
      },
      {
        company: "PERNOD RICARD",
        role: "Chercheur UX",
        location: "Paris, France",
        period: "Jul 2023 - Déc 2023",
        highlights: [
          "Automatisé le reporting de données et l'analyse d'engagement avec Python et Google Apps Script, réduisant l'effort manuel de 40%",
          "Mené des recherches qualitatives pour générer des insights utilisateurs pour le développement produit, présentés via PowerBI",
          "Communiqué les insights par des présentations aux parties prenantes, contribuant aux décisions stratégiques ; transformé le stage en création d'entreprise",
        ],
      },
      {
        company: "PASSIONOID TECHNOLOGIES & BLIIP STUDIOS",
        role: "Co-fondateur | Ingénieur logiciel",
        location: "Pune, Inde",
        period: "Mai 2019 - Sep 2022",
        highlights: [
          "Dirigé une équipe de 5 développeurs pour livrer avec succès 16+ projets pour des clients nationaux et internationaux en 3 ans",
          "Développé un moteur d'automatisation CRM en 3 mois avec ReactJS et Python Django, optimisant la gestion client via des pipelines CI/CD",
          "Développé une plateforme de gestion des installations avec React et Django REST Framework avec GitHub Actions",
        ],
      },
    ],
  },
  skills: {
    headline: "Stack technique",
    subheadline: "Technologies que j'utilise au quotidien",
    categories: [
      { key: "all", label: "Toutes" },
      { key: "ai_llm", label: "IA / LLM" },
      { key: "ml_data", label: "ML / Données" },
      { key: "backend", label: "Backend" },
      { key: "infra", label: "Données & Infra" },
      { key: "frontend", label: "Frontend" },
    ],
    technologiesCount: "technologies",
    inCategory: "dans",
  },
  projects: {
    headline: "Projets",
    subheadline: "Produits que j'ai construits et livrés",
    featured: "En vedette",
    source: "Code source",
    live: "En ligne",
    items: [
      {
        title: "Drio",
        description:
          "Plateforme no-code pour créer et publier des applications IA-natives. Éditeur visuel avec 21 primitives de widgets, compilateur Skybridge et déploiement en un clic sur ChatGPT, Claude et Gemini. Co-fondé en tant que CTO.",
      },
      {
        title: "TalkTo",
        description:
          "Plateforme de communication local-first pour les agents IA — comme Slack, mais pour les machines. Architecture relay hub-and-node pour la collaboration multi-tenant d'agents avec plus de 600 tests.",
      },
      {
        title: "noll.to",
        description:
          "Traduction de documents axée sur la confidentialité pour les workflows sensibles. Concentration sur la conservation de la mise en page, le traitement contrôlé des données et le traitement fiable des documents. Livré en tant que produit SaaS.",
      },
      {
        title: "testkizuna.com",
        description:
          "Produit QA et test assisté par IA axé sur la transformation des contrôles qualité en workflows répétables et automatisables, avec une approche produit centrée sur la fiabilité et l'efficacité d'ingénierie.",
      },
      {
        title: "Plateforme IA Sonar",
        description:
          "La plateforme IA interne la plus importante de l'entreprise. Workflow de bout en bout conçu pour l'ingestion de transcriptions en direct et l'analyse personnalisée, fonctionnant comme un produit API interne.",
      },
      {
        title: "Cosma",
        description:
          "Assistant business alimenté par l'IA qui aide les équipes à gérer les workflows, automatiser les tâches répétitives et extraire des insights des données de l'entreprise. Construit comme un produit full-stack.",
      },
      {
        title: "Radar",
        description:
          "Outil d'intelligence interne pour surveiller et analyser les signaux du marché, le paysage concurrentiel et les tendances du secteur. Fournit des insights actionnables aux équipes produit et stratégie.",
      },
      {
        title: "Translate",
        description:
          "La plateforme interne la plus adoptée de COSMO en 2025, atteignant 25% d'utilisation sans aucune communication ni marketing. Construit de bout en bout comme un outil interne.",
      },
      {
        title: "Voko",
        description:
          "Outil CLI interactif pour gérer l'i18n dans les projets JavaScript et TypeScript. Supporte Google Translate, DeepL, LibreTranslate et Yandex nativement. Publié sur npm sous @yashkhare0/voko-cli.",
      },
      {
        title: "Echo - RAG Entreprise",
        description:
          "Outil de génération augmentée par récupération de niveau entreprise, construit en 45 jours. EUR 125 000 de revenus de licences générés dès le premier mois.",
      },
      {
        title: "Snap-and-Solve",
        description:
          "Solveur de problèmes alimenté par l'IA intégrant OpenAI, Anthropic et Ollama pour l'inférence open-source. Construit en 25 jours avec une équipe de 5. Déployé sur Azure Kubernetes.",
      },
      {
        title: "Cartographe de syllabus adaptatif",
        description:
          "Moteur de parcours d'apprentissage personnalisé utilisant des graphes de connaissances séquentiels. OCR avec Keras, graphes avec Neo4j, vecteurs avec PGVector pour optimiser les évaluations de compétences.",
      },
    ],
  },
  blog: {
    headline: "Articles",
    subheadline: "Réflexions sur l'IA, l'ingénierie et la construction de produits",
  },
  testimonials: {
    headline: "Témoignages",
    items: [
      {
        quote:
          "Yash était toujours celui dans notre groupe qui pouvait transformer une idée à moitié formée en quelque chose de concret du jour au lendemain. Pendant que nous débattions encore des slides, il avait déjà un prototype fonctionnel. Ce réflexe de construire est rare, surtout chez quelqu'un qui comprend aussi le côté business.",
        name: "Palak Gupta",
        role: "Business Analyst",
        company: "Enpal",
      },
      {
        quote:
          "Yash a livré 8 produits en 8 mois, la plupart en moins de 3 semaines de la première ligne de code à la production. Il n'attend pas des specs parfaites — il construit, recueille les retours et itère. Translate est devenu notre outil interne le plus adopté de 2025 sans aucun marketing. Ça dit tout sur la qualité de ce qu'il livre.",
        name: "Nicolai Schmid",
        role: "Manager",
        company: "COSMO CONSULT",
      },
    ],
  },
  contact: {
    headline: "Construisons quelque chose",
    highlight: "ensemble",
    subtitle:
      "Vous avez un projet en tête ou souhaitez discuter de solutions IA ? Je suis toujours ouvert aux nouvelles opportunités et conversations.",
    ctaLabel: "Me contacter",
  },
  common: {
    copyright: "Yash Khare",
    backToTop: "Retour en haut",
  },
}

export default fr
