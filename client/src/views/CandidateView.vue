<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import video5Ans from '@/assets/video/5_ans.mp4'
import EventsSection from '@/components/home/EventsSection.vue'
import { scrollRevealClass, useScrollReveal } from '@/composables/useScrollReveal'
import { useSeo } from '@/composables/useSeo'
import photoPremiereSection from '@/assets/images/photos/afterwork/after_work_prison_island.webp'
import photoDeuxiemeSection from '@/assets/images/photos/afterwork/afterwork.webp'

/**
 * Page « Je suis candidat »  V0.9.
 *
 * ROUTE DÉDIÉE  `router/routes.ts`/`staticPrerenderRoutes.ts` mis à jour
 * dans le même mouvement (même mécanisme `meta.fullPageScroll` qu'ADR 26,
 * déjà réutilisé pour `/notre-histoire` et `/je-suis-une-entreprise`, rien de
 * nouveau dans `App.vue`). CONTRAIREMENT À `EnterpriseView.vue`, `mainNav.ts`
 * ne porte AUCUNE entrée « candidat » préexistante à repointer (seule
 * « entreprise » avait été anticipée comme cible provisoire) : ajouter un
 * nouveau lien de menu visible est une décision de contenu plus engageante
 * qu'un repointage discret, hors du périmètre demandé ici (« uniquement le
 * template et le script »). La page est fonctionnelle et indexable
 * (pré-rendue) mais n'apparaît pour l'instant dans aucun menu.
 *
 * IMAGES  `picsum.photos` explicitement demandé par le brief, exclu comme
 * pour les autres pages : le CSP de production
 * (`client/security-headers.conf`) déclare `img-src 'self'` sans exception.
 * Photos déjà présentes dans `assets/images/photos/` (dépôt client) servent
 * de substitut, décoratives (`alt=""`).
 *
 * CTA FINAL  « Voir nos offres » pointe vers la route `offres` (V1).
 *
 * EVENT ACCUEIL  la section « Nos événements » réutilise `EventsSection.vue`
 * (`components/home/`), le même composant que `HomeView.vue`, plutôt qu'un
 * bloc propre à cette page (V1).
 *
 * TÉMOIGNAGES  refonte V1 : carrousel plein ecran (full bleed) a defilement
 * natif, cf. la section plus bas pour le detail des classes.
 */
useSeo({
  title: 'Je suis candidat - Rejoindre une ESN à Wasquehal',
  description:
    'Rejoignez Faceel-IT, ESN à Wasquehal, dans la métropole lilloise : savoir-être, savoir-faire, formation, ' +
    'coaching et mentorat au sein d’un collectif de passionnés des Hauts-de-France. ' +
    'Découvrez notre process de recrutement et nos offres.',
})

const savoirEtreEl = useTemplateRef<HTMLElement>('savoirEtreEl')
const savoirEtreReveal = useScrollReveal(savoirEtreEl)
const savoirFaireEl = useTemplateRef<HTMLElement>('savoirFaireEl')
const savoirFaireReveal = useScrollReveal(savoirFaireEl)
const collectifEl = useTemplateRef<HTMLElement>('collectifEl')
const collectifReveal = useScrollReveal(collectifEl)
const processEl = useTemplateRef<HTMLElement>('processEl')
const processReveal = useScrollReveal(processEl)
const cinqAnsEl = useTemplateRef<HTMLElement>('cinqAnsEl')
const cinqAnsReveal = useScrollReveal(cinqAnsEl)

// Vidéo 5 ans : aperçu muet en boucle, puis lecture normale (son, sans boucle)
// déclenchée par le bouton dédié. `preview` pilote loop / controls / bouton.
const cinqAnsVideo = useTemplateRef<HTMLVideoElement>('cinqAnsVideo')
const cinqAnsPreview = ref(true)

onMounted(() => {
  const video = cinqAnsVideo.value
  if (!video) return
  // `muted` posé en attribut dans le HTML pré-rendu (SSG) n'est PAS repris
  // comme propriété DOM à l'hydratation : sans ce réglage explicite, les
  // navigateurs bloqueraient l'autoplay.
  video.muted = true
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Pas d'aperçu animé pour qui a demandé moins de mouvement.
    video.pause()
    return
  }
  video.play().catch(() => {
    // Autoplay refusé (économiseur de données...) : le bouton reste utilisable.
  })
})

function startCinqAnsWithSound() {
  const video = cinqAnsVideo.value
  if (!video) return
  cinqAnsPreview.value = false
  video.loop = false
  video.muted = false
  video.currentTime = 0
  video.play().catch(() => {})
}
const temoignagesEl = useTemplateRef<HTMLElement>('temoignagesEl')
const temoignagesReveal = useScrollReveal(temoignagesEl)
const carouselEl = useTemplateRef<HTMLElement>('carouselEl')
const ctaEl = useTemplateRef<HTMLElement>('ctaEl')
const ctaReveal = useScrollReveal(ctaEl)

// scroll molette horizontal : vertical hors des bords, horizontal sinon
function handleWheel(e: WheelEvent) {
  const el = carouselEl.value
  if (!el) return
  const atStart = el.scrollLeft <= 0
  const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1
  if ((atStart && e.deltaY < 0) || (atEnd && e.deltaY > 0)) return
  e.preventDefault()
  el.scrollLeft += e.deltaY
}

// Flèches : rotation circulaire. On ne fait pas défiler, on réordonne la liste
// à partir de l'index courant (modulo) : les 3 cartes visibles sur laptop sont
// toujours les 3 premières, sans doublon, et le swipe/molette natif reste
// utilisable sur les cartes restantes.
const testimonialStart = ref(0)

const rotatedTestimonials = computed(() => {
  const total = TESTIMONIALS.length
  return TESTIMONIALS.map((_, i) => TESTIMONIALS[(testimonialStart.value + i) % total]!)
})

function rotateTestimonials(step: 1 | -1) {
  const total = TESTIMONIALS.length
  testimonialStart.value = (testimonialStart.value + step + total) % total
  // Après réordonnancement, on revient en tête : sinon le défilement
  // résiduel (swipe) masquerait la carte censée être en première position.
  if (carouselEl.value) carouselEl.value.scrollLeft = 0
}

function scrollPrev() {
  rotateTestimonials(-1)
}

function scrollNext() {
  rotateTestimonials(1)
}

interface Advantage {
  number: string
  title: string
  description: string
}

const ADVANTAGES: Advantage[] = [
  {
    number: '01',
    title: 'Formation',
    description: 'Rester en veille technologique permanente grâce à nos nombreuses formations.',
  },
  {
    number: '02',
    title: 'Coaching',
    description:
      'Notre programme de coaching est spécialement conçu pour vous faire atteindre vos objectifs de carrière.',
  },
  {
    number: '03',
    title: 'Mentorat',
    description: 'Notre communauté vous accompagnera dans votre montée en compétences.',
  },
]

interface ProcessStep {
  number: string
  title: string
}

const PROCESS_STEPS: ProcessStep[] = [
  { number: '01', title: 'Entretien téléphonique avec notre RH' },
  {
    number: '02',
    title: 'Rencontre avec nos managers dans nos bureaux (autour d’un café et d’un thé)',
  },
  { number: '03', title: 'Proposition d’embauche' },
  { number: '04', title: 'Intégration' },
]

interface Testimonial {
  quote: string
  author: string
  role: string
}

/** Témoignages fournis tels quels par le brief  aucun n'est inventé
 *  (cf. CLAUDE.md, intégrité du contenu). */
const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Arrivé depuis maintenant plus de 2 ans, la vraie force de Faceel-It est sa proximité avec ses collaborateurs. Travailler directement à l’agence favorise l’échange et la cohésion d’équipe. Les nombreux afterworks et activités sportives renforcent la convivialité et le bien-être au travail.',
    author: 'Clément',
    role: 'Dev. fullstack',
  },
  {
    quote:
      'Super ambiance, processus de recrutement efficace, de bon lien avec les managers, j’apprécie grandement cette ESN !!',
    author: 'Mohamed',
    role: 'Dev. fullstack',
  },
  {
    quote:
      'Super ambiance, une équipe au top ! L’intégration s’est très bien passée, tout le monde est souriant. Très heureux d’avoir rejoint Faceel-it !',
    author: 'Quentin',
    role: 'Dev Fullstack',
  },
  {
    quote:
      'Mon arrivée chez Faceel-it s’est bien déroulée. L’équipe m’a soutenu tout au long de mon projet et m’a aidé à bien m’intégrer. Grâce à eux, j’ai pu progresser dans un cadre de travail agréable et dynamique. De plus, j’ai un excellent relationnel avec mon manager, ce qui rend mon quotidien encore plus agréable.',
    author: 'Allan',
    role: 'Dev. fullstack',
  },
]
</script>

<template>
  <!-- Pas de `<main>` ici : la coquille (`App.vue`) le fournit déjà. -->

  <!-- CONTENEUR SNAP OPT-IN : isole le scroll magnétique de cette vue sans
       dépendre de la hauteur flexée de <main> (cf. HomeView.vue)  le
       `meta.fullPageScroll` évoqué plus haut n'existe nulle part ailleurs
       dans le dépôt (routes.ts / App.vue), ce conteneur local est donc le
       seul mécanisme réel de snap sur cette page. -->
  <div class="h-dvh w-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory">
    <!-- 1. SAVOIR-ÊTRE  sombre, image « mask » à gauche / texte à droite.

         « Mask » plutôt que « parallax » (le brief laisse le choix) : un
         parallaxe lié au scroll exige un écouteur JS mesuré en continu, plus
         coûteux et plus risqué à valider sans navigateur réel sous la main
         (Playwright est interdit sur ce projet, cf. CLAUDE.md) qu'un simple
         dévoilement en `clip-path`, rejoué une seule fois via le même
         `useScrollReveal` que tout le reste de la page. -->
    <section
      id="savoir-etre"
      data-theme="dark"
      class="relative min-h-dvh shrink-0 w-full snap-start snap-always flex flex-col justify-center overflow-hidden px-4 py-10 max-sm:[@media(max-height:700px)]:py-5 text-white sm:px-6 sm:py-16 md:max-lg:portrait:pt-24 md:max-lg:portrait:pb-16 lg:px-8 xl:px-12 lg:max-xl:[@media(max-height:800px)]:pt-24 lg:max-xl:[@media(max-height:800px)]:pb-16 xl:[@media(max-height:800px)]:pt-24 xl:[@media(max-height:800px)]:pb-20 bg-[#000066]"
    >
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(30,60,180,0.35)_0%,_transparent_70%)] pointer-events-none"
        aria-hidden="true"
      ></div>

      <!-- `<h1>` de la page : premier titre significatif rencontré, résume le
         sujet pour l'a11y/le SEO (même parti que `HistoireView.vue`). -->
      <div
        ref="savoirEtreEl"
        class="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-6 lg:grid-cols-2 lg:gap-16 lg:max-xl:[@media(max-height:800px)]:gap-10 xl:[@media(max-height:800px)]:gap-12 max-sm:[@media(max-height:700px)]:gap-3 md:max-lg:portrait:gap-5"
      >
        <!-- fix overflow mobile : image bridee en hauteur sur mobile -->
        <div
          aria-hidden="true"
          class="overflow-hidden rounded-3xl shadow-lift transition-all duration-700 ease-out motion-reduce:transition-none"
          :class="scrollRevealClass(savoirEtreReveal, 'left')"
        >
          <img
            :src="photoPremiereSection"
            alt=""
            loading="eager"
            fetchpriority="high"
            decoding="async"
            class="aspect-[16/10] max-h-[200px] max-sm:[@media(max-height:700px)]:max-h-[140px] object-[50%_40%] w-full object-cover transition-[clip-path] duration-1000 ease-out motion-reduce:transition-none sm:aspect-[4/5] sm:max-h-none lg:max-xl:[@media(max-height:800px)]:max-h-[56vh] xl:[@media(max-height:800px)]:max-h-[58vh] md:max-lg:portrait:aspect-[16/10] md:max-lg:portrait:max-h-[40vh] md:max-lg:portrait:object-[50%_40%]"
            :style="{
              clipPath: savoirEtreReveal !== 'hidden' ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
            }"
          />
        </div>

        <div
          class="transition-all duration-700 ease-out motion-reduce:transition-none [animation-delay:120ms]"
          :class="scrollRevealClass(savoirEtreReveal, 'right')"
        >
          <h1 class="font-display text-display text-balance lg:max-xl:[@media(max-height:800px)]:text-[2.75rem] lg:max-xl:[@media(max-height:800px)]:leading-[1.08] xl:[@media(max-height:800px)]:text-[2.5rem] xl:[@media(max-height:800px)]:leading-[1.08] max-sm:[@media(max-height:700px)]:text-[1.6rem] max-sm:[@media(max-height:700px)]:leading-[1.1]">
            D’abord un
            <!-- Effet outline demandé par le brief : bordure blanche, repli
         (`supports-[...]`)  sans support, le mot reste en plein blanc,
         jamais invisible. -->
            <span
              class="text-white supports-[-webkit-text-stroke:1px]:text-transparent supports-[-webkit-text-stroke:1px]:[-webkit-text-stroke:2px_white]"
            >
              savoir être
            </span>
            chez notre ESN à Wasquehal
          </h1>
          <p class="mt-3 text-lg leading-relaxed max-sm:[@media(max-height:700px)]:mt-2 max-sm:[@media(max-height:700px)]:text-sm max-sm:[@media(max-height:700px)]:leading-snug text-white/75 sm:mt-6 sm:text-xl lg:max-xl:[@media(max-height:800px)]:mt-4 lg:max-xl:[@media(max-height:800px)]:text-lg lg:max-xl:[@media(max-height:800px)]:leading-relaxed xl:[@media(max-height:800px)]:mt-4 xl:[@media(max-height:800px)]:text-lg xl:[@media(max-height:800px)]:leading-snug md:max-lg:portrait:mt-0 md:max-lg:portrait:text-lg">
            Chez Faceel-it nous cherchons avant tout des collaborateurs passionnés par leur métier
            et capables de s’ouvrir à de nouveaux projets.
          </p>
          <p class="mt-2 text-lg leading-relaxed max-sm:[@media(max-height:700px)]:mt-1.5 max-sm:[@media(max-height:700px)]:text-sm max-sm:[@media(max-height:700px)]:leading-snug text-white/75 sm:mt-4 sm:text-xl lg:max-xl:[@media(max-height:800px)]:mt-3 lg:max-xl:[@media(max-height:800px)]:text-lg lg:max-xl:[@media(max-height:800px)]:leading-relaxed xl:[@media(max-height:800px)]:mt-3 xl:[@media(max-height:800px)]:text-lg xl:[@media(max-height:800px)]:leading-snug md:max-lg:portrait:mt-2 md:max-lg:portrait:text-lg">
            Sortir de sa zone de confort et se challenger sont deux qualités essentielles si vous
            voulez nous rejoindre.
          </p>
          <p class="mt-2 text-lg leading-relaxed max-sm:[@media(max-height:700px)]:mt-1.5 max-sm:[@media(max-height:700px)]:text-sm max-sm:[@media(max-height:700px)]:leading-snug text-white/75 sm:mt-4 sm:text-xl lg:max-xl:[@media(max-height:800px)]:mt-3 lg:max-xl:[@media(max-height:800px)]:text-lg lg:max-xl:[@media(max-height:800px)]:leading-relaxed xl:[@media(max-height:800px)]:mt-3 xl:[@media(max-height:800px)]:text-lg xl:[@media(max-height:800px)]:leading-snug md:max-lg:portrait:mt-2 md:max-lg:portrait:text-lg">
            C’est pour cette raison que nous serons toujours à votre écoute et privilégierons vos
            souhaits d’évolution.
          </p>
        </div>
      </div>
    </section>

    <!-- 2. SAVOIR-FAIRE  clair, texte à gauche / image à droite (hover scale). -->
    <section
      id="savoir-faire"
      data-theme="light"
      class="min-h-dvh shrink-0 w-full snap-start snap-always flex flex-col justify-center px-4 py-10 max-sm:[@media(max-height:700px)]:pt-20 max-sm:[@media(max-height:700px)]:pb-8 sm:px-6 sm:py-16 md:max-lg:portrait:pt-24 md:max-lg:portrait:pb-16 lg:px-8 xl:px-12 xl:[@media(max-height:800px)]:pt-24 xl:[@media(max-height:800px)]:pb-20 bg-light"
    >
      <div
        ref="savoirFaireEl"
        class="mx-auto grid w-full max-w-6xl items-center gap-6 lg:grid-cols-2 lg:gap-16 xl:[@media(max-height:800px)]:gap-12 max-sm:[@media(max-height:700px)]:gap-3 md:max-lg:portrait:gap-5"
      >
        <div
          class="order-2 lg:order-1 transition-all duration-700 ease-out motion-reduce:transition-none"
          :class="scrollRevealClass(savoirFaireReveal, 'left')"
        >
          <h2 class="font-display text-display text-balance xl:[@media(max-height:800px)]:text-[2.5rem] xl:[@media(max-height:800px)]:leading-[1.08] max-sm:[@media(max-height:700px)]:text-[1.7rem] max-sm:[@media(max-height:700px)]:leading-[1.1]">
            Ensuite un
            <span
              class="text-primary-900 supports-[-webkit-text-stroke:1px]:text-transparent supports-[-webkit-text-stroke:1px]:[-webkit-text-stroke:2px_var(--color-primary-900)]"
            >
              savoir faire
            </span>
          </h2>
          <p class="mt-3 max-sm:[@media(max-height:700px)]:mt-2 max-sm:[@media(max-height:700px)]:text-base max-sm:[@media(max-height:700px)]:leading-snug text-lg leading-relaxed text-primary-900/80 sm:mt-6 sm:text-xl xl:[@media(max-height:800px)]:mt-4 xl:[@media(max-height:800px)]:text-lg xl:[@media(max-height:800px)]:leading-snug md:max-lg:portrait:mt-0 md:max-lg:portrait:text-lg">
            Nous vous accompagnons tout au long de votre carrière au sein de Faceel-it sur le
            développement de vos compétences.
          </p>
          <p class="mt-2 max-sm:[@media(max-height:700px)]:mt-2 max-sm:[@media(max-height:700px)]:text-base max-sm:[@media(max-height:700px)]:leading-snug text-lg leading-relaxed text-primary-900/80 sm:mt-4 sm:text-xl xl:[@media(max-height:800px)]:mt-3 xl:[@media(max-height:800px)]:text-lg xl:[@media(max-height:800px)]:leading-snug md:max-lg:portrait:mt-2 md:max-lg:portrait:text-lg">
            Diversité des missions, programmes de formation, meetups sont autant de leviers qui nous
            permettrons de vous faire progresser pour atteindre vos ambitions.
          </p>
        </div>

        <!-- fix overflow mobile : image bridee en hauteur sur mobile -->
        <div
          class="group order-1 lg:order-2 overflow-hidden rounded-3xl shadow-lift transition-all duration-700 ease-out motion-reduce:transition-none [animation-delay:120ms]"
          :class="scrollRevealClass(savoirFaireReveal, 'right')"
        >
          <img
            :src="photoDeuxiemeSection"
            alt=""
            loading="lazy"
            decoding="async"
            class="aspect-[16/10] max-h-[200px] w-full object-cover object-[35%_35%] transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transition-none sm:aspect-[4/5] sm:max-h-none xl:[@media(max-height:800px)]:max-h-[60vh] max-sm:[@media(max-height:700px)]:max-h-[150px] md:max-lg:portrait:aspect-[16/10] md:max-lg:portrait:max-h-[40vh]"
          />
        </div>
      </div>
    </section>

    <!-- 3. LE COLLECTIF  sombre, texte décoratif géant + 3 avantages. -->
    <section
      id="collectif"
      data-theme="dark"
      class="relative h-dvh shrink-0 w-full snap-start snap-always flex flex-col justify-center overflow-hidden px-4 py-16 max-sm:[@media(max-height:700px)]:pt-24 max-sm:[@media(max-height:700px)]:pb-8 text-white sm:px-6 lg:px-8 xl:px-12 bg-[#000066]"
    >
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(30,60,180,0.35)_0%,_transparent_70%)] pointer-events-none"
        aria-hidden="true"
      ></div>

      <div ref="collectifEl" class="relative z-10 mx-auto w-full max-w-6xl">
        <h2
          class="text-center font-display text-display text-balance max-sm:[@media(max-height:700px)]:text-[1.6rem] max-sm:[@media(max-height:700px)]:leading-[1.1] transition-all duration-700 ease-out motion-reduce:transition-none"
          :class="scrollRevealClass(collectifReveal)"
        >
          Rejoindre un collectif créé par et pour des passionnés
        </h2>

        <div class="mt-12 max-sm:[@media(max-height:700px)]:mt-5 grid gap-10 max-sm:[@media(max-height:700px)]:gap-4 lg:grid-cols-2 lg:items-center lg:gap-16">
          <!-- Texte décoratif géant, purement atmosphérique : le vrai titre de
             section est le `<h2>` ci-dessus, celui-ci n'apporte aucune
             information supplémentaire  `aria-hidden` évite le bruit pour
             un lecteur d'écran. -->
          <p
            aria-hidden="true"
            class="hidden select-none font-display text-[clamp(3rem,10vw,9rem)] leading-[0.85] text-transparent [-webkit-text-stroke:2px_white] opacity-40 lg:block"
          >
            Juste
            <br />
            pour
            <br />
            vous
          </p>

          <ul class="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:grid-cols-1 max-sm:[@media(max-height:700px)]:gap-3">
            <li
              v-for="(advantage, index) in ADVANTAGES"
              :key="advantage.number"
              class="transition-all duration-700 ease-out motion-reduce:transition-none"
              :style="{ transitionDelay: `${index * 140}ms` }"
              :class="scrollRevealClass(collectifReveal, 'right')"
            >
              <p class="font-display text-3xl max-sm:[@media(max-height:700px)]:text-2xl font-extrabold text-accent-500">
                {{ advantage.number }}
              </p>
              <p class="mt-0.5 font-display text-lg max-sm:[@media(max-height:700px)]:text-base font-bold text-white">{{ advantage.title }}</p>
              <p class="mt-1 text-sm leading-relaxed max-sm:[@media(max-height:700px)]:text-[0.8125rem] max-sm:[@media(max-height:700px)]:leading-snug text-white/70">{{ advantage.description }}</p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 4. PROCESSUS DE RECRUTEMENT  clair, timeline verticale. -->
    <section
      id="process"
      data-theme="light"
      class="min-h-dvh shrink-0 w-full snap-start snap-always flex flex-col justify-center px-4 py-16 max-sm:[@media(max-height:700px)]:pt-24 max-sm:[@media(max-height:700px)]:pb-8 sm:px-6 lg:px-8 xl:px-12 bg-light"
    >
      <div ref="processEl" class="mx-auto w-full max-w-4xl">
        <h2
          class="font-display text-display text-balance max-sm:[@media(max-height:700px)]:text-[1.7rem] max-sm:[@media(max-height:700px)]:leading-[1.1] text-primary-900 transition-all duration-700 ease-out motion-reduce:transition-none"
          :class="scrollRevealClass(processReveal)"
        >
          Notre process d’entrée
        </h2>

        <!-- Reprise verbatim de la section #independance de HistoireView.vue :
           même fait, pas une reformulation  cf. CLAUDE.md, intégrité du
           contenu. -->
        <p class="mt-3 font-display text-xl max-sm:[@media(max-height:700px)]:text-base font-bold text-primary-900 sm:text-2xl">
          <span class="text-accent-700">100&nbsp;%</span> indépendante ·
          <span class="text-accent-700">100&nbsp;%</span> de croissance organique
        </p>

        <!-- `<ol>`, pas `<ul>` : c'est un ORDRE, une entrée n'a de sens qu'après
           la précédente  un lecteur d'écran doit l'entendre comme tel. -->
        <ol class="mt-12 max-sm:[@media(max-height:700px)]:mt-6 space-y-8 max-sm:[@media(max-height:700px)]:space-y-4">
          <li
            v-for="(step, index) in PROCESS_STEPS"
            :key="step.number"
            class="flex items-start gap-6 max-sm:[@media(max-height:700px)]:gap-4 border-l-2 border-primary-900/10 pl-6 max-sm:[@media(max-height:700px)]:pl-4 transition-all duration-700 ease-out motion-reduce:transition-none sm:gap-8 sm:pl-8"
            :style="{ transitionDelay: `${index * 120}ms` }"
            :class="scrollRevealClass(processReveal, 'left')"
          >
            <span
              class="shrink-0 font-display text-5xl max-sm:[@media(max-height:700px)]:text-4xl font-extrabold tracking-tight text-accent-500 sm:text-6xl"
            >
              {{ step.number }}
            </span>
            <p class="mt-2 max-sm:[@media(max-height:700px)]:mt-1 text-lg max-sm:[@media(max-height:700px)]:text-base max-sm:[@media(max-height:700px)]:leading-snug leading-relaxed text-primary-900 sm:mt-3 sm:text-xl">
              {{ step.title }}
            </p>
          </li>
        </ol>
      </div>
    </section>

    <!-- event accueil : composant partage avec HomeView.vue -->
    <!-- 4 bis. 5 ANS DE FACEEL IT  sombre, entre le process (clair) et les
         événements (clair) pour respecter l'alternance des thèmes. -->
    <section
      id="cinq-ans"
      data-theme="dark"
      class="relative h-dvh shrink-0 w-full snap-start snap-always flex flex-col justify-center overflow-hidden px-4 pt-24 pb-10 text-white sm:px-6 lg:px-8 xl:px-12 bg-[#000066]"
    >
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(30,60,180,0.35)_0%,_transparent_70%)] pointer-events-none"
        aria-hidden="true"
      ></div>

      <div
        ref="cinqAnsEl"
        class="relative z-10 mx-auto w-full max-w-3xl text-center transition-all duration-700 ease-out motion-reduce:transition-none"
        :class="scrollRevealClass(cinqAnsReveal)"
      >
        <h2 class="font-display text-display text-balance max-sm:text-[1.7rem]">
          5 ans de Faceel IT
        </h2>
        <p class="mt-3 text-base leading-relaxed text-white/75 sm:text-lg">
          Revivez en vidéo cinq années d'aventure collective.
        </p>
        <!-- TODO: sous-titres (<track kind="captions">) à fournir avec la vidéo. -->
        <!-- `max-h` + `object-contain` : la vidéo ne dépasse jamais la hauteur
             d'écran (laptop 768px) et n'est jamais rognée. -->
        <div class="relative mx-auto mt-6 w-full">
          <video
            ref="cinqAnsVideo"
            autoplay
            muted
            loop
            playsinline
            preload="metadata"
            :controls="!cinqAnsPreview"
            :src="video5Ans"
            aria-label="Vidéo des 5 ans de Faceel IT"
            class="mx-auto aspect-video max-h-[50dvh] w-full rounded-2xl border border-white/15 bg-black object-contain shadow-2xl shadow-black/30"
          />
          <button
            v-if="cinqAnsPreview"
            type="button"
            class="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-primary-900 shadow-lg transition hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            @click="startCinqAnsWithSound"
          >
            Lancer avec le son
          </button>
        </div>
      </div>
    </section>

    <EventsSection />

    <!-- 5. PAROLES DE COLLABORATEURS  clair, carrousel de témoignages. -->
    <!-- carrousel temoignages : defilement natif plutot qu'une grille figee -->
    <section
      id="temoignages"
      data-theme="dark"
      class="relative min-h-dvh shrink-0 w-full snap-start snap-always flex flex-col justify-center overflow-hidden px-4 py-10 sm:px-6 sm:py-16 lg:px-8 xl:px-12 bg-primary-950"
    >
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(30,60,180,0.35)_0%,_transparent_70%)] pointer-events-none"
        aria-hidden="true"
      ></div>

      <div
        ref="temoignagesEl"
        class="relative z-10 mx-auto w-full max-w-6xl transition-all duration-700 ease-out motion-reduce:transition-none"
        :class="scrollRevealClass(temoignagesReveal)"
      >
        <h2 class="text-center font-display text-display text-balance text-white">
          Paroles de collaborateurs
        </h2>
      </div>

      <!-- conteneur 3 cartes : boite max-w-6xl, plus de bleed ni de calc complexe -->
      <div class="relative z-10 mx-auto mt-8 w-full max-w-6xl sm:mt-12">
        <!-- supprime scroll interne : overflow-x reste pour le swipe du carrousel, aucun overflow-y ici -->
        <div
          ref="carouselEl"
          class="flex snap-x snap-mandatory gap-8 overflow-x-auto pb-8 hide-scrollbar transition-all duration-700 ease-out motion-reduce:transition-none"
          :class="scrollRevealClass(temoignagesReveal)"
          @wheel="handleWheel"
        >
          <blockquote
            v-for="testimonial in rotatedTestimonials"
            :key="testimonial.author"
            class="w-[85vw] shrink-0 snap-center rounded-xl border-l-4 border-accent-500 bg-primary-900 p-5 sm:p-6 md:w-[340px] lg:w-[calc(33.333%-1.5rem)]"
          >
            <p class="text-sm leading-relaxed text-white/80 sm:text-base">
              « {{ testimonial.quote }} »
            </p>
            <footer class="mt-3 text-sm sm:mt-4">
              <span class="font-bold text-accent-500">{{ testimonial.author }}</span>
              <span class="text-white/60"> - {{ testimonial.role }}</span>
            </footer>
          </blockquote>
        </div>

        <!-- fleches nav -->
        <div class="mt-6 flex justify-center gap-4">
          <button
            type="button"
            aria-label="Témoignage précédent"
            class="inline-flex size-11 items-center justify-center rounded-full text-white/70 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
            @click="scrollPrev"
          >
            <svg class="size-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="m12 15-5-5 5-5"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Témoignage suivant"
            class="inline-flex size-11 items-center justify-center rounded-full text-white/70 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
            @click="scrollNext"
          >
            <svg class="size-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="m8 5 5 5-5 5"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>

    <!-- 6. CALL TO ACTION  clair, encart final impactant. -->
    <section
      id="cta"
      data-theme="light"
      class="min-h-dvh shrink-0 w-full snap-start snap-always flex flex-col items-center justify-center px-4 pt-24 pb-16 text-center sm:px-6 lg:px-8 xl:px-12 bg-white"
    >
      <div
        ref="ctaEl"
        class="mx-auto max-w-2xl transition-all duration-700 ease-out motion-reduce:transition-none"
        :class="scrollRevealClass(ctaReveal)"
      >
        <h2 class="font-display text-display text-balance text-primary-900">
          Prêt à écrire la suite
          <span class="text-accent-700">avec nous</span>
          ?
        </h2>
        <div class="mt-10">
          <!-- route offres -->
          <BaseButton variant="accent" size="lg" surface="light" :to="{ name: 'offres' }">
            Voir nos offres
          </BaseButton>
        </div>
      </div>
    </section>

    <!-- structure footer home : repris ici (App.vue masque son footer
       global pour cette route pour eviter le doublon) -->
    <TheFooter full-page-scroll />
  </div>
  <!-- /conteneur snap -->
</template>
