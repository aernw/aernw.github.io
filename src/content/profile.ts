import type { Education, Experience, Profile, SkillGroup } from './types'

export const profile: Profile = {
  name: 'Erwan Seytor',
  title: 'Product Engineer',
  location: 'Paris, France',
  email: 'erwan.seytor@epitech.eu',
  availability: 'Heureux de participer à de nouveaux projets !',
  summary:
    "Développeur en 4ème année à Epitech. J'aime aider les personnes à développer leurs idées et suis passionné par mon travail." +
    " J'aime créer des logiciels et des plateformes qui permettent de faire gagner du temps aux utilisateurs et aux entreprises." +
    " Ma passion principale est la musique et j'aime travailler sur des projets qui y sont liés de près ou de loin.",
  links: [
    { label: 'GitHub', href: 'https://github.com/aernw' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/erwan-seytor' },
    { label: 'Email', href: 'mailto:erwan.seytor@epitech.eu' },
  ],
}

export const experiences: readonly Experience[] = [
  {
    id: 'featuring',
    role: 'Product Engineer — Web, Mobile & IA',
    company: 'Featuring',
    logo: 'experiences/featuring-logo.svg',
    logoBackground: '#0D1112',
    location: 'Paris',
    period: "09/2026 — aujourd'hui",
    brief: 'Seul développeur d’une marketplace web et mobile qui relie artistes et studios d’enregistrement, du design Figma à la mise en production.',
    summary:
      "Conception, développement et exploitation de tout le produit : application iOS et Android, plateforme web, API et infrastructure." +
      " Je dessine les écrans sur Figma, je cadre les choix produit avec les fondateurs, puis je livre et j'opère en production.",
    highlights: [
      "Application mobile 2.0 : refonte complète conçue sur Figma (55 écrans, nouveau design system), parcours artiste et studio repensés, React Native + Expo, publiée sur l'App Store et le Play Store",
      "Lyra, assistant IA de réservation : un agent Mistral à outils qui comprend la demande d'un artiste, cherche dans le catalogue des studios, lit les plannings et prépare la réservation, en production sur le web et le mobile",
      'Plateforme web conçue sur Figma puis développée : espace studio (planning, réservations, équipe et rôles, finances) et réservation côté artiste, en ligne sur featuring.pro',
      'Réservation et paiement de bout en bout avec Stripe : validation par le studio, empreinte de carte, Apple Pay et Google Pay, remboursements, reversements Stripe Connect, packs d’heures, offres flash et pass Culture',
      'Check-in des sessions par QR code (billet artiste, scanner studio) et synchronisation Google Calendar des disponibilités',
      "Correctifs d'un audit de sécurité de l'API : aucune donnée sensible renvoyée, validation de chaque requête, CORS restreint, webhooks Stripe traités une seule fois",
      "Intranet d'administration pour l'équipe Featuring : suivi des studios, des clients et des réservations",
      'Infrastructure et qualité : Docker sur VPS OVH, CI/CD GitHub Actions, environnements dev, staging et production, plus de 280 fichiers de tests',
    ],
    stack: ['Next.js', 'React Native', 'Expo', 'NestJS', 'TypeORM', 'MySQL', 'Stripe', 'Mistral AI', 'Figma', 'Docker', 'GitHub Actions'],
  },
  {
    id: 'travelme',
    role: 'Software Engineer — Refonte & migration de plateforme',
    company: 'Travel Me',
    logo: 'experiences/travelme-logo.webp',
    location: 'Paris',
    period: '09/2025 — 07/2026 (10 mois)',
    brief: 'Conception et réalisation, seul, du nouvel intranet : maquettes, base de données, API, interface et migration vers AWS.',
    summary:
      "Refonte complète de la plateforme interne qui coordonne les visites culturelles entre guides et résidences seniors." +
      " J'ai conçu les maquettes et le modèle de données, puis développé et mis en production seul le produit qui remplace" +
      ' un système éclaté entre Firebase, Vercel, AWS et OVH.',
    highlights: [
      "Conception des maquettes du nouvel intranet et du modèle de données, puis développement de l'API (Django REST + PostgreSQL) et de l'interface (React, Vite, Tailwind)",
      'Migration de Firebase vers PostgreSQL, avec une synchronisation Firestore automatisée chaque nuit pendant la transition',
      'Métier : moteur de disponibilités et de réservation des visites, devis, quotas et facturation, support client',
      'Intégrations HubSpot (organisations, deals, tâches), Tiime (facturation), Google Calendar, Gmail et Brevo, avec des scénarios Make',
      'Déploiement : une même stack Docker Compose en dev, recette et production sur AWS EC2, livrée par GitHub Actions',
      'Maintenance des plateformes existantes en parallèle (intranet, extranet, e-mails Firebase Functions), puis documentation de passation',
    ],
    stack: ['React', 'Django', 'PostgreSQL', 'AWS', 'Docker', 'Firebase', 'HubSpot', 'GitHub Actions', 'Make', 'Figma'],
  },
  {
    id: 'dilt',
    role: 'Chef de projet IA',
    company: 'DILT — Préfecture de Police',
    logo: 'experiences/dilt-logo.webp',
    location: 'Paris',
    period: '07/2024 — 12/2024 (6 mois)',
    brief: 'Cadrage et pilotage d’un PoC d’IA au sein du département innovation.',
    summary:
      'Définition du périmètre et des livrables, puis réalisation du PoC avec Ollama.',
    highlights: [
      'Cadrage projet : étude de faisabilité, budget, matrice de risques',
      'Création d’un agent IA capable de répondre aux questions des agents et du personnel sur les procédures internes',
      "Animation de sessions de sensibilisation à l'IA pour les agents et le personnel",
    ],
  },
]

export const education: readonly Education[] = [
  {
    id: 'epitech',
    school: 'Epitech Paris',
    logo: 'education/epitech-logo.webp',
    detail: 'Expert en Ingénierie Logicielle — BAC+5, RNCP niveau 7',
    period: '2023 — 2028',
  },
  {
    id: 'efrei',
    school: 'Efrei Paris',
    logo: 'education/efrei-logo.webp',
    detail: 'Classe préparatoire, section internationale (cours en anglais)',
    period: '2022 — 2023',
  },
  {
    id: 'sainte-marie',
    school: "Lycée Sainte-Marie d'Antony",
    logo: 'education/sainte-marie-logo.webp',
    detail: 'Baccalauréat général — Maths, Physique-Chimie, NSI',
    period: '2019 — 2022',
  },
]

export const skillGroups: readonly SkillGroup[] = [
  {
    id: 'languages',
    label: 'Langages',
    items: ['C', 'C++', 'TypeScript', 'JavaScript', 'Go', 'Python'],
  },
  {
    id: 'frameworks',
    label: 'Frameworks',
    items: ['React', 'Next.js', 'Django', 'FastAPI', 'Tailwind CSS', 'Go Fiber', 'Asio', 'SFML', 'JUCE'],
  },
  {
    id: 'tools',
    label: 'Outils & environnements',
    items: ['Node.js', 'Git', 'CMake', 'Docker', 'GitHub Actions', 'AWS', 'OVH', 'Google Cloud', 'Bash', 'Make', 'n8n', 'Vercel', 'Firebase', 'PostgreSQL', 'Stripe'],
  },
  {
    id: 'languages-spoken',
    label: 'Langues',
    items: ['Français (natif)', 'Anglais (C1)', 'Espagnol (B2)'],
  },
]
