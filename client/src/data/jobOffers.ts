/* Source unique des offres de /consulter-nos-offres, de la fiche détail et du
 * formulaire de candidature (avant : trois copies divergentes dans les vues).
 * Les pages BU (DataIaView, ProductView, DigitalView) ont encore leurs propres
 * listes : hors périmètre, à rattacher ici après le travail responsive.
 * TODO : à remplacer par un appel API une fois le back disponible. */

export interface JobMission {
  title: string
  text: string
}

export interface JobOffer {
  id: number
  title: string
  location: string
  /** Mode de travail affiché dans l'aperçu rapide. */
  workMode: string
  category: string
  contract: 'CDI' | 'CDD' | 'Stage' | 'Alternance'
  /** Libelle affiche (fiche, badges). */
  level: string
  /** Paliers du filtre "Niveau d'experience" couverts par l'offre. */
  levelTags: string[]
  metier: string
  /** Accroche : résumé court de l'offre. */
  description: string
  missions: JobMission[]
  profil: string[]
  avantages: string[]
  /** Technologies citées par l'offre. */
  stack: string[]
  /** Offre d'origine sur LinkedIn. */
  linkedinUrl: string
}

const AVANTAGES_FACEEL: string[] = [
  'Management adapté à ton métier et suivi personnalisé par ta Directrice de BU et une RH spécialiste de ton secteur.',
  'Plan de carrière co-construit et accès illimité à Udemy (+50 000 modules et certifications).',
  'Package à la signature de 3 000 € (prime vacances, prime mobilité, etc.), abonnement Basic Fit pris en charge, CSE Giftéo et carte Swile.',
]

export const OFFERS: JobOffer[] = [
  {
    id: 1,
    title: 'IA Engineer H/F',
    location: 'Lille et périphérie',
    workMode: 'Hybride',
    category: 'Data & IA',
    contract: 'CDI',
    level: 'Confirmé / Senior (Bac+5)',
    levelTags: ['Confirmé', 'Senior'],
    metier: 'IA Engineer',
    description:
      "Rejoins notre Business Unit Data pilotée par Robin Rins (avec un suivi RH dédié par Léna Lebecq) pour concevoir et mettre en production chez notre client du secteur Retail à Lille des applications d'IA générative (assistants LLM, systèmes RAG, agents autonomes) conformes à l'AI Act européen.",
    missions: [
      {
        title: 'Applications LLM',
        text: "Concevoir des applications LLM en choisissant et intégrant les modèles adaptés à chaque cas d'usage (Gemini, OpenAI GPT, Claude, Mistral, open source), et rédiger/optimiser les prompts.",
      },
      {
        title: 'Systèmes RAG',
        text: 'Construire des systèmes RAG (ingestion et découpage des documents, embeddings, bases vectorielles, recherche hybride et mesure de la qualité des réponses).',
      },
      {
        title: 'Agents IA',
        text: 'Développer des agents IA en orchestrant des workflows multi-étapes et multi-agents avec LangGraph et LangChain, et en branchant outils et API (function calling, MCP).',
      },
      {
        title: 'Automatisation métier',
        text: 'Automatiser les processus métier en connectant les LLM aux outils.',
      },
      {
        title: 'Industrialisation',
        text: "Déployer dans le cloud, suivre les coûts et la latence, mettre en place l'observabilité et garantir la sécurité (injection de prompt, fuite de données).",
      },
    ],
    profil: [
      'Très bonne maîtrise de Python et des API REST.',
      'Maîtrise de LangChain / LangGraph, des LLM (Gemini, OpenAI GPT, Claude, Mistral, open source), des architectures RAG et du Function calling / MCP.',
      "Connaissance du déploiement Cloud, de l'observabilité, de l'AI Act européen et du RGPD.",
      "Bac+5 (école d'ingénieurs, master en informatique, data ou IA), au moins un projet RAG ou agent déployé/testé par de vrais utilisateurs, français bilingue et anglais professionnel.",
    ],
    avantages: AVANTAGES_FACEEL,
    stack: ['Python', 'LangChain', 'LangGraph', 'RAG', 'LLM', 'MCP', 'Cloud', 'AI Act'],
    linkedinUrl: 'https://www.linkedin.com/jobs/view/4492378916/',
  },
  {
    id: 2,
    title: 'Data Engineer F/H',
    location: 'Lille et périphérie',
    workMode: 'Hybride',
    category: 'Data & IA',
    contract: 'CDI',
    level: "Confirmé (3+ ans d'expérience)",
    levelTags: ['Confirmé'],
    metier: 'Data Engineer',
    description:
      'Rejoins notre Business Unit Data pilotée par Robin Rins (avec un suivi RH dédié par Léna Lebecq) pour concevoir et maintenir des pipelines de données robustes et scalables chez notre client du secteur Retail basé à Lille.',
    missions: [
      {
        title: 'Architecture',
        text: "Maintenir et repenser les ensembles de données et les pipelines existants pour répondre à une plus grande variété d'usages.",
      },
      {
        title: 'Pipelines de données',
        text: 'Concevoir, développer et maintenir des pipelines robustes et scalables (batch et temps réel), dans le respect des bonnes pratiques.',
      },
      {
        title: 'Collaboration',
        text: 'Travailler en étroite collaboration avec les équipes Data Science, Produit et Back-End pour répondre à leurs besoins en données.',
      },
      {
        title: 'Qualité et gouvernance',
        text: 'Garantir la qualité, la fiabilité et la sécurité des données (tests, monitoring, alerting, gouvernance).',
      },
      {
        title: 'DevOps / DataOps',
        text: 'Participer à la mise en place des bonnes pratiques : CI/CD, infrastructure as code et observabilité.',
      },
    ],
    profil: [
      'Python, SQL (4+ ans), Pandas et PySpark (2+ ans) pour le traitement et la manipulation de données.',
      "Très bonne connaissance d'AWS (dont S3), solide expérience sur Databricks et Airflow, modélisation et ETL/ELT.",
      'Culture DevOps / DataOps (Git, CI/CD, Infrastructure as Code). Un plus : GCP, Azure, Prefect, Dagster, Kafka, Pub/Sub.',
      "Formation supérieure en informatique ou data (Bac+3 à Bac+5), 3 ans d'expérience minimum en ingénierie de la donnée, anglais courant impératif.",
    ],
    avantages: AVANTAGES_FACEEL,
    stack: ['Python', 'SQL', 'PySpark', 'Pandas', 'AWS', 'Databricks', 'Airflow', 'CI/CD'],
    linkedinUrl: 'https://www.linkedin.com/jobs/view/4485082058/',
  },
]
