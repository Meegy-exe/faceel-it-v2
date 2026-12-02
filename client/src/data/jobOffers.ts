/* Source unique des offres de /consulter-nos-offres, de la fiche détail et du
 * formulaire de candidature.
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
  {
    id: 3,
    title: 'Ingénieur d’Affaires H/F',
    location: 'Lyon et périphérie',
    workMode: 'Sur site',
    // TODO : hors des 3 BUs officielles (Data & IA, Product, Digital), donc
    // absente des pages BU et du filtre BU. A rattacher si une BU est définie.
    category: 'Commercial',
    contract: 'CDI',
    level: 'Confirmé (2-5 ans)',
    levelTags: ['Confirmé'],
    metier: 'Ingénieur d’Affaires',
    description:
      "Faceel-it recherche son/sa futur(e) Business Manager/Ingénieur(e) d’Affaires en CDI à Lyon. Un poste entrepreneurial pour construire et développer ton portefeuille clients, ouvrir/développer l'agence et faire grandir ton équipe de consultants.",
    missions: [
      {
        title: 'Management',
        text: "Construire, structurer et faire grandir ton équipe au fil du développement de l'activité (consultants et commerciaux).",
      },
      {
        title: 'Stratégie locale',
        text: 'Définir et mettre en œuvre la stratégie de développement local.',
      },
      {
        title: 'Organisation',
        text: 'Être force de proposition sur l’organisation, les process et le positionnement du bureau.',
      },
      {
        title: 'Représentation',
        text: 'Incarner la marque Faceel-it localement (partenariats écoles, événements, réseau professionnel).',
      },
    ],
    profil: [
      "Expérience confirmée (2-5 ans) dans le secteur IT/ESN, dont une expérience réussie en management d'équipe et/ou en ouverture/développement d'agence.",
      'Bonne compréhension des environnements IT, Data et nouvelles technologies.',
      'Fibre entrepreneuriale forte : aimer construire, pas seulement gérer l’existant.',
      'Réseau et bonne connaissance de l’écosystème économique de la région lyonnaise.',
      'Leadership, sens du business et capacité à fédérer une équipe autour d’un projet.',
      'Autonomie et rigueur dans le pilotage d’un centre de profit.',
    ],
    avantages: [
      "Vrai projet entrepreneurial : construire une agence avec le soutien d'un groupe structuré.",
      "Package de rémunération attractif : fixe + variable indexé sur la performance de l'agence.",
      'Plan de carrière défini dès le départ.',
      'Accompagnement personnalisé par la Direction Générale durant toute la phase de lancement.',
      'Package à la signature (prime vacances, prime mobilité, etc.).',
      'Culture du vivre-ensemble Faceel-it dès le premier jour.',
    ],
    stack: [],
    linkedinUrl: 'https://www.linkedin.com/jobs/view/4494860585/',
  },
  {
    id: 4,
    title: 'Senior Platform Engineer H/F',
    location: 'Lille et périphérie',
    workMode: 'Hybride',
    category: 'Digital',
    contract: 'CDI',
    level: "Senior (3+ ans d'expérience)",
    levelTags: ['Senior'],
    metier: 'Platform Engineer',
    description:
      'Rejoins notre Business Unit Digital pilotée par Stéphanie Démarez (avec un suivi RH dédié par Noémie Vannoye) pour renforcer l’équipe de notre client du secteur Retail basé à Lille en tant que Senior Platform Engineer : conception d’outils d’automatisation, évolution des plateformes internes et intégration de l’IA agentique.',
    missions: [
      {
        title: 'Automatisation des infrastructures',
        text: 'Concevoir et développer des outils et solutions pour automatiser les infrastructures, améliorer leur gestion et optimiser les coûts.',
      },
      {
        title: 'Innovation et IA',
        text: 'Intégrer de nouvelles solutions et technologies, notamment l’IA agentique, pour simplifier les processus et améliorer l’efficacité des équipes.',
      },
      {
        title: 'Sécurité et conformité',
        text: 'Garantir la sécurité, la fiabilité et la conformité des plateformes en collaboration avec les équipes Cloud et Security.',
      },
      {
        title: 'Plateformes internes',
        text: 'Contribuer à l’évolution des plateformes internes et développer des solutions en libre-service pour les équipes techniques.',
      },
    ],
    profil: [
      'Expérience senior en Platform Engineering ou DevOps sur des environnements cloud (3+ ans en Python et Terraform, 1+ an en développement d’IA agentique).',
      'Maîtrise de Terraform (IaC) et Python pour automatiser et industrialiser, ainsi que API REST, GitHub et CI/CD.',
      'Sensibilité forte à la sécurité, à la fiabilité et à la conformité des plateformes.',
      'Appétence pour l’IA agentique et les approches self-service, et capacité à collaborer avec les équipes Cloud et Security.',
    ],
    avantages: [
      'Management adapté au métier et suivi personnalisé par la Directrice de BU (Stéphanie Démarez) et la RH (Noémie Vannoye).',
      'Plan de carrière co-construit et accès à Udemy (+50 000 modules de formation et certifications).',
      'Périmètre client varié (grands noms du retail, de la banque et de l’assurance) et espace de travail dédié à l’agence pour le télétravail.',
      'Package à la signature de 3 000 € (prime vacances, prime mobilité, etc.), abonnement Basic-Fit pris en charge, CSE Giftéo, titres-restaurant Swile et événements mensuels.',
    ],
    stack: ['Terraform', 'Python', 'API REST', 'GitHub', 'CI/CD', 'IA agentique', 'Cloud', 'DevOps'],
    linkedinUrl: 'https://www.linkedin.com/jobs/view/4494837034/',
  },
]
