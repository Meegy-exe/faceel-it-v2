<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'
import type { RouteLocationRaw } from 'vue-router'
// TODO: remplacer par la photo de l'équipe Product (assets/images/photos/bus/product/ est vide)
import imgHero from '@/assets/images/photos/f-it-01.webp'
import imgFaceel04 from '@/assets/images/photos/faceel_04.jpeg'
import imgLaetitia from '@/assets/images/photos/bus/product/leatitia.webp'
import imgVictoire from '@/assets/images/photos/bus/product/victoire.webp'
import videoVincent from '@/assets/video/temoignage_vincent_delevoye.mp4'
import TheFooter from '@/components/layout/TheFooter.vue'
import { OFFERS, type JobOffer } from '@/data/jobOffers'
import { scrollRevealClass, useScrollReveal } from '@/composables/useScrollReveal'
import { useSeo } from '@/composables/useSeo'

/**
 * Hero de la BU Product, sur le même gabarit que DigitalView.vue (Full Page
 * Snap Scroll, cf. CLAUDE.md) mais avec la photo à gauche et le texte à droite
 * sur desktop. Textes et chiffres : placeholders à valider par les RH.
 */
useSeo({
  title: 'BU Product - ESN à Wasquehal, dans la métropole lilloise',
  description:
    "Découvrez l'expertise Product de Faceel-IT, ESN basée à Wasquehal, " +
    'au service des entreprises de la métropole lilloise.',
})

const router = useRouter()

/**
 * Photos du cadre central de « Nos BUs, Expertes de vos besoins. » et
 * citation associée (`quoteId` = `QUOTES[].id`). Pour en ajouter ou remplacer
 * une : importer le fichier ci-dessus puis ajouter une entrée ici
 * (`position` = `object-position` pour cadrer le visage). Une seule entrée :
 * cadre fixe, sans rotation, les deux citations restent visibles ; liste
 * vide : repli sur le texte placeholder.
 */
interface QuotePhoto {
  id: string
  src: string
  alt: string
  position: string
  quoteId: 'left' | 'right'
}

const QUOTE_PHOTOS: QuotePhoto[] = [
  {
    id: 'laetitia',
    src: imgLaetitia,
    alt: 'Laetitia Lesaffre, Directrice BU Product',
    position: '55% 35%',
    quoteId: 'left',
  },
  {
    id: 'victoire',
    src: imgVictoire,
    alt: 'Victoire Machowiak, Responsable RH BU Product',
    position: '50% 25%',
    quoteId: 'right',
  },
]

/** Intervalle de rotation : assez long pour lire une citation. */
const QUOTE_ROTATION_MS = 5000

const quotePhotoIndex = ref(0)
const hasMultipleQuotePhotos = computed(() => QUOTE_PHOTOS.length > 1)
/** Personne affichée ; `null` = pas de rotation, toutes les citations visibles. */
const activeQuoteId = computed(() =>
  hasMultipleQuotePhotos.value ? QUOTE_PHOTOS[quotePhotoIndex.value]!.quoteId : null,
)

// Rotation automatique, suspendue tant que la souris survole le bloc (photo
// ou citations) ou qu'un de ses éléments a le focus, et jamais démarrée sous
// `prefers-reduced-motion` (le clic sur la photo reste possible).
const quotesInteracting = ref(false)
let quoteTimer: ReturnType<typeof setInterval> | undefined

function nextQuotePhoto() {
  quotePhotoIndex.value = (quotePhotoIndex.value + 1) % QUOTE_PHOTOS.length
}

onMounted(() => {
  if (!hasMultipleQuotePhotos.value) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  quoteTimer = setInterval(() => {
    if (!quotesInteracting.value) nextQuotePhoto()
  }, QUOTE_ROTATION_MS)
})

onUnmounted(() => {
  if (quoteTimer !== undefined) clearInterval(quoteTimer)
})

const heroTextEl = useTemplateRef<HTMLElement>('heroTextEl')
const heroTextReveal = useScrollReveal(heroTextEl)
const heroImageEl = useTemplateRef<HTMLElement>('heroImageEl')
const heroImageReveal = useScrollReveal(heroImageEl)

const introHeaderEl = useTemplateRef<HTMLElement>('introHeaderEl')
const introHeaderReveal = useScrollReveal(introHeaderEl)
// un seul observateur sur la grille : les deux citations partagent l'etat, le stagger est porte par le delai
const quotesGridEl = useTemplateRef<HTMLElement>('quotesGridEl')
const quotesReveal = useScrollReveal(quotesGridEl)

// TODO: remplacer les placeholders par les vrais temoignages et postes
const expertiseEl = useTemplateRef<HTMLElement>('expertiseEl')
const expertiseReveal = useScrollReveal(expertiseEl)
const isExpertiseVisible = computed(() => expertiseReveal.value !== 'hidden')

interface ExpertiseOffer {
  name: string
  headline: string
  description: string
  /** Attribut `d` d'une icône trait 24×24 (stroke `currentColor`). */
  iconPath: string
  /** Carte mise en avant (bordure accent), cf. maquette : une seule. */
  featured?: boolean
}

// TODO: textes a valider par les RH
const EXPERTISE_OFFERS: ExpertiseOffer[] = [
  {
    name: 'NAISSANCE DU PROJET',
    headline: 'Cadrage & conception UX/UI',
    description:
      "De l'idée au prototype : ateliers de cadrage, recherche utilisateur et conception UI/UX pour poser les fondations solides de votre produit digital.",
    iconPath:
      'M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18',
  },
  {
    name: 'DÉROULEMENT',
    headline: 'Pilotage & Intervention',
    description:
      'Gestion de projet digital de A à Z : pilotage de la roadmap produit, coordination des équipes et intervention au plus près des besoins.',
    iconPath:
      'M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    featured: true,
  },
  {
    name: 'MAINTIEN',
    headline: 'Maintien en condition & Évolutions',
    description:
      'Suivi des performances, corrections et évolutions produit continues pour garder votre produit fiable et en phase avec ses utilisateurs.',
    iconPath:
      'M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z',
  },
]

// TODO: remplacer les 10 metiers factices par les vrais intitules et descriptions
const activeExpert = ref(1)
const experts = [
  {
    id: 1,
    title: 'Product Owner',
    description:
      'Pilotez le backlog produit et faites le lien entre les besoins métier et les équipes de développement.',
  },
  {
    id: 2,
    title: 'Product Manager',
    description:
      "Définissez la vision et la roadmap produit, de la découverte des besoins jusqu'au suivi des résultats.",
  },
  {
    id: 3,
    title: 'UX/UI Designer',
    description:
      "Concevez des interfaces claires et utiles, de la recherche utilisateur jusqu'au prototype.",
  },
  {
    id: 4,
    title: 'Product Analyst / Data Product Manager',
    description:
      'Analysez les usages, mesurez la performance des fonctionnalités et éclairez les décisions produit par la donnée.',
  },
  {
    id: 5,
    title: 'UX Researcher',
    description:
      "Menez des entretiens, tests utilisateurs et parcours d'observation pour ancrer chaque décision dans des besoins réels.",
  },
  {
    id: 6,
    title: 'UI Designer / Design System Specialist',
    description:
      "Déclinez l'identité visuelle en interfaces cohérentes, accessibles et maintenables via un design system structuré.",
  },
  {
    id: 7,
    title: 'Scrum Master / Agile Coach',
    description:
      "Fluidifiez les rituels, levez les blocages d'équipe et accompagnez l'amélioration continue au rythme du produit.",
  },
  {
    id: 8,
    title: 'Technical Product Owner',
    description:
      'Faites le lien entre enjeux métier, architecture technique et priorisation du backlog avec les équipes de développement.',
  },
  {
    id: 9,
    title: 'Discovery & Cadrage Lead',
    description:
      'Structurez les ateliers de cadrage, validez la faisabilité et alignez les parties prenantes avant le lancement.',
  },
  {
    id: 10,
    title: 'Product Ops',
    description:
      "Optimisez les outils, processus et rituels transverses pour faire gagner en efficacité l'ensemble des équipes produit.",
  },
]

const executionEl = useTemplateRef<HTMLElement>('executionEl')
const executionReveal = useScrollReveal(executionEl)
const isExecutionVisible = computed(() => executionReveal.value !== 'hidden')

// TODO: remplacer les faux textes par de vrais temoignages, noms et postes
const clientTestimonials = [
  {
    id: 'client-1',
    text: 'Témoignage client à venir : un retour sur la qualité du pilotage et de la collaboration avec la BU Product.',
    name: 'Prénom Nom',
    role: 'Client',
  },
  {
    id: 'client-2',
    text: 'Deuxième témoignage client à venir : un retour sur la transition entre cadrage, conception et exécution.',
    name: 'Prénom Nom',
    role: 'Client',
  },
  {
    id: 'client-3',
    text: 'Troisième témoignage client à venir : un retour sur la réactivité et la qualité des livrables.',
    name: 'Prénom Nom',
    role: 'Client',
  },
]
const consultantTestimonials = [
  {
    id: 'consultant-1',
    text: "Ce que j'aime chez Faceel-it ? On n'est jamais seul sur un projet. Du cadrage à la mise en production, je suis accompagné de A à Z c'est vraiment agréable",
    name: 'Prénom Nom',
    role: 'Consultant Product',
  },
  {
    id: 'consultant-2',
    text: "Deuxième témoignage consultant à venir : un retour sur l'accompagnement et la montée en compétences.",
    name: 'Prénom Nom',
    role: 'Consultant Product',
  },
  {
    id: 'consultant-3',
    text: 'Troisième témoignage consultant à venir : un retour sur la variété des missions et la liberté de proposition.',
    name: 'Prénom Nom',
    role: 'Consultant Product',
  },
]
// 2 cartes a taille fixe : une colonne client, une colonne consultant. A chaque rotation,
// seul le contenu avance d'un cran (3 paires), la grille reste calee sur 2 cartes
const visibleTestimonials = ref([clientTestimonials[0]!, consultantTestimonials[0]!])
let testimonialPair = 0
let testimonialsInterval: ReturnType<typeof setInterval> | undefined
let testimonialTimeouts: ReturnType<typeof setTimeout>[] = []

// apparition au scroll : immediate, puis +300 ms par carte.
// Porte par le <li> seulement : le <Transition> de rotation, a l'interieur, n'est pas retarde.
// Classes litterales pour que Tailwind les genere.
const testimonialsGridEl = useTemplateRef<HTMLElement>('testimonialsGridEl')
const testimonialsReveal = useScrollReveal(testimonialsGridEl)
// titre : les animations CSS ne partent qu'a l'entree dans le viewport (sinon elles
// sont deja finies quand l'utilisateur arrive sur la section)
const titleRef = useTemplateRef<HTMLElement>('titleRef')
const titleReveal = useScrollReveal(titleRef)
const isTitleVisible = computed(() => titleReveal.value === 'visible')
const TESTIMONIAL_DELAYS = ['delay-0', 'delay-[300ms]']

function swapTestimonials() {
  testimonialPair = (testimonialPair + 1) % clientTestimonials.length
  visibleTestimonials.value[0] = clientTestimonials[testimonialPair]!
  testimonialTimeouts = [
    setTimeout(() => {
      visibleTestimonials.value[1] = consultantTestimonials[testimonialPair]!
    }, 1000),
  ]
}

onMounted(() => {
  testimonialsInterval = setInterval(swapTestimonials, 10000)
})

onUnmounted(() => {
  clearInterval(testimonialsInterval)
  testimonialTimeouts.forEach(clearTimeout)
})

const ROTATING_WORDS = ['quand ?', 'pourquoi ?', 'pour ?']
const wordIndex = ref(0)
let wordInterval: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  wordInterval = setInterval(() => {
    wordIndex.value = (wordIndex.value + 1) % ROTATING_WORDS.length
  }, 2500)
})

onUnmounted(() => {
  clearInterval(wordInterval)
})

const realisationsEl = useTemplateRef<HTMLElement>('realisationsEl')
const realisationsReveal = useScrollReveal(realisationsEl)
const isRealisationsVisible = computed(() => realisationsReveal.value !== 'hidden')

interface CaseStudy {
  name: string
  description: string
  /** Graine picsum.photos  déterministe (même visuel à chaque rendu/build),
   *  pas d'image aléatoire. Absente quand `image` est fourni (cas réel, ex.
   *  Boulanger) : pas besoin d'un visuel de substitution. */
  seed?: string
  /** Image de fond réelle (remplace le picsum)  uniquement pour les cas
   *  clients réels, documentés, avec un visuel propre. */
  image?: string
  /** Logo blanc affiché à la place du nom en texte uniquement pour les cas
   *  clients réels disposant d'un logo officiel (ex. Boulanger). */
  logo?: string
  /** Présent uniquement pour les cas clients réels, documentés par une page
   *  de référence dédiée : la carte entière devient un lien. */
  to?: RouteLocationRaw
  /** Fond de marque (ex. orange Boulanger) remplace le fond neutre par
   *  défaut de la carte ; pilote aussi le cadrage de l'image (cf. template :
   *  `object-contain` diminué plutôt que `object-cover` plein cadre). */
  bgColor?: string
}

const CASE_STUDIES: CaseStudy[] = [
  {
    name: 'Boulanger',
    description:
      "Refonte complète de l'application Boulanger pour moderniser l'interface et accompagner le lancement des projets stratégiques.",
    image: '/images/partners/boulanger/tel.png',
    logo: '/images/partners/boulanger-white.svg',
    to: { name: 'reference-boulanger' },
    bgColor: 'bg-[#ff6200]',
  },
  {
    name: 'Adeo',
    description:
      'Déploiement de solutions IA et automatisation des flux de données RH pour garantir une vision globale et fiable des applications internes.',
    /** `/images/references/adeo.svg` : seul fichier logo Adeo du dépôt, déjà
     *  utilisé tel quel (logo multicolore, pas de variante blanche) dans
     *  AdeoView.vue pas de fichier `adeo-white.svg`. Couleur de marque
     *  `#059dab` reprise de ce même fichier (teal), pas `#004f9f`. */
    image: '/images/partners/adeo/tt.png',
    logo: '/images/references/adeo.svg',
    to: { name: 'reference-adeo' },
    bgColor: 'bg-[#059dab]',
  },
]

const jobsEl = useTemplateRef<HTMLElement>('jobsEl')
const jobsReveal = useScrollReveal(jobsEl)
const isJobsVisible = computed(() => jobsReveal.value !== 'hidden')

// Source unique : meme catalogue que /consulter-nos-offres, filtre sur la BU.
const productJobs = computed(() => OFFERS.filter((offer) => offer.category === 'Product'))

const selectedJob = ref<JobOffer | null>(null)
const isModalOpen = ref(false)

function openModal(job: JobOffer) {
  selectedJob.value = job
  isModalOpen.value = true
}

function closeModal() {
  isModalOpen.value = false
}

function goToJob(id: number) {
  router.push({ name: 'offre-detail', params: { id } })
}

function goToSelectedJobDetail() {
  if (!selectedJob.value) return
  goToJob(selectedJob.value.id)
  closeModal()
}

const QUOTES = [
  {
    id: 'left',
    text: 'Etre à l’écoute est pour moi le plus important pour répondre au mieux au besoin de nos clients.',
    name: 'Laetitia Lesaffre',
    role: 'Directrice BU Product',
  },
  {
    id: 'right',
    text: 'Je cherche avant tout des qualités humaines avant des qualités techniques.',
    name: 'Victoire Machowiak',
    role: 'Responsable RH BU Product  ',
  },
]

// chiffres masques tant que les vraies valeurs ne sont pas validees
const SHOW_KPIS = false

// Ancienne section « Nos clients le disent, nos collaborateurs le pensent ! »
// (placeholders Photo / Prénom Nom) mise de côté, pas supprimée : repasser à
// `true` pour la réafficher quand les vrais témoignages seront fournis.
const SHOW_PLACEHOLDER_TESTIMONIALS = false

// Section vidéo « Paroles de collaborateurs », même principe que DigitalView.vue.
const COLLAB_VIDEO = { name: 'Vincent Delevoye', role: 'Ingénieur OPS', src: videoVincent }

// TODO: valeurs a confirmer, indicateurs fictifs en attendant les vrais chiffres
const KPIS = [
  { label: 'Collaborateurs', value: 'XX' },
  { label: 'Projets cadrés', value: 'XX' },
  { label: 'Taux de satisfaction', value: 'XX%' },
]

const kpiIndex = ref(0)
let kpiInterval: ReturnType<typeof setInterval> | undefined

const visibleKpis = computed(() => [
  KPIS[kpiIndex.value]!,
  KPIS[(kpiIndex.value + 1) % KPIS.length]!,
])

onMounted(() => {
  kpiInterval = setInterval(() => {
    kpiIndex.value = (kpiIndex.value + 1) % KPIS.length
  }, 3500)
})

onUnmounted(() => {
  clearInterval(kpiInterval)
})
</script>

<template>
  <div class="h-dvh w-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory">
    <section
      id="hero"
      data-theme="dark"
      class="relative min-h-dvh w-full shrink-0 snap-start snap-always bg-[#000066] flex flex-col justify-center"
    >
      <div
        class="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-primary-700/40 to-transparent"
        aria-hidden="true"
      />

      <div
        class="grid w-full grid-cols-1 items-stretch gap-4 px-4 pt-20 pb-4 sm:px-6 md:pt-24 lg:pt-24 lg:gap-12 lg:px-8 lg:pb-4 lg:grid-cols-[2fr_3fr] xl:mx-auto xl:max-w-[1600px] xl:grid-cols-[3fr_4fr] xl:gap-20 xl:px-12"
      >
        <div
          ref="heroTextEl"
          class="flex h-full max-w-2xl flex-col lg:max-w-none"
          :class="
            scrollRevealClass(heroTextReveal, 'up', {
              offsetClass: '',
              durationClass: 'duration-1000',
            })
          "
        >
          <!-- fix contraste texte : vert accent trop sombre une fois rendu sur navy -->
          <p class="mb-3 font-bold uppercase tracking-widest text-blue-100 lg:mb-3">BU Product</p>
          <h1 class="mb-3 font-display text-2xl font-black leading-tight text-white md:mb-4 md:text-4xl lg:mb-4 lg:text-5xl 2xl:text-6xl">
            Notre expertise dans la métropole lilloise
          </h1>
          <p class="mb-2 text-sm text-white sm:text-base md:mb-6 md:text-xl lg:mb-4 lg:text-lg xl:text-xl 2xl:text-2xl">
            De l'atelier de cadrage à la conception UX/UI, jusqu'au pilotage de votre roadmap
            produit : notre BU Product accompagne vos projets digitaux au plus près de vos
            utilisateurs.
          </p>

          <ul class="mt-6 hidden flex-col gap-3 text-lg md:mt-8 md:flex md:text-xl lg:mt-2 lg:gap-2 lg:text-lg xl:mt-4 xl:gap-3 xl:text-xl 2xl:text-2xl">
            <li class="flex items-center gap-3 text-white">
              <span class="text-accent-500" aria-hidden="true">&bull;</span>
              Product management et pilotage de roadmap produit
            </li>
            <li class="flex items-center gap-3 text-white">
              <span class="text-accent-500" aria-hidden="true">&bull;</span>
              Conception UX/UI centrée utilisateur
            </li>
            <li class="flex items-center gap-3 text-white">
              <span class="text-accent-500" aria-hidden="true">&bull;</span>
              Des produits digitaux utiles, mesurés et améliorés en continu
            </li>
          </ul>

          <!-- Bouton repris du héro de DigitalView.vue (même style), visible
               uniquement sur desktop : masqué sur mobile et tablette. Noir
               pur sur accent-500 pour le contraste WCAG (6,8:1). -->
          <button
            type="button"
            class="mt-4 hidden w-fit self-start rounded-full bg-accent-500 px-8 py-3 text-base font-bold text-black shadow-soft transition-all duration-300 hover:scale-105 hover:shadow-glow lg:inline-flex xl:mt-6 xl:px-10 xl:py-4 xl:text-lg"
            @click="router.push({ name: 'offres', query: { bu: 'Product' } })"
          >
            Découvrir nos offres
          </button>
        </div>

        <!-- wrapper = 1 colonne de la grille ; l'espacement est en padding (pas en margin)
             pour que l'img remplisse son wrapper sans deborder sur le texte -->
        <div class="min-w-0 lg:order-first lg:pl-6 lg:pr-10 xl:self-center xl:pl-10">
          <img
            ref="heroImageEl"
            :src="imgHero"
            alt="Equipe Product de Faceel-IT"
            class="mt-2 max-h-[160px] w-full rounded-[2rem] object-cover object-[center_30%] shadow-2xl transition-all duration-500 ease-out hover:scale-[1.02] hover:shadow-2xl md:max-h-[300px] lg:mt-0 lg:aspect-[3/2] lg:h-full lg:max-h-[80vh] xl:h-[min(62vh,640px)] xl:max-h-none"
            :class="
              scrollRevealClass(heroImageReveal, 'left', {
                offsetClass: '-translate-x-16',
                durationClass: 'duration-1000',
              })
            "
          />
        </div>
      </div>

      <div v-if="SHOW_KPIS" class="px-4 sm:px-6 lg:px-8 xl:px-12">
        <Transition
          mode="out-in"
          enter-active-class="transition-all duration-300 ease-out"
          leave-active-class="transition-all duration-300 ease-in"
          enter-from-class="opacity-0 translate-x-4"
          leave-to-class="opacity-0 -translate-x-4"
        >
          <!-- fix hauteur saut : reserve l'espace entre les deux etats de l'animation -->
          <!-- force premier plan, fix z-index couleur -->
          <div
            :key="kpiIndex"
            class="relative z-20 mt-4 grid min-h-[96px] w-full grid-cols-2 gap-8 px-8 pb-4 text-center transform-gpu md:hidden"
          >
            <div v-for="kpi in visibleKpis" :key="kpi.label">
              <p class="font-display text-3xl font-bold text-accent-500">{{ kpi.value }}</p>
              <p class="mt-2 text-sm text-white">{{ kpi.label }}</p>
            </div>
          </div>
        </Transition>

        <div
          class="relative z-20 mt-8 hidden w-full grid-cols-3 gap-4 px-4 pb-8 text-center sm:gap-6 md:grid md:px-16 lg:mt-6 lg:pb-4 lg:gap-8 lg:px-32"
        >
          <div v-for="kpi in KPIS" :key="kpi.label">
            <p class="font-display text-2xl font-bold text-accent-500 md:text-3xl lg:text-4xl">
              {{ kpi.value }}
            </p>
            <p class="mt-2 text-xs text-white sm:text-sm lg:text-base">{{ kpi.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <section
      id="presentation"
      data-theme="light"
      class="relative min-h-dvh w-full shrink-0 snap-start snap-always flex flex-col justify-center bg-light px-4 pt-20 pb-8 sm:px-6 md:pt-36 md:pb-24 lg:px-8 lg:pb-32 xl:px-12"
    >
      <header
        ref="introHeaderEl"
        class="mx-auto max-w-4xl text-center"
        :class="scrollRevealClass(introHeaderReveal, 'up')"
      >
        <h2 class="font-display text-display text-primary-900">
          Nos BUs, Expertes de vos besoins.
        </h2>
        <!-- accent-700 : le vert accent clair ne passe pas le contraste sur fond clair -->
        <p class="mt-3 text-sm font-semibold leading-relaxed text-accent-700 [@media(max-height:700px)]:text-xs md:mt-4 md:text-lg">
          Chez Faceel-it, l'accompagnement c'est une vraie valeur, pas juste un mot. C'est pour ça que nous nous sommes organisés en BUs spécialisées : chaque client reçoit une réponse sur-mesure.
        </p>
      </header>

      <!-- mobile : photo, citation 1, citation 2 ; desktop : citation | photo | citation -->
      <div
        ref="quotesGridEl"
        @mouseenter="quotesInteracting = true"
        @mouseleave="quotesInteracting = false"
        @focusin="quotesInteracting = true"
        @focusout="quotesInteracting = false"
        class="mx-auto mt-6 grid w-full max-w-[1500px] grid-cols-1 items-center gap-4 sm:mt-12 sm:grid-cols-[1fr_auto_1fr] sm:gap-6 lg:mt-16 lg:gap-10"
      >
        <!-- Cadre central : taille fixe (classes `size-*`), photos superposées
             en fondu : changer de photo ne déplace jamais le texte autour. -->
        <component
          :is="hasMultipleQuotePhotos ? 'button' : 'div'"
          :type="hasMultipleQuotePhotos ? 'button' : undefined"
          :role="hasMultipleQuotePhotos || QUOTE_PHOTOS.length === 0 ? undefined : 'img'"
          :aria-label="
            hasMultipleQuotePhotos
              ? `Photo suivante, ${quotePhotoIndex + 1} sur ${QUOTE_PHOTOS.length}`
              : QUOTE_PHOTOS[0]?.alt
          "
          class="relative order-1 mx-auto block size-36 max-sm:col-start-1 max-sm:row-start-1 sm:order-2 overflow-hidden rounded-[2rem] bg-gray-100 text-center transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-primary-900 motion-reduce:transition-none motion-reduce:hover:scale-100 [@media(max-height:700px)]:size-28 sm:size-56 md:size-64 lg:size-72"
          :class="hasMultipleQuotePhotos ? 'cursor-pointer' : ''"
          @click="hasMultipleQuotePhotos ? nextQuotePhoto() : undefined"
        >
          <template v-if="QUOTE_PHOTOS.length > 0">
            <img
              v-for="(photo, index) in QUOTE_PHOTOS"
              :key="photo.id"
              :src="photo.src"
              alt=""
              loading="lazy"
              decoding="async"
              class="absolute inset-0 size-full object-cover transition-opacity duration-700 ease-in-out motion-reduce:transition-none"
              :class="index === quotePhotoIndex ? 'opacity-100' : 'opacity-0'"
              :style="{ objectPosition: photo.position }"
            />
          </template>
          <!-- TODO: aucune photo configurée dans QUOTE_PHOTOS -->
          <span
            v-else
            class="flex size-full items-center justify-center px-2 text-sm font-medium text-gray-500 md:text-xl"
          >
            Photo (Laëtitia &amp; Victoire)
          </span>
        </component>
        <!-- Hors du bouton (son aria-label l'emporterait) : annonce la
             personne affichée aux lecteurs d'écran. Position absolue : pas de
             cellule de grille. -->
        <span v-if="hasMultipleQuotePhotos" class="sr-only" aria-live="polite">
          {{ QUOTE_PHOTOS[quotePhotoIndex]!.alt }}
        </span>

        <figure
          v-for="(quote, index) in QUOTES"
          :key="quote.id"
          class="min-w-0 px-2 py-0 max-sm:col-start-1 max-sm:row-start-2 sm:px-0 sm:py-2 lg:px-6 lg:py-4"
          :class="[
            index === 0 ? 'order-2 sm:order-1' : 'order-3',
            scrollRevealClass(quotesReveal, 'up', {
              delayClass: index === 0 ? '' : 'delay-300',
            }),
          ]"
        >
          <!-- Les deux citations restent dans la grille : la place est celle de
               la plus grande, l'inactive est seulement `invisible` (absente de
               l'arbre d'accessibilité). Sur mobile elles partagent la même
               cellule, donc une seule occupe la hauteur. -->
          <div
            class="transition-opacity duration-700 ease-in-out motion-reduce:transition-none"
            :class="
              activeQuoteId === null || activeQuoteId === quote.id
                ? 'visible opacity-100'
                : 'invisible opacity-0'
            "
          >
            <blockquote class="text-sm italic leading-relaxed text-primary-900 sm:text-xs md:text-sm lg:text-xl xl:text-2xl">
              « {{ quote.text }} »
            </blockquote>
            <figcaption class="mt-2 sm:mt-4 lg:mt-8">
              <p class="font-display text-base font-bold text-accent-700 sm:text-sm lg:text-xl">{{ quote.name }}</p>
              <p class="text-sm text-primary-900/70 sm:text-xs lg:text-base">{{ quote.role }}</p>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>

    <!-- section 3 (Expertise), fond bleu, cartes plates claires. Seule la carte
         centrale porte la bordure accent a gauche : une touche, jamais un aplat.
         Mobile : icone a gauche du texte plutot qu'au-dessus. -->
    <section
      id="expertise-offre"
      ref="expertiseEl"
      data-theme="dark"
      class="relative h-dvh w-full shrink-0 snap-start snap-always overflow-hidden bg-[#000066] flex flex-col justify-center px-4 pt-24 pb-6 sm:px-6 md:pb-12 lg:px-8 xl:px-12"
    >
      <div
        class="mx-auto flex max-w-3xl flex-col items-center text-center"
        :class="
          isExpertiseVisible
            ? 'translate-y-0 opacity-100 transition-all duration-700 ease-out'
            : 'translate-y-8 opacity-0'
        "
      >
        <h2
          class="font-display text-4xl font-black tracking-tight text-white underline decoration-accent-500 decoration-[6px] underline-offset-8 md:text-6xl"
        >
          NOTRE EXPERTISE
        </h2>
        <p class="mt-4 text-base text-white md:mt-8 md:text-xl lg:mt-6 lg:text-lg">
          Notre expertise Product, du cadrage à la mise en production.
        </p>
      </div>

      <!-- `mt-16 md:mt-24` (au lieu de `mt-10`) : les paliers de hauteur
           mobile ci-dessous (bloc <style>) imposent déjà `margin-top` en
           `!important` sur `.expertise-grid` à 900px/740px de haut ils
           continuent de s'appliquer quelle que soit la valeur de base, donc
           ce changement n'a besoin d'aucun ajustement mobile supplémentaire. -->
      <div
        class="expertise-grid mx-auto mt-8 flex w-full max-w-[1400px] shrink-0 snap-x snap-mandatory gap-4 overflow-x-auto pb-2 hide-scrollbar md:mt-12 lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:pb-0"
      >
        <article
          v-for="(offer, index) in EXPERTISE_OFFERS"
          :key="offer.name"
          :style="{ transitionDelay: isExpertiseVisible ? `${index * 150}ms` : '0ms' }"
          :class="[
            'expertise-card flex w-[85vw] shrink-0 snap-center items-start gap-4 rounded-3xl bg-gray-50 p-6 text-left sm:p-8 md:gap-6 md:p-10 lg:w-auto lg:flex-col lg:min-h-[360px] lg:gap-4 lg:p-8',
            offer.featured && 'border-l-4 border-accent-500',
            isExpertiseVisible
              ? 'translate-y-0 opacity-100 transition-all duration-700 ease-out'
              : 'translate-y-8 opacity-0 transition-none',
          ]"
        >
          <div
            :class="[
              'expertise-icon flex size-11 shrink-0 items-center justify-center rounded-2xl md:size-16',
              offer.featured ? 'bg-accent-500 text-[#000066]' : 'bg-[#000066] text-white',
            ]"
            aria-hidden="true"
          >
            <svg
              class="size-5 md:size-8"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                :d="offer.iconPath"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>

          <!-- md:mt-4 + gap-6 = marge fixe de 40px : le texte démarre au même niveau dans les 3 cartes -->
          <div class="min-w-0 lg:mt-4">
            <p class="text-sm font-bold uppercase tracking-widest text-accent-700">
              {{ offer.name }}
            </p>
            <h3
              class="expertise-headline mt-2 font-display text-xl font-bold leading-tight text-[#000066] md:text-3xl lg:text-2xl"
            >
              {{ offer.headline }}
            </h3>
            <p class="expertise-desc mt-3 text-base leading-relaxed text-gray-700 md:text-lg lg:text-base">
              {{ offer.description }}
            </p>
          </div>
        </article>
      </div>
    </section>

    <section
      id="experts"
      data-theme="light"
      class="relative min-h-dvh w-full shrink-0 snap-start snap-always flex flex-col justify-center bg-white px-4 pt-20 pb-6 sm:px-6 md:pt-32 md:pb-16 lg:px-8 xl:px-12"
    >
      <div class="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-12">
        <div class="lg:sticky lg:top-32">
          <h2
            class="font-display text-3xl font-black text-primary-900 underline decoration-accent-500 decoration-[6px] underline-offset-8 md:text-4xl lg:text-5xl"
          >
            Nos experts
          </h2>
          <p class="mt-4 max-w-md text-base leading-relaxed text-gray-600 md:mt-6 md:text-lg">
            Derrière chaque projet, il y a une équipe ! Des profils complémentaires, réunis du
            cadrage à la mise en production.
          </p>
        </div>

        <!-- colonne droite : liste scrollable ; wrapper relatif pour porter le fondu et l'indicateur de scroll -->
        <div class="relative">
          <div class="flex max-h-[50dvh] flex-col gap-3 overflow-y-auto pr-4 hide-scrollbar md:gap-4 lg:max-h-[600px]">
            <div
              v-for="expert in experts"
              :key="expert.id"
              class="cursor-pointer rounded-[2rem] border-2 p-4 transition-all duration-300 motion-reduce:transition-none md:p-6 lg:p-8"
              :class="
                activeExpert === expert.id
                  ? 'border-accent-500 bg-white shadow-soft'
                  : 'border-gray-200 bg-white'
              "
              @click="activeExpert = expert.id"
            >
              <button
                type="button"
                class="flex w-full items-center gap-4 text-left"
                :aria-expanded="activeExpert === expert.id"
                :aria-controls="`expert-panel-${expert.id}`"
              >
                <span class="font-display text-lg font-black text-accent-700 md:text-xl">
                  {{ String(expert.id).padStart(2, '0') }}.
                </span>
                <span
                  class="flex-1 text-lg font-bold transition-colors duration-300 motion-reduce:transition-none md:text-xl"
                  :class="activeExpert === expert.id ? 'text-primary-900' : 'text-primary-900/60'"
                >
                  {{ expert.title }}
                </span>
                <svg
                  class="size-6 shrink-0 text-primary-900 transition-transform duration-300 motion-reduce:transition-none"
                  :class="activeExpert === expert.id ? 'rotate-180' : ''"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              <!-- rétraction douce via grid-rows 0fr -> 1fr ; inert pour sortir le contenu masqué du focus -->
              <div
                :id="`expert-panel-${expert.id}`"
                class="grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none"
                :class="activeExpert === expert.id ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
                :inert="activeExpert !== expert.id"
              >
                <div class="overflow-hidden">
                  <p class="pt-4 leading-relaxed text-gray-600">{{ expert.description }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- fondu bas : suggere que la liste continue -->
          <div
            class="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent"
            aria-hidden="true"
          ></div>
          <!-- indicateur de scroll, dans la gouttiere de la grille (gap-12) pour ne pas chevaucher le texte -->
          <div
            class="pointer-events-none absolute -right-8 bottom-6 hidden text-accent-500 animate-bounce motion-reduce:animate-none lg:block"
            aria-hidden="true"
          >
            <svg class="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>

    <section
      id="execution"
      ref="executionEl"
      data-theme="dark"
      class="relative h-dvh w-full shrink-0 snap-start snap-always overflow-hidden bg-[#000066] flex flex-col justify-center px-4 pt-20 pb-6 sm:px-6 md:pt-24 md:pb-12 lg:px-8 xl:px-12"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-primary-700/40 to-transparent"
      />

      <div
        class="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-4 md:grid-cols-2 md:items-center md:gap-10 lg:gap-16"
      >
        <img
          :src="imgFaceel04"
          alt="Équipe Faceel-IT en intervention chez un client."
          class="h-40 w-full rounded-3xl object-cover shadow-2xl md:h-[60vh] lg:h-[65vh]"
          :class="
            isExecutionVisible
              ? 'translate-x-0 opacity-100 transition-all duration-700 ease-out'
              : '-translate-x-8 opacity-0'
          "
        />

        <div>
          <h2
            class="font-display text-2xl font-black text-white md:text-4xl lg:text-5xl"
            :class="
              isExecutionVisible
                ? 'translate-y-0 opacity-100 transition-all duration-700 ease-out'
                : 'translate-y-8 opacity-0'
            "
          >
            De la cohésion à l'exécution.
          </h2>
          <div
            class="mt-3 space-y-2 text-sm leading-relaxed text-white md:mt-4 md:space-y-4 md:text-base lg:text-lg"
            :class="
              isExecutionVisible
                ? 'translate-x-0 opacity-100 transition-all duration-700 delay-150 ease-out'
                : 'translate-x-8 opacity-0'
            "
          >
            <p>
              Notre force réside dans le lien qui unit nos équipes Product. Nos collaborateurs
              partagent une culture commune et parlent le même langage.
            </p>
            <p>
              Cette synergie et cette communication fluide nous permettent de piloter vos projets digitaux
              de bout en bout, garantissant une transition parfaite entre le cadrage stratégique, la
              conception UX/UI et l'exécution technique.
            </p>
            <p class="font-bold">
              Une équipe soudée pour des projets réussis : c'est ça aussi, l'esprit Faceel-it.
            </p>
          </div>
          <RouterLink
            to="/contact-entreprise"
            class="mt-4 inline-block rounded-full bg-[#12D80A] px-6 py-3 font-bold text-white transition-colors hover:bg-accent-400 md:mt-8 md:px-8 md:py-4"
          >
            Parlons de votre projet !
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Section vidéo (remplace temporairement les témoignages placeholders
         ci-dessous). Reprend la structure de « Paroles de collaborateurs »
         (DigitalView.vue) avec une seule vidéo centrée ; thème CLAIR pour
         garder l'alternance (la section précédente et la suivante sont
         sombres). `preload="metadata"` : le fichier pèse ~14 Mo. -->
    <section
      id="temoignage-video"
      data-theme="light"
      class="relative min-h-dvh w-full shrink-0 snap-start snap-always flex flex-col justify-center overflow-hidden bg-white px-4 pt-20 pb-6 sm:px-6 md:pt-24 md:pb-16 lg:px-8"
    >
      <div class="mx-auto w-full max-w-[1400px]">
        <h2
          class="text-center font-display text-2xl font-black text-primary-900 sm:text-3xl md:text-4xl lg:text-5xl"
        >
          Paroles de collaborateurs
        </h2>

        <figure class="temoignage-video mx-auto mt-4 md:mt-8">
          <!-- TODO: sous-titres (<track kind="captions">) à fournir avec la vidéo. -->
          <video
            controls
            playsinline
            preload="metadata"
            :src="COLLAB_VIDEO.src"
            :aria-label="'Témoignage vidéo de ' + COLLAB_VIDEO.name"
            class="aspect-video w-full rounded-2xl border border-primary-900/15 bg-black object-cover shadow-2xl shadow-primary-950/20"
          />
          <figcaption class="mt-3 text-center">
            <span class="block font-semibold text-primary-900">{{ COLLAB_VIDEO.name }}</span>
            <span class="block text-sm text-accent-700">{{ COLLAB_VIDEO.role }}</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <section
      v-if="SHOW_PLACEHOLDER_TESTIMONIALS"
      id="temoignages"
      data-theme="light"
      class="relative min-h-dvh w-full shrink-0 snap-start snap-always flex flex-col justify-center overflow-x-hidden bg-white px-4 pt-32 pb-16 sm:px-6 lg:px-8 xl:px-12"
    >
      <header class="mx-auto max-w-4xl text-center">
        <h2 ref="titleRef" class="font-display text-2xl font-bold text-primary-900 sm:text-3xl lg:text-4xl">
          <span class="typewriter-base" :class="{ typewriter: isTitleVisible }"
            >Nos clients le disent,</span
          >
          {{ ' ' }}
          <span class="underline-base" :class="{ 'animated-underline': isTitleVisible }"

            >nos collaborateurs le pensent !</span
          >
        </h2>
      </header>

      <ul
        ref="testimonialsGridEl"
        class="mx-auto mt-8 grid w-full max-w-7xl grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:gap-8"
      >
        <li
          v-for="(item, index) in visibleTestimonials"
          :key="index"
          class="min-w-0"
          :class="
            scrollRevealClass(testimonialsReveal, 'left', {
              delayClass: TESTIMONIAL_DELAYS[index]!,
              durationClass: 'duration-700',
            })
          "
        >
          <!-- out-in sur le contenu seul : le <li> garde sa taille, pas de layout shift -->
          <Transition mode="out-in" name="fade">
            <figure :key="item.id">
              <!-- TODO: remplacer par la photo de la personne -->
              <div
                role="img"
                :aria-label="`Photo de ${item.name}`"
                class="flex h-48 w-full items-center justify-center rounded-[2rem] bg-gray-200 sm:h-56 lg:aspect-square lg:h-auto"
              >
                <span class="text-lg font-medium text-gray-500">Photo</span>
              </div>

              <blockquote class="mt-4 text-base italic leading-relaxed text-gray-700 lg:mt-6 lg:text-lg">
                « {{ item.text }} »
              </blockquote>

              <figcaption class="mt-4">
                <p class="font-bold text-primary-900">{{ item.name }}</p>
                <!-- accent-700 : texte vert sur fond clair -->
                <p class="text-sm text-accent-700">{{ item.role }}</p>
              </figcaption>
            </figure>
          </Transition>
        </li>
      </ul>
    </section>

    <section
      id="parlons-ia"
      data-theme="dark"
      class="relative min-h-dvh w-full shrink-0 snap-start snap-always flex flex-col justify-center bg-[#000066] px-4 pt-20 pb-6 sm:px-6 md:pt-32 md:pb-24 lg:px-8 xl:px-12"
    >
      <div
        class="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 lg:min-h-[400px] lg:grid-cols-2 lg:gap-12"
      >
        <h2 class="font-display text-4xl font-black text-white lg:text-6xl">
          Tu en as besoin
          <!-- accent-500 : le vert vif a un bon contraste sur fond bleu marine -->
          <span class="relative inline-block overflow-hidden align-bottom text-accent-500">
            <Transition
              mode="out-in"
              enter-active-class="transition-all duration-500 ease-out motion-reduce:transition-none"
              leave-active-class="transition-all duration-300 ease-in motion-reduce:transition-none"
              enter-from-class="translate-y-full opacity-0"
              leave-to-class="-translate-y-full opacity-0"
            >
              <span :key="wordIndex" class="inline-block">{{ ROTATING_WORDS[wordIndex] }}</span>
            </Transition>
          </span>
        </h2>

        <div>
          <p
            class="mb-2 text-base font-bold uppercase tracking-widest text-white underline decoration-accent-500 decoration-[4px] underline-offset-[6px] md:mb-4 md:text-xl"
          >
            Parlons IA
          </p>
          <p class="mb-3 text-2xl font-bold leading-tight text-white md:mb-6 md:text-3xl lg:text-4xl">
            L'IA accélère, l'humain décide.
          </p>
          <!-- TODO: texte a valider par les RH -->
          <div class="space-y-2 text-sm leading-relaxed text-gray-300 md:space-y-4 md:text-lg lg:text-xl">
            <p>
              Au sein de la BU Product, l'intelligence artificielle nous fait gagner un temps
              précieux sur les tâches répétitives : synthèse de recherches utilisateurs, exploration
              d'idées, premières versions de maquettes UX/UI ou de documentation.
            </p>
            <p>
              Mais les choix de produit, les priorités et la vision stratégique, eux, restent entre
              les mains de nos équipes et des vôtres. Vous gardez le contrôle à chaque étape !
            </p>
          </div>
        </div>
      </div>
    </section>

    <section
      id="realisations"
      ref="realisationsEl"
      data-theme="light"
      class="relative h-dvh w-full shrink-0 snap-start snap-always overflow-hidden bg-white flex flex-col justify-center py-10 sm:py-20"
    >
      <div
        class="mx-auto max-w-3xl px-4 text-center"
        :class="
          isRealisationsVisible
            ? 'translate-y-0 opacity-100 transition-all duration-700 ease-out'
            : 'translate-y-8 opacity-0'
        "
      >
        <h2 class="font-display text-3xl font-extrabold text-[#000066] sm:text-5xl">
          Nos références
        </h2>
        <p class="mx-auto mt-2 max-w-2xl text-gray-600 sm:mt-4">
          Un aperçu des projets menés aux côtés de nos clients, tous secteurs confondus.
        </p>
      </div>

      <div
        class="mx-auto mt-6 grid w-full max-w-6xl grid-cols-1 gap-4 px-4 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:gap-8"
      >
        <!-- `study.to` : cas client réel documenté par sa propre page (ex.
               Boulanger) la carte entière devient un lien ; absent pour les
               autres (mockups), qui restent de simples `<div>`. -->
        <component
          :is="study.to ? 'RouterLink' : 'div'"
          v-for="(study, index) in CASE_STUDIES"
          :key="study.name"
          v-bind="study.to ? { to: study.to } : {}"
          :style="{ transitionDelay: isRealisationsVisible ? `${index * 150}ms` : '0ms' }"
          :class="[
            study.bgColor || 'bg-gray-900',
            'group relative aspect-video overflow-hidden rounded-3xl',
            isRealisationsVisible
              ? 'translate-y-0 opacity-100 transition-all duration-700 ease-out'
              : 'translate-y-8 opacity-0 transition-none',
          ]"
        >
          <!-- `v-if` : Télécom/EDF n'ont plus ni `image` ni `seed` (fond
                 blanc uni demandé) sans ce garde-fou, l'`<img>` pointerait
                 vers une URL picsum invalide (`seed` undefined). -->
          <img
            v-if="study.image || study.seed"
            :src="study.image ?? `https://picsum.photos/seed/${study.seed}/800/600`"
            :alt="study.name"
            loading="lazy"
            decoding="async"
            :class="[
              'absolute transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100',
              study.bgColor
                ? 'inset-0 h-full w-full object-contain object-right p-4'
                : 'inset-0 h-full w-full object-cover',
            ]"
          />
          <!-- Dégradé navy prévu pour assombrir une photo de fond : sur les
                 cartes à fond blanc uni, il ne ferait que ternir ce blanc sans
                 raison (pas de photo à estomper dessous). -->
          <div
            v-if="study.bgColor !== 'bg-white'"
            class="absolute inset-0 bg-gradient-to-t from-[#000066]/90 via-[#000066]/40 to-transparent"
            aria-hidden="true"
          />
          <div class="absolute bottom-0 left-0 p-6">
            <img
              v-if="study.logo"
              :src="study.logo"
              :alt="study.name"
              class="h-8 w-auto object-contain"
            />
            <p
              v-else
              class="font-display font-bold"
              :class="study.bgColor === 'bg-white' ? 'text-[#000066]' : 'text-white'"
            >
              {{ study.name }}
            </p>
            <p
              class="mt-1 line-clamp-2 text-sm"
              :class="study.bgColor === 'bg-white' ? 'text-[#000066]' : 'text-white/80'"
            >
              {{ study.description }}
            </p>
          </div>
        </component>
      </div>
    </section>

    <section
      id="offres"
      ref="jobsEl"
      data-theme="dark"
      class="relative h-dvh w-full shrink-0 snap-start snap-always overflow-hidden bg-[#000066] flex flex-col justify-center px-8 pt-24 pb-6 text-center sm:py-24 md:py-32 lg:px-12 lg:pt-24 lg:pb-8"
    >
      <div
        :class="
          isJobsVisible
            ? 'translate-y-0 opacity-100 transition-all duration-700 ease-out'
            : 'translate-y-8 opacity-0'
        "
      >
        <h2
          class="mt-2 mb-3 font-display text-2xl font-black text-white underline decoration-accent-500 decoration-[6px] underline-offset-8 sm:mb-6 sm:text-3xl md:text-6xl lg:mb-4"
        >
          REJOIGNEZ LA BU PRODUCT
        </h2>
        <p class="mx-auto mt-2 max-w-2xl text-lg text-gray-300 sm:mt-4 md:text-xl">
          Et si vous rejoigniez l'aventure ?
        </p>
      </div>

      <div
        v-if="productJobs.length > 0"
        class="-mx-8 mt-4 flex max-w-[1400px] snap-x snap-mandatory gap-4 overflow-x-auto px-8 pb-4 hide-scrollbar sm:mt-10 lg:mx-auto lg:mt-6 lg:grid lg:w-full lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        <div
          v-for="(job, index) in productJobs"
          :key="job.id"
                    class="relative flex w-[75vw] min-h-[260px] shrink-0 cursor-pointer snap-center flex-col justify-between rounded-[2rem] border border-gray-100 bg-white p-6 text-left shadow-none sm:w-[60vw] lg:w-auto lg:min-h-[340px] lg:p-8 lg:shadow-2xl"
          :style="{ transitionDelay: isJobsVisible ? `${index * 150}ms` : '0ms' }"
          :class="
            isJobsVisible
              ? 'translate-y-0 opacity-100 transition-all duration-700 ease-out'
              : 'translate-y-8 opacity-0 transition-none'
          "
          @click="openModal(job)"
        >
          <div>
            <router-link
              :to="{ name: 'offre-detail', params: { id: job.id } }"
              class="block text-xl font-bold text-[#000066] transition-colors hover:text-accent-500 sm:text-2xl"
              @click.stop
            >
              {{ job.title }}
            </router-link>
            <p class="mt-2 text-sm text-gray-700">{{ job.location }}</p>
            <div class="mt-3 flex flex-wrap gap-2">
              <span
                class="rounded-full bg-accent-500/15 px-2.5 py-0.5 text-xs font-medium text-primary-900"
              >
                {{ job.contract }}
              </span>
              <span
                class="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-primary-900/70"
              >
                {{ job.level }}
              </span>
            </div>
          </div>

          <p class="my-4 line-clamp-2 text-sm leading-relaxed text-gray-600 md:my-6">
            {{ job.description }}
          </p>

          <div class="mt-4 flex flex-wrap gap-3 pr-12 sm:mt-8 lg:mt-4">
            <span
              v-for="(stack, stackIndex) in job.stack.slice(0, 3)"
              :key="stackIndex"
              class="rounded-full bg-accent-500 px-4 py-2 text-sm font-bold text-black"
            >
              {{ stack }}
            </span>
          </div>

          <button
            type="button"
            aria-label="Voir la fiche complete de l'offre"
            class="absolute bottom-6 right-6 hidden size-10 items-center justify-center rounded-full bg-[#000066] text-white transition-colors hover:bg-primary-700 lg:flex"
            @click.stop="goToJob(job.id)"
          >
            <svg
              class="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M7 17 17 7M7 7h10v10" />
            </svg>
          </button>
        </div>
      </div>
      <!-- Etat vide : fond sombre, donc texte clair (l'ancien texte sombre y etait illisible). -->
      <div
        v-else
        class="mx-auto mt-6 flex max-w-xl flex-col items-center rounded-[2rem] border border-white/20 bg-white/5 px-6 py-8 text-center sm:mt-10 sm:px-10 sm:py-12"
      >
        <p class="font-display text-xl font-bold text-white sm:text-2xl">
          Aucune offre disponible dans la BU Product pour le moment
        </p>
        <p class="mt-3 text-base text-gray-300">
          D'autres opportunités vous attendent dans nos autres Business Units.
        </p>
        <button
          type="button"
          class="mt-6 inline-flex items-center gap-2 rounded-full bg-[#12D80A] px-8 py-3 text-base font-bold text-[#000066] transition-transform hover:scale-105 motion-reduce:hover:scale-100 sm:text-lg"
          @click="router.push({ name: 'offres' })"
        >
          Découvrir nos autres offres
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>

      <div v-if="productJobs.length > 0" class="mt-4 flex w-full justify-center sm:mt-12 lg:mt-6">
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-full bg-[#12D80A] px-8 py-3 text-base font-bold text-[#000066] shadow-[0_10px_30px_rgba(18,216,10,0.3)] transition-transform hover:scale-105 sm:px-10 sm:py-4 sm:text-lg md:text-xl"
          @click="router.push({ name: 'offres', query: { bu: 'Product' } })"
        >
          Découvrez plus d'offres
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </section>

    <TheFooter full-page-scroll />
  </div>

  <Teleport to="body">
    <div
      v-if="isModalOpen && selectedJob"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4 backdrop-blur-md"
      @click.self="closeModal"
    >
      <div
        class="relative w-full max-w-lg overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl"
      >
        <div class="flex items-start justify-between gap-4 bg-[#000066] px-6 py-5 md:px-8">
          <div class="pr-8">
            <p class="text-xs font-semibold uppercase tracking-widest text-white/50">
              {{ selectedJob.category }}
            </p>
            <h2 class="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
              {{ selectedJob.title }}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Fermer"
            class="flex size-8 shrink-0 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
            @click="closeModal"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" class="size-5" aria-hidden="true">
              <path
                d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"
              />
            </svg>
          </button>
        </div>

        <div class="px-6 py-6 md:px-8">
          <div class="flex flex-wrap gap-2">
            <span
              class="rounded-full bg-accent-500/15 px-3 py-1 text-xs font-semibold text-primary-900"
            >
              {{ selectedJob.contract }}
            </span>
            <span
              class="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-primary-900/70"
            >
              {{ selectedJob.location }}
            </span>
          </div>

          <!-- stacks, pas de limite ici, apercu complet -->
          <div class="mt-4 flex flex-wrap gap-2">
            <span
              v-for="(stack, stackIndex) in selectedJob.stack"
              :key="stackIndex"
              class="rounded-full bg-accent-500 px-3 py-1 text-xs font-bold text-white"
            >
              {{ stack }}
            </span>
          </div>

          <p class="mt-6 text-sm leading-relaxed text-primary-900/70">
            {{ selectedJob.description }}
          </p>
        </div>

        <div
          class="flex flex-col-reverse gap-3 border-t border-gray-100 px-6 py-4 sm:flex-row sm:justify-end md:px-8"
        >
          <button
            type="button"
            class="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-primary-900 transition-colors hover:bg-gray-50"
            @click="closeModal"
          >
            Fermer
          </button>
          <button
            type="button"
            class="rounded-lg bg-[#12D80A] px-5 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:bg-[#0fc009]"
            @click="goToSelectedJobDetail"
          >
            Voir l'offre complète
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
/* Largeur de la vidéo (16:9) bornée par la hauteur d'écran pour que la section
   tienne dans `100dvh` : `--vid-reserve` = padding haut sous le header fixe,
   titre, légende, padding bas (bulle « it »). Valeurs estimées, non mesurées. */
.temoignage-video {
  --vid-reserve: 15rem;
  width: min(100%, 52rem, calc((100dvh - var(--vid-reserve)) * 16 / 9));
}

@media (min-width: 768px) {
  .temoignage-video {
    --vid-reserve: 19rem;
  }
}

/* Etat initial : le texte occupe deja sa taille finale (aucun layout shift), un masque
   clip-path le cache par la droite. .typewriter ne fait que lancer l'ouverture. */
.typewriter-base {
  display: inline-block;
  clip-path: inset(0 100% 0 0);
}
.typewriter {
  animation: reveal-text 1.5s ease-out forwards;
}

@keyframes reveal-text {
  to {
    clip-path: inset(0 0 0 0);
  }
}

/* Le texte reste bleu marine : le trait est decoratif, accent-500 est donc admis ici. */
.underline-base {
  opacity: 0; /* texte cache au depart, revele apres la fin de reveal-text */
  background: linear-gradient(to right, var(--color-accent-500), var(--color-accent-500));
  background-repeat: no-repeat;
  background-size: 0% 8px;
  background-position: left bottom;
  /* clone : le trait reste complet si le texte passe sur deux lignes */
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
  color: inherit;
  padding-bottom: 8px;
}
/* fondu du texte + trace du trait, tous deux apres reveal-text : le delai (1.5s)
   doit rester egal a la duree de .typewriter */
.animated-underline {
  animation:
    fade-in-text 0.5s ease 1.5s forwards,
    draw-underline 1s ease 1.5s forwards;
}

@keyframes fade-in-text {
  to {
    opacity: 1;
  }
}

@keyframes draw-underline {
  to {
    background-size: 100% 8px;
  }
}

/* Mobile : un masque sur inline-block casserait le retour a la ligne, on coupe la revelation
   (texte toujours visible) et on enchaine le trait tout de suite. */
@media (max-width: 639px) {
  .typewriter-base {
    display: inline;
    clip-path: none;
  }
  .typewriter {
    animation: none;
  }
  .animated-underline {
    animation-delay: 0.3s;
  }
}

/* Etat final direct, sans animation */
@media (prefers-reduced-motion: reduce) {
  .typewriter-base {
    clip-path: none;
  }
  .typewriter {
    animation: none;
  }
  .underline-base {
    opacity: 1;
    background-size: 100% 8px;
  }
  .animated-underline {
    animation: none;
  }
}

/* Rotation des temoignages : fondu + glissement vertical doux (out-in, la hauteur du <li>
   reste fixe car seul le contenu bouge). */
.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
@media (prefers-reduced-motion: reduce) {
  .fade-enter-active,
  .fade-leave-active {
    transition: none;
  }
}
</style>
