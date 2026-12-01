<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useMediaQuery } from '@vueuse/core'
import imgNoemie from '@/assets/images/photos/bus/digital/noemie.jpeg'
import imgStephanie from '@/assets/images/photos/bus/digital/stephanie.jpeg'
import imgRobin from '@/assets/images/photos/bus/data-ia/robin_rins_presentation.webp'
import imgLena from '@/assets/images/photos/bus/data-ia/lena.webp'
import imgLaetitia from '@/assets/images/photos/bus/product/leatitia.webp'
import imgVictoire from '@/assets/images/photos/bus/product/victoire.webp'

type BuSlug = 'data-ia' | 'digital' | 'product'

interface Member {
  id: string
  name: string
  role: string
  /** Photo réelle ; à défaut, les initiales servent de repli décoratif. */
  photo?: string
  /** Texte alternatif SEO de la photo ; à défaut, le nom sert de repli. */
  photoAlt?: string
  /** TODO  citation réelle à fournir par le membre ; aucun témoignage
   *  fictif attribué à une personne réelle (cf. CLAUDE.md, intégrité du
   *  contenu). Découpée en segments pour un affichage sur un nombre de
   *  lignes fixe (cf. template, <span class="block"> par segment)  un seul
   *  segment pour un placeholder, rien à couper en deux. */
  quote: string[]
}

const TABS: { slug: BuSlug; label: string; description: string }[] = [
  {
    slug: 'data-ia',
    label: 'Data & IA',
    description:
      "Collecte, qualité, modélisation, restitution - puis les modèles et les agents qui s'appuient dessus. La chaîne complète, ou rien de fiable.",
  },
  {
    slug: 'digital',
    label: 'Digital',
    description:
      "Produits web, mobile et applications métier. Architecture, revue de code, tests : la vitesse d'aujourd'hui ne doit pas devenir le problème de demain.",
  },
  {
    slug: 'product',
    label: 'Product',
    description:
      "Cadrage, priorisation et cohérence fonctionnelle du portefeuille produit, du besoin client jusqu'à la mise en production.",
  },
]

const MEMBERS: Record<BuSlug, [Member, Member]> = {
  'data-ia': [
    {
      id: 'di1',
      name: 'Robin Rins',
      role: 'Directeur BU Data & IA',
      photo: imgRobin,
      photoAlt: 'Robin Rins, Directeur BU Data & IA chez Faceel-IT à Lille',
      quote: ['« Des missions variées, des technologies modernes', 'et le goût de l’exigence. »'],
    },
    {
      id: 'di2',
      name: 'Lena Lebecq',
      role: 'Responsable RH',
      photo: imgLena,
      photoAlt:
        'Lena Lebecq, Responsable RH BU Data & IA chez Faceel-IT dans la métropole lilloise',
      quote: ["« L'exigence dans la méthode, la bienveillance", 'dans la relation. »'],
    },
  ],
  digital: [
    {
      id: 'd1',
      name: 'Stéphanie Demarez',
      role: 'Directrice BU Digital',
      photo: imgStephanie,
      quote: [
        '« Écouter, comprendre, répondre juste... et recommencer !',
        "C'est comme ça qu'une belle relation client se construit. »",
      ],
    },
    {
      id: 'd2',
      name: 'Noémie Vannoye',
      role: 'Responsable RH BU Digital',
      photo: imgNoemie,
      quote: [
        "« Révéler les talents, valoriser les compétences et ouvrir de nouvelles perspectives : j'ai à cœur de contribuer à l'épanouissement professionnel de chacun, car le sourire de mes consultants est ma plus belle satisfaction. »",
      ],
    },
  ],
  product: [
    {
      id: 'pr1',
      name: 'Laetitia Lesaffre',
      role: 'Directrice BU Product',
      photo: imgLaetitia,
      photoAlt:
        'Laetitia Lesaffre, Directrice BU Product chez Faceel-IT dans la métropole lilloise',
      quote: [
        '« Etre à l’écoute est pour moi le plus important',
        'pour répondre au mieux au besoin de nos clients. »',
      ],
    },
    {
      id: 'pr2',
      name: 'Victoire Machowiak',
      role: 'Responsable RH BU Product',
      photo: imgVictoire,
      photoAlt:
        'Victoire Machowiak, Responsable RH BU Product chez Faceel-IT dans la métropole lilloise',
      quote: ['« Je cherche avant tout des qualités humaines', 'avant des qualités techniques. »'],
    },
  ],
}

const activeBUIndex = ref(0)

const activeBU = computed(() => TABS[activeBUIndex.value]!)
const activeMembers = computed(() => MEMBERS[activeBU.value.slug])
const leftMember = computed(() => activeMembers.value[0])
const rightMember = computed(() => activeMembers.value[1])

function nextBU() {
  activeBUIndex.value = (activeBUIndex.value + 1) % TABS.length
}

interface FlatProfile extends Member {
  buLabel: string
}

/** Carrousel mobile (<460px) : les 6 profils à plat, toutes BUs confondues,
 *  dans l'ordre réel de `TABS` (Data & IA, Digital, Product) - pas l'ordre
 *  donné en exemple, qui ne correspond pas à l'ordre existant du composant. */
const ALL_PROFILES: FlatProfile[] = TABS.flatMap((tab) =>
  MEMBERS[tab.slug].map((member) => ({ ...member, buLabel: tab.label })),
)

const mobileCardIndex = ref(0)
const currentMobileProfile = computed(() => ALL_PROFILES[mobileCardIndex.value]!)

function nextMobileCard() {
  mobileCardIndex.value = (mobileCardIndex.value + 1) % ALL_PROFILES.length
}

function handleNextMobileCardClick() {
  nextMobileCard()
  resetTimer()
}

function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('')
}

/** Sous 460px, l'arène à deux cartes cède la place au carrousel mobile à un
 *  seul profil (cf. gabarit plus bas) : l'auto-rotation doit y avancer
 *  `mobileCardIndex`, pas `activeBUIndex`, sous peine de tourner "dans le
 *  vide" sur un état que personne n'affiche. */
const isMobileCarousel = useMediaQuery('(max-width: 459px)')

function autoAdvance() {
  if (isMobileCarousel.value) nextMobileCard()
  else nextBU()
}

let slideInterval: ReturnType<typeof setInterval> | undefined

function startAutoSlide() {
  if (import.meta.env.SSR || slideInterval !== undefined) return
  slideInterval = setInterval(autoAdvance, 10_000)
}

function stopAutoSlide() {
  if (slideInterval === undefined) return
  clearInterval(slideInterval)
  slideInterval = undefined
}

/** Un clic manuel juste avant le déclenchement du timer ferait avancer la
 *  carte deux fois de suite - on relance un cycle complet de 10 s à chaque
 *  interaction manuelle plutôt que de laisser l'ancien délai courir. */
function resetTimer() {
  stopAutoSlide()
  startAutoSlide()
}

/** Sélection manuelle (clic sur un onglet BU) : reboote le timer pour que la
 *  rotation automatique reparte pour 10 s complètes, au lieu d'enchaîner
 *  presque aussitôt si le clic tombe juste avant la fin du cycle en cours. */
function selectBU(index: number) {
  activeBUIndex.value = index
  stopAutoSlide()
  startAutoSlide()
}

onMounted(startAutoSlide)
onBeforeUnmount(stopAutoSlide)
</script>

<template>
  <section
    id="business-units"
    data-theme="light"
    class="h-dvh shrink-0 w-full snap-start snap-always flex flex-col bg-light px-4 pt-20 md:pt-36 [@media(max-height:850px)]:pt-20 md:[@media(max-height:850px)]:pt-28 pb-8 max-[459px]:[@media(max-height:690px)]:pb-3 sm:px-6 lg:px-8 xl:px-12"
  >
    <header class="w-full max-w-5xl lg:max-w-none px-0 md:px-24 2xl:px-28">
      <h2
        class="mt-4 [@media(max-height:850px)]:mt-2 font-display text-display min-[1030px]:whitespace-nowrap text-primary-900"
      >
        Nos BUs, Expertes de vos besoins.
      </h2>
      <p
        class="mt-2 md:mt-4 w-full md:text-balance lg:whitespace-nowrap text-sm md:text-base min-[1030px]:text-lg leading-relaxed text-primary-900/60"
      >
        Une organisation adaptée au marché pour une réponse sur-mesure à nos clients de la métropole
        lilloise.
      </p>
    </header>

    <!-- Rangée statique des 3 BUs, surplombant l'arène : gauche/centre/droite
         pour coïncider avec les cartes gauche/droite et la citation centrale
         en dessous (même padding horizontal que la rangée de l'arène,
         cf. ci-dessous, pour un alignement exact). Actif : texte primary
         + trait vert DA en décor (accent-500 ne tient que 1,9:1 en texte sur
         fond clair). Inactif : primary-900/70, solide sur fond clair. -->
    <div
      class="flex w-full justify-between items-end mt-8 mb-8 2xl:mt-6 2xl:mb-6 px-4 md:px-24 2xl:px-28 max-[459px]:hidden"
    >
      <h3
        v-for="(tab, index) in TABS"
        :key="tab.slug"
        class="cursor-pointer pb-1 font-display transition-all duration-300"
        :class="[
          activeBUIndex === index
            ? 'font-bold text-3xl md:text-4xl text-[#000066] border-b-4 border-[#12d80a]'
            : 'font-normal text-xl md:text-2xl text-primary-900/70 border-b-4 border-transparent',
          index === 0 ? 'text-left' : index === TABS.length - 1 ? 'text-right' : 'text-center',
        ]"
        @click="selectBU(index)"
      >
        {{ tab.label }}
      </h3>
    </div>

    <!-- Arène « Street Fighter » : deux cartes se font face, le témoignage
         alterné occupe le centre. -->
    <div
      class="relative flex w-full flex-1 items-stretch max-[984px]:justify-center min-[985px]:justify-between gap-4 min-[985px]:gap-8 px-4 md:px-24 2xl:px-28 max-[459px]:hidden"
    >
      <div
        class="flex w-auto shrink-0 flex-col items-center justify-center min-[630px]:max-[984px]:-translate-x-16"
      >
        <!-- Nom/poste/citation : copie compacte, visible uniquement sous
             985px, où le texte se retrouvait coincé entre les deux cartes
             (cf. zone centrale ci-dessous, cachée à cette largeur). -->
        <div class="mb-4 max-w-32 min-[630px]:max-w-64 text-center min-[985px]:hidden">
          <p class="text-sm font-bold text-primary-950">{{ leftMember.name }}</p>
          <!-- fix wcag contrast : /50 ne tenait pas le ratio 4.5 sur bg-light -->
          <p class="text-[11px] font-medium text-primary-900/70">{{ leftMember.role }}</p>
          <Transition name="fade" mode="out-in">
            <p
              :key="leftMember.id"
              class="mt-1 min-h-[72px] text-xs min-[630px]:text-sm italic leading-snug text-primary-900/80 transition-all duration-300 ease-in-out"
            >
              <span v-for="(line, idx) in leftMember.quote" :key="idx" class="block">{{
                line
              }}</span>
            </p>
          </Transition>
        </div>
        <Transition
          mode="out-in"
          enter-active-class="transition-all duration-700 ease-out"
          enter-from-class="opacity-0 scale-75"
          enter-to-class="opacity-100 scale-100"
          leave-active-class="transition-all duration-500 ease-in"
          leave-from-class="opacity-100 scale-100"
          leave-to-class="opacity-0 scale-75"
        >
          <div :key="activeBUIndex" class="flex flex-col items-center">
            <div
              class="w-32 h-48 min-[985px]:w-48 min-[985px]:h-72 2xl:w-[270px] 2xl:h-[405px] bg-primary-950 rounded-2xl shadow-[-40px_20px_50px_-15px_rgba(0,0,50,0.4)] flex items-center justify-center overflow-hidden"
            >
              <img
                v-if="leftMember.photo"
                :src="leftMember.photo"
                :alt="leftMember.photoAlt ?? leftMember.name"
                class="h-full w-full object-cover object-top"
              />
              <!-- decoratif : masque aux lecteurs d'ecran, ignore le test de contraste -->
              <span
                v-else
                aria-hidden="true"
                class="font-display text-3xl min-[985px]:text-5xl 2xl:text-7xl font-extrabold text-white/10"
                >{{ initials(leftMember.name) }}</span
              >
            </div>
          </div>
        </Transition>
      </div>

      <!-- Citations centrales permanentes, en diagonale franche. Masquées
           sous 985px : le texte y est remplacé par les copies compactes
           attachées à chaque carte (cf. ci-dessus/dessous). -->
      <div class="hidden min-[985px]:flex flex-1 items-center px-4">
        <!-- Cadre de référence, hauteur calquée sur celle de la carte (pas
             h-full : la colonne parente reste plus haute  `items-center`
             ci-dessus centre ce cadre à hauteur fixe dans cet espace plutôt
             que de l'étirer dessus). Les deux blocs sont ancrés en `absolute`
             à ses coins plutôt que distribués en flex : élimine toute
             dépendance aux conteneurs flex environnants. -mt-2/-mb-2 :
             compensation optique du line-height. -->
        <div class="relative w-full h-48 min-[985px]:h-72 2xl:h-[405px]">
          <div class="-mt-2 absolute inset-x-0 top-0 w-full px-4 text-left">
            <p class="text-base 2xl:text-2xl font-bold text-primary-950 mb-1">
              {{ leftMember.name }}
            </p>
            <p class="text-sm font-medium text-primary-900/70 mb-2">{{ leftMember.role }}</p>
            <Transition name="fade" mode="out-in">
              <p
                :key="leftMember.id"
                class="min-h-[100px] 2xl:min-h-[120px] w-full max-w-full overflow-hidden text-xs 2xl:text-lg italic text-primary-900/80 leading-relaxed transition-all duration-300 ease-in-out"
              >
                <span
                  v-for="(line, idx) in leftMember.quote"
                  :key="idx"
                  class="block whitespace-normal break-words"
                  >{{ line }}</span
                >
              </p>
            </Transition>
          </div>
          <div class="-mb-2 absolute inset-x-0 bottom-0 w-full px-4 text-right">
            <p class="text-base 2xl:text-2xl font-bold text-primary-950 mb-1">
              {{ rightMember.name }}
            </p>
            <p class="text-sm font-medium text-primary-900/70 mb-2">{{ rightMember.role }}</p>
            <Transition name="fade" mode="out-in">
              <p
                :key="rightMember.id"
                class="min-h-[100px] 2xl:min-h-[120px] w-full max-w-full overflow-hidden text-xs 2xl:text-lg italic text-primary-900/80 leading-relaxed transition-all duration-300 ease-in-out"
              >
                <span
                  v-for="(line, idx) in rightMember.quote"
                  :key="idx"
                  class="block whitespace-normal break-words"
                  >{{ line }}</span
                >
              </p>
            </Transition>
          </div>
        </div>
      </div>

      <!-- Combattant droit -->
      <div
        class="flex w-auto shrink-0 flex-col items-center justify-center min-[630px]:max-[984px]:translate-x-16"
      >
        <Transition
          mode="out-in"
          enter-active-class="transition-all duration-700 ease-out"
          enter-from-class="opacity-0 scale-75"
          enter-to-class="opacity-100 scale-100"
          leave-active-class="transition-all duration-500 ease-in"
          leave-from-class="opacity-100 scale-100"
          leave-to-class="opacity-0 scale-75"
        >
          <div :key="activeBUIndex" class="flex flex-col items-center">
            <div
              class="w-32 h-48 min-[985px]:w-48 min-[985px]:h-72 2xl:w-[270px] 2xl:h-[405px] bg-primary-950 rounded-2xl shadow-[40px_20px_50px_-15px_rgba(0,0,50,0.4)] flex items-center justify-center overflow-hidden"
            >
              <img
                v-if="rightMember.photo"
                :src="rightMember.photo"
                :alt="rightMember.photoAlt ?? rightMember.name"
                class="h-full w-full object-cover object-top"
              />
              <!-- decoratif : masque aux lecteurs d'ecran, ignore le test de contraste -->
              <span
                v-else
                aria-hidden="true"
                class="font-display text-3xl min-[985px]:text-5xl 2xl:text-7xl font-extrabold text-white/10"
                >{{ initials(rightMember.name) }}</span
              >
            </div>
          </div>
        </Transition>
        <!-- Nom/poste/citation : copie compacte, sous la carte, sous 985px uniquement. -->
        <div class="mt-4 max-w-32 min-[630px]:max-w-64 text-center min-[985px]:hidden">
          <p class="text-sm font-bold text-primary-950">{{ rightMember.name }}</p>
          <p class="text-[11px] font-medium text-primary-900/70">{{ rightMember.role }}</p>
          <Transition name="fade" mode="out-in">
            <p
              :key="rightMember.id"
              class="mt-1 min-h-[72px] text-xs min-[630px]:text-sm italic leading-snug text-primary-900/80 transition-all duration-300 ease-in-out"
            >
              <span v-for="(line, idx) in rightMember.quote" :key="idx" class="block">{{
                line
              }}</span>
            </p>
          </Transition>
        </div>
      </div>
    </div>

    <!-- Carrousel mobile : sous 460px, l'arène à deux cartes ne tient plus
         un seul profil à la fois, les 6 profils de toutes les BUs confondus. -->
    <div
      class="hidden max-[459px]:flex w-full flex-1 flex-col items-center justify-center gap-6 px-4"
    >
      <div class="relative flex w-full flex-col items-center">
        <Transition
          mode="out-in"
          enter-active-class="transition-all duration-300 ease-out motion-reduce:transition-none"
          enter-from-class="opacity-0 translate-x-8"
          enter-to-class="opacity-100 translate-x-0"
          leave-active-class="transition-all duration-300 ease-in motion-reduce:transition-none"
          leave-from-class="opacity-100 translate-x-0"
          leave-to-class="opacity-0 -translate-x-8"
        >
          <div :key="mobileCardIndex" class="flex flex-col items-center">
            <!-- accent-700, pas accent-500 : 1,9:1 sur blanc, sous le seuil
                 WCAG même en grand gras (cf. sélecteur desktop ci-dessus). -->
            <div
              class="mb-4 [@media(max-height:690px)]:mb-2 flex items-center justify-center gap-2 text-center font-display text-4xl [@media(max-height:690px)]:text-3xl font-black text-accent-700"
            >
              {{ currentMobileProfile.buLabel }}
            </div>
            <div
              class="flex h-[clamp(200px,40dvh,350px)] w-52 shrink min-h-0 items-center justify-center overflow-hidden rounded-2xl bg-primary-950 [@media(max-height:690px)]:max-h-[34dvh] [@media(max-height:690px)]:w-40"
            >
              <img
                v-if="currentMobileProfile.photo"
                :src="currentMobileProfile.photo"
                :alt="currentMobileProfile.photoAlt ?? currentMobileProfile.name"
                class="h-full w-full object-cover object-top"
              />
              <!-- decoratif : masque aux lecteurs d'ecran, ignore le test de contraste -->
              <span
                v-else
                aria-hidden="true"
                class="font-display text-6xl font-extrabold text-white/10"
                >{{ initials(currentMobileProfile.name) }}</span
              >
            </div>

            <div
              class="mt-4 [@media(max-height:690px)]:mt-2 min-h-[160px] w-full max-w-[21rem] flex flex-col justify-start text-center"
            >
              <p class="text-xl font-bold text-primary-950">{{ currentMobileProfile.name }}</p>
              <p class="text-sm font-medium text-primary-900/70">{{ currentMobileProfile.role }}</p>
              <p
                class="mt-1 text-base italic leading-snug text-primary-900/80 [@media(max-height:690px)]:text-sm [@media(max-height:690px)]:leading-tight"
              >
                <span v-for="(line, idx) in currentMobileProfile.quote" :key="idx" class="block">{{
                  line
                }}</span>
              </p>
            </div>
          </div>
        </Transition>

        <button
          type="button"
          aria-label="Profil suivant"
          class="absolute right-2 top-36 [@media(max-height:690px)]:top-40 z-10 -translate-y-1/2 inline-flex size-10 items-center justify-center rounded-full text-primary-900 transition-colors duration-200 hover:bg-primary-900/10 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary-900 motion-reduce:transition-none"
          @click="handleNextMobileCardClick"
        >
          <svg class="size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9 6l6 6-6 6"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* `prefers-reduced-motion` : sans cette garde, la transition resterait
   active motion-reduce: n'existe pas en Tailwind pour les classes
   générées par <Transition>, d'où le média query CSS direct (cf. CLAUDE.md,
   neutralisation obligatoire des animations décoratives). */
@media (prefers-reduced-motion: no-preference) {
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.5s ease;
  }

  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
}
</style>
