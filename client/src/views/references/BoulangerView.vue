<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import { useSeo } from '@/composables/useSeo'
import { scrollRevealClass, useScrollReveal } from '@/composables/useScrollReveal'

useSeo({
  title: 'Boulanger - Référence client ESN à Wasquehal',
  description:
    "Refonte complète de l'application Boulanger par Faceel-IT, ESN à Wasquehal, dans la métropole lilloise, pour moderniser l'interface et accompagner le lancement des projets stratégiques.",
})

/** Un reveal par bloc de texte principal (même convention que HomeView) -
 *  chaque conteneur entre en fondu + translate-y au moment où il entre dans
 *  le viewport, pas tous en même temps au montage. */
const heroTextEl = useTemplateRef<HTMLElement>('heroTextEl')
const heroTextReveal = useScrollReveal(heroTextEl)

const s2TextEl = useTemplateRef<HTMLElement>('s2TextEl')
const s2TextReveal = useScrollReveal(s2TextEl)

// texte et image : second bloc issu du split mobile de la section 2
const s2bTextEl = useTemplateRef<HTMLElement>('s2bTextEl')
const s2bTextReveal = useScrollReveal(s2bTextEl)

const s3TextEl = useTemplateRef<HTMLElement>('s3TextEl')
const s3TextReveal = useScrollReveal(s3TextEl)

// scinde section orange : second bloc mobile de la section valeur ajoutee
const s3bTextEl = useTemplateRef<HTMLElement>('s3bTextEl')
const s3bTextReveal = useScrollReveal(s3bTextEl)

const s4TextEl = useTemplateRef<HTMLElement>('s4TextEl')
const s4TextReveal = useScrollReveal(s4TextEl)

// scinde section resultats : second bloc mobile avec image equipe
const s4bTextEl = useTemplateRef<HTMLElement>('s4bTextEl')
const s4bTextReveal = useScrollReveal(s4bTextEl)

const s5HeaderEl = useTemplateRef<HTMLElement>('s5HeaderEl')
const s5HeaderReveal = useScrollReveal(s5HeaderEl)

const s6HeaderEl = useTemplateRef<HTMLElement>('s6HeaderEl')
const s6HeaderReveal = useScrollReveal(s6HeaderEl)

const testimonialEl = useTemplateRef<HTMLElement>('testimonialEl')
const testimonialReveal = useScrollReveal(testimonialEl)

// affichage 1 techno : carrousel mobile, grille statique conservee sur bureau
interface TechItem {
  icon: string
  title: string
  description: string
}

const TECHS_1: TechItem[] = [
  {
    icon: '/images/partners/boulanger/techs/kotlin.png',
    title: 'Kotlin Multiplatform',
    description:
      "Permet de mutualiser la logique métier entre iOS et Android tout en conservant des performances et des interfaces natives.",
  },
  {
    icon: '/images/partners/boulanger/techs/swift.png',
    title: 'Swift UI',
    description:
      "L'outil d'Apple pour concevoir des interfaces iOS modernes, déclaratives et parfaitement intégrées à l'écosystème.",
  },
  {
    icon: '/images/partners/boulanger/techs/jetpack.png',
    title: 'Jetpack compose',
    description:
      'Le framework moderne de Google pour créer des interfaces Android fluides et réactives avec moins de code.',
  },
]

const TECHS_2: TechItem[] = [
  {
    icon: '/images/partners/boulanger/techs/spring.png',
    title: 'Java SpringBoot',
    description:
      'La solution de référence pour bâtir des architectures backend puissantes, sécurisées et évolutives.',
  },
  {
    icon: '/images/partners/boulanger/techs/jira.png',
    title: 'Jira',
    description:
      "L'outil incontournable pour le pilotage de projet agile, garantissant un suivi transparent et une collaboration efficace de l'équipe.",
  },
  {
    icon: '/images/partners/boulanger/techs/graphql.png',
    title: 'GraphQL',
    description:
      "Langage de requête qui permet aux applications de demander les données dont elles ont besoin, améliorant ainsi l'efficacité et la rapidité des échanges.",
  },
]

const activeTechIndex1 = ref(0)
const activeTech1 = computed(() => TECHS_1[activeTechIndex1.value]!)
function prevTech1() {
  activeTechIndex1.value = (activeTechIndex1.value - 1 + TECHS_1.length) % TECHS_1.length
}
function nextTech1() {
  activeTechIndex1.value = (activeTechIndex1.value + 1) % TECHS_1.length
}

const activeTechIndex2 = ref(0)
const activeTech2 = computed(() => TECHS_2[activeTechIndex2.value]!)
function prevTech2() {
  activeTechIndex2.value = (activeTechIndex2.value - 1 + TECHS_2.length) % TECHS_2.length
}
function nextTech2() {
  activeTechIndex2.value = (activeTechIndex2.value + 1) % TECHS_2.length
}
</script>

<template>
  <!-- fix overflow scroll : h-dvh au lieu de h-screen (100vh deborde sur mobile) -->
  <div
    class="h-dvh w-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth bg-white"
  >
    <section
      data-theme="light"
      class="relative min-h-dvh w-full snap-start snap-always flex items-center bg-[#ff6200] overflow-hidden py-12 max-sm:[@media(max-height:700px)]:pb-10 md:py-24"
    >
      <div
        class="relative z-10 w-full pl-6 md:pl-12 lg:pl-20 pr-4 sm:pr-6 lg:pr-8 flex flex-col lg:flex-row items-center justify-between gap-12 lg:max-xl:[@media(max-height:800px)]:gap-8 xl:[@media(max-height:800px)]:gap-16 max-sm:[@media(max-height:700px)]:gap-4"
      >
        <div
          ref="heroTextEl"
          class="w-full lg:w-3/5 flex flex-col items-start text-left pt-24 max-sm:[@media(max-height:700px)]:pt-20 lg:pt-0 shrink-0"
        >
          <h1
            class="font-display text-6xl lg:text-7xl font-medium text-white mb-6"
            :class="scrollRevealClass(heroTextReveal)"
          >
            Boulanger<span class="sr-only"> - référence client de notre ESN à Wasquehal</span>
          </h1>
          <p
            class="text-xl lg:text-[22px] text-white font-light leading-relaxed lg:whitespace-nowrap lg:max-xl:[@media(max-height:800px)]:whitespace-normal lg:max-xl:[@media(max-height:800px)]:max-w-lg lg:max-xl:[@media(max-height:800px)]:text-lg xl:[@media(max-height:800px)]:whitespace-normal xl:[@media(max-height:800px)]:max-w-xl xl:[@media(max-height:800px)]:text-xl"
            :class="scrollRevealClass(heroTextReveal, 'up', { delayClass: 'delay-150' })"
          >
            Refonte complète de l'application pour moderniser l'interface et accompagner le<br
              class="hidden lg:block lg:max-xl:[@media(max-height:800px)]:hidden xl:[@media(max-height:800px)]:hidden"
            /> lancement des projets stratégiques.
          </p>
        </div>

        <div class="w-full lg:w-2/5 flex justify-center lg:justify-end mt-12 max-sm:[@media(max-height:700px)]:mt-2 lg:mt-0">
          <img
            src="/images/partners/boulanger-white.svg"
            alt="Logo Boulanger"
            class="w-full max-w-[300px] max-sm:[@media(max-height:700px)]:max-w-[190px] lg:max-w-[450px] xl:max-w-[500px] object-contain drop-shadow-xl"
          />
        </div>
      </div>
    </section>

    <section
      data-theme="light"
      class="relative min-h-dvh w-full snap-start snap-always flex items-center bg-white overflow-visible py-12 md:py-24 lg:max-xl:[@media(max-height:800px)]:py-12"
    >
      <div
        class="relative z-10 w-full px-6 md:px-16 lg:px-24 lg:max-xl:[@media(max-height:800px)]:px-12 xl:px-32 flex flex-col lg:flex-row items-center justify-between gap-12 lg:max-xl:[@media(max-height:800px)]:gap-10 xl:gap-20"
      >
        <div class="w-full lg:w-1/2 flex flex-col items-start text-left pt-24 lg:pt-0 lg:max-xl:[@media(max-height:800px)]:pr-6 shrink-0">
          <div ref="s2TextEl" class="max-w-[560px]">
            <a
              href="https://www.boulanger.com"
              target="_blank"
              rel="noopener noreferrer"
              class="mb-8 inline-block transition hover:scale-105"
            >
              <img
                src="/images/partners/boulanger-b.svg"
                alt="Boulanger"
                class="w-12 h-12 lg:w-16 lg:h-16 object-contain"
              />
            </a>

            <h2
              class="font-display text-3xl leading-tight md:text-5xl lg:text-[44px] lg:max-xl:[@media(max-height:800px)]:text-[2.1rem] xl:text-[50px] font-medium text-[#d14600] mb-8"
              :class="scrollRevealClass(s2TextReveal)"
            >
              Réussir la refonte de l'application mobile afin d'élever l'expérience client
            </h2>

            <p
              class="text-[17px] lg:text-[19px] text-primary-950/80 leading-relaxed"
              :class="scrollRevealClass(s2TextReveal, 'up', { delayClass: 'delay-150' })"
            >
              Pour y parvenir, l'enseigne avait besoin de renforcer son équipe mobile, et plus
              particulièrement le pôle Android et IOS tout en structurant le projet avec
              l'intervention d'un Business Analyst.
            </p>
          </div>
        </div>

        <!-- desktop seulement : la colonne image originale reste collee au premier bloc -->
        <div
          class="hidden lg:flex w-full lg:w-1/2 justify-end mt-24 lg:mt-0 relative h-[400px] lg:h-[500px] lg:max-xl:[@media(max-height:800px)]:h-[400px] xl:h-[600px]"
        >
          <div
            class="absolute top-1/2 right-0 -translate-y-1/2 w-[320px] h-[260px] sm:w-[400px] sm:h-[300px] lg:w-[480px] lg:h-[380px] lg:max-xl:[@media(max-height:800px)]:w-[340px] lg:max-xl:[@media(max-height:800px)]:h-[320px] xl:w-[550px] xl:h-[440px] bg-[#ff6200] rounded-2xl shadow-lg"
          ></div>

          <img
            src="/images/partners/boulanger/tel.png"
            alt="Application Boulanger"
            class="absolute top-1/2 right-4 lg:right-12 lg:max-xl:[@media(max-height:800px)]:right-8 xl:right-16 -translate-y-1/2 z-10 w-[90%] max-w-[260px] sm:max-w-[340px] lg:max-w-[420px] lg:max-xl:[@media(max-height:800px)]:max-w-[290px] xl:max-w-[500px] object-contain drop-shadow-2xl animate-float motion-reduce:animate-none scale-[1.2] lg:max-xl:[@media(max-height:800px)]:scale-100 xl:scale-[1.3]"
          />
        </div>
      </div>
    </section>

    <!-- 2bis. Section mobile uniquement : texte et image -->
    <section
      data-theme="light"
      class="lg:hidden relative min-h-dvh w-full snap-start snap-always flex items-center bg-white overflow-visible py-12"
    >
      <div
        ref="s2bTextEl"
        class="relative z-10 w-full px-6 pt-24 flex flex-col items-start text-left gap-8"
      >
        <div class="max-w-[560px]">
          <p
            class="text-[17px] text-primary-950/80 leading-relaxed"
            :class="scrollRevealClass(s2bTextReveal)"
          >
            L'objectif était clair : améliorer la qualité globale de l'application, moderniser
            l'interface, fluidifier les parcours utilisateurs et intégrer de nouvelles
            fonctionnalités à forte valeur ajoutée, comme l'<strong>IA conversationnelle</strong>,
            au cœur de l'expérience client.
          </p>
        </div>

        <div
          class="w-full flex justify-end relative h-[300px]"
          :class="scrollRevealClass(s2bTextReveal, 'up', { delayClass: 'delay-150' })"
        >
          <div
            class="absolute top-1/2 right-0 -translate-y-1/2 w-[260px] h-[220px] bg-[#ff6200] rounded-2xl shadow-lg"
          ></div>

          <img
            src="/images/partners/boulanger/tel.png"
            alt="Application Boulanger"
            class="absolute top-1/2 right-4 -translate-y-1/2 z-10 max-h-[40vh] w-[90%] max-w-[220px] object-contain drop-shadow-2xl animate-float motion-reduce:animate-none"
          />
        </div>
      </div>
    </section>

    <section
      data-theme="light"
      class="relative min-h-dvh w-full snap-start snap-always flex items-center bg-[#ff6200] overflow-visible py-12 max-sm:[@media(max-height:700px)]:pt-20 max-sm:[@media(max-height:700px)]:pb-8 md:py-24 lg:max-xl:[@media(max-height:800px)]:pt-12 lg:max-xl:[@media(max-height:800px)]:pb-16"
    >
      <div
        class="relative z-10 w-full px-6 md:px-16 lg:px-24 lg:max-xl:[@media(max-height:800px)]:px-12 xl:px-32 xl:[@media(max-height:800px)]:px-16 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:max-xl:[@media(max-height:800px)]:gap-10 xl:gap-20 xl:[@media(max-height:800px)]:gap-12"
      >
        <!-- image masquee sur mobile, repasse dans la section orange suivante -->
        <div
          class="hidden lg:flex w-full lg:w-1/2 justify-center items-center relative h-[450px] sm:h-[550px] lg:h-[650px] lg:max-xl:[@media(max-height:800px)]:h-[500px] lg:max-xl:[@media(max-height:800px)]:min-w-0 xl:[@media(max-height:800px)]:h-[460px] mt-16 lg:mt-0 shrink-0"
        >
          <!-- 1024x768 seulement : le titre passe au-dessus du téléphone, la copie
               de la colonne de droite est alors masquée (jamais deux titres). -->
          <h2
            class="hidden lg:max-xl:[@media(max-height:800px)]:block absolute top-0 left-0 z-20 font-display text-[2rem] font-medium leading-[1.2] text-white"
          >
            Un projet à forte valeur ajoutée
          </h2>
          <div
            class="absolute top-1/2 lg:max-xl:[@media(max-height:800px)]:top-[60%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[280px] sm:w-[400px] sm:h-[340px] lg:w-[480px] lg:h-[400px] xl:w-[560px] xl:h-[460px] lg:max-xl:[@media(max-height:800px)]:w-[340px] lg:max-xl:[@media(max-height:800px)]:h-[320px] xl:[@media(max-height:800px)]:w-[420px] xl:[@media(max-height:800px)]:h-[380px] bg-white rounded-2xl shadow-xl"
          ></div>

          <img
            src="/images/partners/boulanger/tel-front.png"
            alt="Application Boulanger Assistant IA"
            class="absolute top-1/2 lg:max-xl:[@media(max-height:800px)]:top-[60%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[380px] xl:max-w-[460px] lg:max-xl:[@media(max-height:800px)]:max-w-[290px] xl:[@media(max-height:800px)]:max-w-[340px] object-contain drop-shadow-2xl animate-float motion-reduce:animate-none scale-[1.25] lg:scale-[1.3] xl:scale-[1.35] lg:max-xl:[@media(max-height:800px)]:scale-100 xl:[@media(max-height:800px)]:scale-110"
          />
        </div>

        <div
          ref="s3TextEl"
          class="w-full lg:w-1/2 max-w-[680px] flex flex-col items-start text-left text-white shrink-0 pt-24 max-sm:[@media(max-height:700px)]:pt-0 lg:pt-0 lg:-translate-x-24 lg:max-xl:[@media(max-height:800px)]:translate-x-0 lg:max-xl:[@media(max-height:800px)]:pl-2 xl:[@media(max-height:800px)]:translate-x-0 xl:[@media(max-height:800px)]:pl-4 min-w-0"
        >
          <h2
            class="lg:max-xl:[@media(max-height:800px)]:hidden font-display text-4xl max-sm:[@media(max-height:700px)]:text-3xl lg:text-[44px] xl:text-[50px] lg:max-xl:[@media(max-height:800px)]:text-[2rem] font-medium mb-8 max-sm:[@media(max-height:700px)]:mb-4 leading-[1.2]"
            :class="scrollRevealClass(s3TextReveal)"
          >
            Un projet à forte valeur ajoutée
          </h2>

          <p
            class="text-[17px] max-sm:[@media(max-height:700px)]:text-[15px] lg:text-[19px] lg:max-xl:[@media(max-height:800px)]:text-base text-white/90 mb-8 max-sm:[@media(max-height:700px)]:mb-4 lg:max-xl:[@media(max-height:800px)]:mb-6 leading-relaxed max-sm:[@media(max-height:700px)]:leading-snug lg:max-xl:[@media(max-height:800px)]:leading-snug"
            :class="scrollRevealClass(s3TextReveal, 'up', { delayClass: 'delay-150' })"
          >
            Pour ce projet, chaque rôle est essentiel. <strong>Thibaut L.</strong> a assuré le lien
            entre les équipe métiers et les équipes developpeurs. Côté technique,
            <strong>Ali</strong> a porté la double casquette de Tech Lead/Architect et de
            développeur IOS. Il a collaboré étroitement avec <strong>Aurélien</strong> sur cette
            partie, pendant que <strong>Quentin C.</strong> et <strong>Quentin D.</strong> étaient
            sur le développement Android.
          </p>

          <ul
            class="space-y-6 max-sm:[@media(max-height:700px)]:space-y-3 lg:max-xl:[@media(max-height:800px)]:space-y-5 text-[17px] max-sm:[@media(max-height:700px)]:text-[15px] lg:text-[19px] lg:max-xl:[@media(max-height:800px)]:text-base text-white/90 list-disc list-inside marker:text-white"
            :class="scrollRevealClass(s3TextReveal, 'up', { delayClass: 'delay-300' })"
          >
            <li class="leading-relaxed max-sm:[@media(max-height:700px)]:leading-snug">
              <strong>Architecture KMM &amp; Scalabilité :</strong> Création d'un SDK en utilisant
              Kotlin Multiplatform pour une structure technique robuste, évolutive et une
              maintenance optimisée de vos apps mobiles.
            </li>
            <li class="hidden lg:list-item leading-relaxed lg:max-xl:[@media(max-height:800px)]:leading-snug">
              <strong>Performance Native (Jetpack &amp; SwiftUI) :</strong> Développement intégral
              du front-end mobile natif pour garantir une navigation fluide, une interface moderne
              et une expérience utilisateur (UX) haut de gamme.
            </li>
            <li class="hidden lg:list-item leading-relaxed lg:max-xl:[@media(max-height:800px)]:leading-snug">
              <strong>Innovation IA &amp; Agilité :</strong> Intégration d'une IA conversationnelle
              personnalisée pour booster l'engagement, avec un pilotage de projet transparent et
              réactif via Jira.
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 3bis. Section mobile uniquement : suite valeur ajoutee, meme fond orange -->
    <section
      data-theme="light"
      class="lg:hidden relative min-h-dvh w-full snap-start snap-always flex items-center bg-[#ff6200] overflow-visible pt-24 pb-12"
    >
      <div ref="s3bTextEl" class="relative z-10 w-full px-6 flex flex-col items-start text-left text-white gap-8">
        <ul
          class="space-y-6 text-[17px] text-white/90 list-disc list-inside marker:text-white"
          :class="scrollRevealClass(s3bTextReveal)"
        >
          <li class="leading-relaxed">
            <strong>Performance Native (Jetpack &amp; SwiftUI) :</strong> Développement intégral du
            front-end mobile natif pour garantir une navigation fluide, une interface moderne et
            une expérience utilisateur (UX) haut de gamme.
          </li>
          <li class="leading-relaxed">
            <strong>Innovation IA &amp; Agilité :</strong> Intégration d'une IA conversationnelle
            personnalisée pour booster l'engagement, avec un pilotage de projet transparent et
            réactif via Jira.
          </li>
        </ul>

        <!-- image bridee pour ne pas deborder -->
        <div
          class="w-full flex justify-center items-center relative h-[300px]"
          :class="scrollRevealClass(s3bTextReveal, 'up', { delayClass: 'delay-150' })"
        >
          <div
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[220px] bg-white rounded-2xl shadow-xl"
          ></div>

          <img
            src="/images/partners/boulanger/tel-front.png"
            alt="Application Boulanger Assistant IA"
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 max-h-[40vh] w-full max-w-[220px] object-contain drop-shadow-2xl animate-float motion-reduce:animate-none"
          />
        </div>
      </div>
    </section>

    <section
      data-theme="light"
      class="relative min-h-dvh w-full snap-start snap-always flex items-center bg-white overflow-visible py-12 md:py-24 lg:max-xl:[@media(max-height:800px)]:pt-12 lg:max-xl:[@media(max-height:800px)]:pb-16"
    >
      <div
        class="relative z-10 w-full px-6 md:px-16 lg:px-24 xl:px-32 flex flex-col lg:flex-row items-center justify-between gap-12 xl:gap-20"
      >
        <div class="w-full lg:w-1/2 flex flex-col items-start text-left pt-24 lg:pt-0 shrink-0">
          <div ref="s4TextEl" class="max-w-[560px] md:max-lg:portrait:max-w-2xl">
            <div
              class="mb-6 flex items-center justify-center w-12 h-12 md:max-lg:portrait:w-16 md:max-lg:portrait:h-16 bg-[#ff6200] rounded-full shadow-md"
            >
              <svg
                class="w-6 h-6 md:max-lg:portrait:w-8 md:max-lg:portrait:h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                ></path>
              </svg>
            </div>

            <h2
              class="font-display text-4xl md:max-lg:portrait:text-5xl lg:text-[44px] lg:max-xl:[@media(max-height:800px)]:text-4xl xl:text-[50px] font-medium text-[#d14600] mb-8 lg:max-xl:[@media(max-height:800px)]:mb-6 leading-[1.2]"
              :class="scrollRevealClass(s4TextReveal)"
            >
              Des résultats plus que satisfaisants
            </h2>

            <p
              class="text-[17px] md:max-lg:portrait:text-xl lg:text-[19px] lg:max-xl:[@media(max-height:800px)]:text-base text-primary-950/80 mb-6 lg:max-xl:[@media(max-height:800px)]:mb-4 leading-relaxed"
              :class="scrollRevealClass(s4TextReveal, 'up', { delayClass: 'delay-150' })"
            >
              Dans un contexte de haute intensité marqué par le <strong>Black Friday</strong>, nos
              équipes ont relevé le défi de la refonte globale de l'application Boulanger. Ce
              projet, a abouti à une solution performante, qui s'illustre par des résultats
              marquants :
            </p>

            <ul
              class="space-y-4 md:max-lg:portrait:space-y-6 lg:max-xl:[@media(max-height:800px)]:space-y-3 text-[17px] md:max-lg:portrait:text-xl lg:text-[19px] lg:max-xl:[@media(max-height:800px)]:text-base text-primary-950/80 list-square list-inside marker:text-primary-950"
              :class="scrollRevealClass(s4TextReveal, 'up', { delayClass: 'delay-300' })"
            >
              <li class="leading-relaxed flex items-start">
                <span class="mr-3 mt-2 block w-1.5 h-1.5 bg-primary-950 shrink-0"></span>
                <span>
                  L'application s'est hissée, pour la première fois, dans le
                  <strong>TOP 7 de l'App Store</strong>.
                </span>
              </li>
              <li class="hidden lg:flex leading-relaxed items-start">
                <span class="mr-3 mt-2 block w-1.5 h-1.5 bg-primary-950 shrink-0"></span>
                <span
                  >Un parcours plus fluide et intuitif, largement plébiscité par les retours
                  clients.</span
                >
              </li>
              <li class="hidden lg:flex leading-relaxed items-start">
                <span class="mr-3 mt-2 block w-1.5 h-1.5 bg-primary-950 shrink-0"></span>
                <span
                  >Une stabilité et des performances solides, même durant les pics d'activité
                  majeurs.</span
                >
              </li>
            </ul>
          </div>
        </div>

        <!-- image equipe masquee sur mobile, repasse dans la section suivante -->
        <div class="hidden lg:flex w-full lg:w-1/2 justify-end mt-16 lg:mt-0">
          <div
            class="relative w-[300px] h-[300px] sm:w-[450px] sm:h-[400px] lg:w-[500px] lg:h-[450px] xl:w-[560px] xl:h-[500px]"
          >
            <div class="absolute top-0 right-0 w-[80%] h-[80%] bg-[#ff6200] shadow-lg"></div>

            <img
              src="/images/partners/boulanger/people-b.jpg"
              alt="Équipe travaillant sur le projet Boulanger"
              class="absolute bottom-0 left-0 z-10 w-[85%] h-[85%] object-cover shadow-2xl transition-transform hover:scale-[1.02] duration-500"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- 4bis. Section mobile uniquement : suite resultats, meme fond blanc -->
    <section
      data-theme="light"
      class="lg:hidden relative min-h-dvh w-full snap-start snap-always flex items-center bg-white overflow-visible pt-24 pb-12"
    >
      <div
        ref="s4bTextEl"
        class="relative z-10 w-full px-6 flex flex-col items-start text-left gap-8"
      >
        <ul
          class="space-y-4 text-[17px] text-primary-950/80 list-square list-inside marker:text-primary-950"
          :class="scrollRevealClass(s4bTextReveal)"
        >
          <li class="leading-relaxed flex items-start">
            <span class="mr-3 mt-2 block w-1.5 h-1.5 bg-primary-950 shrink-0"></span>
            <span
              >Un parcours plus fluide et intuitif, largement plébiscité par les retours
              clients.</span
            >
          </li>
          <li class="leading-relaxed flex items-start">
            <span class="mr-3 mt-2 block w-1.5 h-1.5 bg-primary-950 shrink-0"></span>
            <span
              >Une stabilité et des performances solides, même durant les pics d'activité
              majeurs.</span
            >
          </li>
        </ul>

        <!-- image equipe bridee pour ne pas deborder -->
        <div
          class="w-full flex justify-center relative h-[280px]"
          :class="scrollRevealClass(s4bTextReveal, 'up', { delayClass: 'delay-150' })"
        >
          <div
            class="relative h-full w-full max-w-[280px]"
          >
            <div class="absolute top-0 right-0 w-[80%] h-[80%] bg-[#ff6200] shadow-lg"></div>

            <img
              src="/images/partners/boulanger/people-b.jpg"
              alt="Équipe travaillant sur le projet Boulanger"
              class="absolute bottom-0 left-0 z-10 w-[85%] max-h-[40vh] object-cover shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>

    <section
      data-theme="light"
      class="relative min-h-dvh w-full flex flex-col justify-center py-24 max-sm:[@media(max-height:700px)]:pt-20 max-sm:[@media(max-height:700px)]:pb-6 lg:py-32 bg-[#faf9f6] snap-start snap-always"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div
          ref="s5HeaderEl"
          class="flex flex-col items-center mb-16 max-sm:[@media(max-height:700px)]:mb-5 lg:mb-24"
          :class="scrollRevealClass(s5HeaderReveal)"
        >
          <h2 class="font-display text-4xl max-sm:[@media(max-height:700px)]:text-2xl lg:text-5xl font-medium text-[#0b0c10] mb-4 max-sm:[@media(max-height:700px)]:mb-2 text-center">
            Les technos que nous avons utilisées
          </h2>
          <div class="w-48 h-1 bg-green-500"></div>
        </div>

        <!-- affichage 1 techno : carrousel mobile, circulaire -->
        <div class="md:hidden flex flex-col items-center">
          <Transition mode="out-in" name="fade">
            <div
              :key="activeTech1.title"
              class="flex min-h-[250px] max-sm:[@media(max-height:700px)]:min-h-0 w-full flex-col items-center text-center"
            >
              <img
                :src="activeTech1.icon"
                :alt="activeTech1.title"
                class="h-32 max-sm:[@media(max-height:700px)]:h-28 object-contain mb-8 max-sm:[@media(max-height:700px)]:mb-3 drop-shadow-sm"
              />
              <h3 class="text-xl font-bold text-[#0b0c10] mb-2">{{ activeTech1.title }}</h3>
              <div class="w-12 h-[3px] bg-green-500 mb-4"></div>
              <p class="text-[16px] max-sm:[@media(max-height:700px)]:text-sm text-primary-950/80 leading-relaxed max-sm:[@media(max-height:700px)]:leading-snug">
                {{ activeTech1.description }}
              </p>
            </div>
          </Transition>

          <div class="mt-8 max-sm:[@media(max-height:700px)]:mt-4 flex items-center gap-6">
            <button
              type="button"
              aria-label="Techno précédente"
              class="inline-flex size-11 items-center justify-center rounded-full bg-primary-950/5 text-primary-950 transition-colors duration-200 hover:bg-primary-950/10 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary-950"
              @click="prevTech1"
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
              aria-label="Techno suivante"
              class="inline-flex size-11 items-center justify-center rounded-full bg-primary-950/5 text-primary-950 transition-colors duration-200 hover:bg-primary-950/10 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary-950"
              @click="nextTech1"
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

        <div class="hidden md:grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16">
          <div class="flex flex-col items-center text-center">
            <img
              src="/images/partners/boulanger/techs/kotlin.png"
              alt="Kotlin Multiplatform"
              class="h-32 lg:h-44 object-contain mb-8 drop-shadow-sm"
            />
            <h3 class="text-xl lg:text-2xl font-bold text-[#0b0c10] mb-2">Kotlin Multiplatform</h3>
            <div class="w-12 h-[3px] bg-green-500 mb-4"></div>
            <p class="text-[16px] lg:text-[17px] text-primary-950/80 leading-relaxed">
              Permet de mutualiser la logique métier entre iOS et Android tout en conservant des
              performances et des interfaces natives.
            </p>
          </div>

          <div class="flex flex-col items-center text-center">
            <img
              src="/images/partners/boulanger/techs/swift.png"
              alt="Swift UI"
              class="h-32 lg:h-44 object-contain mb-8 drop-shadow-sm"
            />
            <h3 class="text-xl lg:text-2xl font-bold text-[#0b0c10] mb-2">Swift UI</h3>
            <div class="w-12 h-[3px] bg-green-500 mb-4"></div>
            <p class="text-[16px] lg:text-[17px] text-primary-950/80 leading-relaxed">
              L'outil d'Apple pour concevoir des interfaces iOS modernes, déclaratives et
              parfaitement intégrées à l'écosystème.
            </p>
          </div>

          <div class="flex flex-col items-center text-center">
            <img
              src="/images/partners/boulanger/techs/jetpack.png"
              alt="Jetpack Compose"
              class="h-32 lg:h-44 object-contain mb-8 drop-shadow-sm"
            />
            <h3 class="text-xl lg:text-2xl font-bold text-[#0b0c10] mb-2">Jetpack compose</h3>
            <div class="w-12 h-[3px] bg-green-500 mb-4"></div>
            <p class="text-[16px] lg:text-[17px] text-primary-950/80 leading-relaxed">
              Le framework moderne de Google pour créer des interfaces Android fluides et réactives
              avec moins de code.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section
      data-theme="light"
      class="relative min-h-dvh w-full flex flex-col justify-center py-24 max-sm:[@media(max-height:700px)]:pt-20 max-sm:[@media(max-height:700px)]:pb-6 lg:py-32 bg-[#faf9f6] snap-start snap-always"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div
          ref="s6HeaderEl"
          class="flex flex-col items-center mb-16 max-sm:[@media(max-height:700px)]:mb-5 lg:mb-24"
          :class="scrollRevealClass(s6HeaderReveal)"
        >
          <h2 class="font-display text-4xl max-sm:[@media(max-height:700px)]:text-2xl lg:text-5xl font-medium text-[#0b0c10] mb-4 max-sm:[@media(max-height:700px)]:mb-2 text-center">
            Les technos que nous avons utilisées
          </h2>
          <div class="w-48 h-1 bg-green-500"></div>
        </div>

        <!-- affichage 1 techno : carrousel mobile, circulaire -->
        <div class="md:hidden flex flex-col items-center">
          <Transition mode="out-in" name="fade">
            <div
              :key="activeTech2.title"
              class="flex min-h-[250px] max-sm:[@media(max-height:700px)]:min-h-0 w-full flex-col items-center text-center"
            >
              <img
                :src="activeTech2.icon"
                :alt="activeTech2.title"
                class="h-32 max-sm:[@media(max-height:700px)]:h-28 object-contain mb-8 max-sm:[@media(max-height:700px)]:mb-3 drop-shadow-sm"
              />
              <h3 class="text-xl font-bold text-[#0b0c10] mb-2">{{ activeTech2.title }}</h3>
              <div class="w-12 h-[3px] bg-green-500 mb-4"></div>
              <p class="text-[16px] max-sm:[@media(max-height:700px)]:text-sm text-primary-950/80 leading-relaxed max-sm:[@media(max-height:700px)]:leading-snug">
                {{ activeTech2.description }}
              </p>
            </div>
          </Transition>

          <div class="mt-8 max-sm:[@media(max-height:700px)]:mt-4 flex items-center gap-6">
            <button
              type="button"
              aria-label="Techno précédente"
              class="inline-flex size-11 items-center justify-center rounded-full bg-primary-950/5 text-primary-950 transition-colors duration-200 hover:bg-primary-950/10 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary-950"
              @click="prevTech2"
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
              aria-label="Techno suivante"
              class="inline-flex size-11 items-center justify-center rounded-full bg-primary-950/5 text-primary-950 transition-colors duration-200 hover:bg-primary-950/10 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary-950"
              @click="nextTech2"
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

        <div class="hidden md:grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16">
          <div class="flex flex-col items-center text-center">
            <img
              src="/images/partners/boulanger/techs/spring.png"
              alt="Java SpringBoot"
              class="h-32 lg:h-44 object-contain mb-8 drop-shadow-sm"
            />
            <h3 class="text-xl lg:text-2xl font-bold text-[#0b0c10] mb-2">Java SpringBoot</h3>
            <div class="w-12 h-[3px] bg-green-500 mb-4"></div>
            <p class="text-[16px] lg:text-[17px] text-primary-950/80 leading-relaxed">
              La solution de référence pour bâtir des architectures backend puissantes, sécurisées
              et évolutives.
            </p>
          </div>

          <div class="flex flex-col items-center text-center">
            <img
              src="/images/partners/boulanger/techs/jira.png"
              alt="Jira"
              class="h-32 lg:h-44 object-contain mb-8 drop-shadow-sm"
            />
            <h3 class="text-xl lg:text-2xl font-bold text-[#0b0c10] mb-2">Jira</h3>
            <div class="w-12 h-[3px] bg-green-500 mb-4"></div>
            <p class="text-[16px] lg:text-[17px] text-primary-950/80 leading-relaxed">
              L'outil incontournable pour le pilotage de projet agile, garantissant un suivi
              transparent et une collaboration efficace de l'équipe.
            </p>
          </div>

          <div class="flex flex-col items-center text-center">
            <img
              src="/images/partners/boulanger/techs/graphql.png"
              alt="GraphQL"
              class="h-32 lg:h-44 object-contain mb-8 drop-shadow-sm"
            />
            <h3 class="text-xl lg:text-2xl font-bold text-[#0b0c10] mb-2">GraphQL</h3>
            <div class="w-12 h-[3px] bg-green-500 mb-4"></div>
            <p class="text-[16px] lg:text-[17px] text-primary-950/80 leading-relaxed">
              Langage de requête qui permet aux applications de demander les données dont elles ont
              besoin, améliorant ainsi l'efficacité et la rapidité des échanges.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section
      data-theme="light"
      class="relative min-h-dvh w-full snap-start snap-always flex flex-col items-center justify-center bg-[#ff6200] px-4 sm:px-6 lg:px-8 overflow-hidden py-12 md:py-24"
    >
      <h2
        class="font-display text-3xl md:text-4xl font-bold text-white text-center mb-8 md:mb-12"
        :class="scrollRevealClass(testimonialReveal)"
      >
        Le retour de l’équipe
      </h2>

      <div
        ref="testimonialEl"
        class="relative z-10 w-full max-w-3xl bg-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl flex flex-col items-start"
        :class="scrollRevealClass(testimonialReveal, 'up', { delayClass: 'delay-150' })"
      >
        <div class="flex items-center gap-4 mb-8">
          <img
            src="/images/partners/boulanger/quentin.jpeg"
            alt="Quentin C."
            class="w-16 h-16 rounded-full object-cover shadow-md"
          />
          <div class="flex flex-col text-left">
            <h3 class="text-xl font-bold text-primary-950">Quentin C.</h3>
            <p class="text-sm lg:text-base text-primary-950/60 font-medium">Développeur Android</p>
          </div>
        </div>

        <blockquote
          class="text-lg sm:text-xl lg:text-2xl text-primary-950/90 font-normal leading-relaxed text-left"
        >
          "Travailler sur ce projet a été une belle expérience, aussi challengeante que valorisante.
          Cela m'a permis une réelle montée en compétences dans un environnement bienveillant et
          stimulant."
        </blockquote>
      </div>
    </section>

    <!-- aligne footer home : repris ici (App.vue masque son footer global
         pour cette route pour eviter le doublon) -->
    <TheFooter full-page-scroll />
  </div>
</template>

<style scoped>
/* anim transition fade : carrousel techno mobile */
@media (prefers-reduced-motion: no-preference) {
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s ease;
  }

  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
}

@keyframes float {
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-15px);
  }
  100% {
    transform: translateY(0px);
  }
}
.animate-float {
  animation: float 4s ease-in-out infinite;
}
</style>
