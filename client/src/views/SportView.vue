<script setup lang="ts">
import { useTemplateRef } from 'vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import { useSeo } from '@/composables/useSeo'
import { scrollRevealClass, useScrollReveal } from '@/composables/useScrollReveal'
import photoVeloEquipe from '@/assets/images/photos/velo-equipe.jpg'
import photoPadelEquipe from '@/assets/images/photos/padel-equipe.webp'
import photoFit01 from '@/assets/images/photos/f-it-01.webp'
import photoFit02 from '@/assets/images/photos/f-it-02.webp'
import photoFit03 from '@/assets/images/photos/f-it-03.webp'

useSeo({
  title: 'Sport & sponsoring',
  description:
    'Padel, vélo, course, tennis : chez Faceel-IT, ESN à Wasquehal, le sport façonne le collectif, le recrutement et nos partenariats dans la métropole lilloise et les Hauts-de-France.',
})

// anim texte : une ref + un etat par section, meme mecanique que HistoireView.vue
const heroEl = useTemplateRef<HTMLElement>('heroEl')
const heroReveal = useScrollReveal(heroEl)
const teamEl = useTemplateRef<HTMLElement>('teamEl')
const teamReveal = useScrollReveal(teamEl)
const recruitEl = useTemplateRef<HTMLElement>('recruitEl')
const recruitReveal = useScrollReveal(recruitEl)
const partnersEl = useTemplateRef<HTMLElement>('partnersEl')
const partnersReveal = useScrollReveal(partnersEl)

const CARD_DELAYS = ['delay-0', 'delay-150', 'delay-300']

const partnersCarouselEl = useTemplateRef<HTMLElement>('partnersCarouselEl')

// Pas = largeur d'une carte + gap : `clientWidth` seul (largeur du conteneur)
// ne tombe pas sur le pas réel des cartes (85vw + gap) et décalait le
// carrousel d'une dizaine de pixels à chaque clic.
function partnersStep(el: HTMLElement): number {
  const card = el.firstElementChild as HTMLElement | null
  const gap = parseFloat(getComputedStyle(el).columnGap) || 0
  return card ? card.offsetWidth + gap : el.clientWidth
}

function scrollPartnersPrev() {
  const el = partnersCarouselEl.value
  if (!el) return
  el.scrollBy({ left: -partnersStep(el), behavior: 'smooth' })
}

function scrollPartnersNext() {
  const el = partnersCarouselEl.value
  if (!el) return
  el.scrollBy({ left: partnersStep(el), behavior: 'smooth' })
}
</script>

<template>
  <!-- Pas de `<main>` ici : la coquille (`App.vue`) le fournit déjà. -->
  <div
    class="h-dvh w-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth bg-primary-950"
  >
    <section
      data-theme="dark"
      class="w-full shrink-0 snap-start snap-always h-dvh overflow-hidden flex flex-col lg:grid lg:grid-cols-2 xl:[@media(max-height:800px)]:gap-x-8 lg:max-xl:[@media(max-height:800px)]:gap-x-6 bg-primary-950"
    >
      <div
        ref="heroEl"
        class="flex flex-col justify-center px-6 pt-24 lg:px-16 lg:pt-0 lg:max-xl:[@media(max-height:800px)]:pr-8 xl:px-24 xl:[@media(max-height:800px)]:pr-10 h-[50vh] max-sm:[@media(max-height:700px)]:h-auto max-sm:[@media(max-height:700px)]:flex-1 lg:h-full transition-all duration-700 ease-out motion-reduce:transition-none"
        :class="scrollRevealClass(heroReveal)"
      >
        <p class="text-white/80 mb-3 font-medium sm:mb-6">
          Accueil / <span class="text-accent-500">Sport &amp; sponsoring</span>
        </p>
        <h1
          class="text-3xl sm:text-5xl md:text-6xl lg:text-7xl lg:max-xl:[@media(max-height:800px)]:text-[2.15rem] xl:[@media(max-height:800px)]:text-5xl font-extrabold text-white leading-tight"
        >
          Le sport, notre terrain d'entraînement.
        </h1>
        <p class="mt-3 text-base sm:mt-6 sm:text-lg text-white/80 max-w-lg">
          Padel, vélo, course, tennis. Chez nous le sport n'est pas un avantage sur une plaquette :
          c'est la façon dont l'équipe se connaît, dont nous recrutons, et dont nous soutenons notre
          région.
        </p>
      </div>

      <div
        class="relative h-[50vh] max-sm:[@media(max-height:700px)]:aspect-[4/3] max-sm:[@media(max-height:700px)]:h-auto max-sm:[@media(max-height:700px)]:max-w-[290px] max-sm:[@media(max-height:700px)]:mx-auto max-sm:[@media(max-height:700px)]:mb-5 max-sm:[@media(max-height:700px)]:overflow-hidden max-sm:[@media(max-height:700px)]:rounded-2xl max-sm:[@media(max-height:700px)]:shrink-0 lg:h-full lg:max-xl:[@media(max-height:800px)]:h-auto lg:max-xl:[@media(max-height:800px)]:my-8 lg:max-xl:[@media(max-height:800px)]:mr-8 lg:max-xl:[@media(max-height:800px)]:overflow-hidden lg:max-xl:[@media(max-height:800px)]:rounded-2xl xl:[@media(max-height:800px)]:h-[400px] xl:[@media(max-height:800px)]:self-center xl:[@media(max-height:800px)]:mr-12 xl:[@media(max-height:800px)]:overflow-hidden xl:[@media(max-height:800px)]:rounded-2xl w-full"
      >
        <img
          :src="photoVeloEquipe"
          alt="Cyclistes Faceel IT"
          loading="eager"
          fetchpriority="high"
          decoding="async"
          class="absolute inset-0 h-full w-full object-cover max-sm:[@media(max-height:700px)]:object-center lg:rounded-l-3xl xl:[@media(max-height:800px)]:rounded-none lg:max-xl:[@media(max-height:800px)]:rounded-none xl:[@media(max-height:800px)]:object-[50%_30%]"
        />
      </div>
    </section>

    <section
      data-theme="light"
      class="w-full shrink-0 snap-start snap-always h-dvh max-sm:[@media(max-height:700px)]:h-auto max-sm:[@media(max-height:700px)]:min-h-dvh overflow-hidden max-sm:[@media(max-height:700px)]:overflow-visible flex items-center bg-white text-primary-950 px-6 pt-24 max-sm:[@media(max-height:700px)]:pt-20 max-sm:[@media(max-height:700px)]:pb-10 max-sm:[@media(min-height:701px)]:pb-8 md:max-lg:portrait:pb-16 lg:px-12 lg:pt-0"
    >
      <div ref="teamEl" class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
        <div
          class="transition-all duration-700 ease-out motion-reduce:transition-none"
          :class="scrollRevealClass(teamReveal, 'left')"
        >
          <!-- accent-700, pas accent-500 : sur fond blanc, accent-500 ne tient
               que 1,9:1 (décor uniquement) contre 4,9:1 pour accent-700
               (cf. main.css, tokens de couleur). -->
          <p class="text-accent-700 text-sm font-bold tracking-widest uppercase mb-2 sm:mb-4">
            La vie d'équipe
          </p>
          <h2
            class="text-3xl max-sm:[@media(max-height:700px)]:text-2xl sm:text-4xl md:text-5xl font-extrabold mb-3 max-sm:[@media(max-height:700px)]:mb-2 sm:mb-6 text-primary-900"
          >
            Un rendez-vous par mois, un séminaire par an.
          </h2>
          <p
            class="text-gray-600 max-sm:[@media(max-height:700px)]:text-sm max-sm:[@media(max-height:700px)]:leading-snug"
          >
            L'activité change, padel, escalade, tennis, le principe reste : sortir du cadre du
            bureau pour que les équipes se connaissent vraiment. Deux séances hebdomadaires sont
            aussi ouvertes à distance, pour ne pas exclure celles et ceux en mission ailleurs.
          </p>
        </div>

        <div
          class="grid grid-cols-2 grid-rows-2 gap-4 h-[200px] max-sm:[@media(max-height:700px)]:h-[340px] max-sm:[@media(max-height:700px)]:grid-rows-[180px_144px] max-sm:[@media(min-height:701px)]:h-[380px] max-sm:[@media(min-height:701px)]:grid-rows-[200px_164px] md:max-lg:portrait:h-[420px] lg:h-[500px] transition-all duration-700 ease-out motion-reduce:transition-none"
          :class="scrollRevealClass(teamReveal, 'right')"
        >
          <div class="col-span-2 overflow-hidden rounded-2xl">
            <img
              :src="photoPadelEquipe"
              alt=""
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover max-sm:[@media(max-height:700px)]:object-top max-sm:[@media(min-height:701px)]:object-[50%_20%] md:max-lg:portrait:object-[50%_25%]"
            />
          </div>
          <div class="col-span-1 overflow-hidden rounded-2xl">
            <img
              :src="photoFit01"
              alt=""
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover max-sm:[@media(max-height:700px)]:object-top max-sm:[@media(min-height:701px)]:object-[50%_20%] md:max-lg:portrait:object-[50%_25%]"
            />
          </div>
          <div class="col-span-1 overflow-hidden rounded-2xl">
            <img
              :src="photoFit02"
              alt=""
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover max-sm:[@media(max-height:700px)]:object-top max-sm:[@media(min-height:701px)]:object-[50%_20%] md:max-lg:portrait:object-[50%_25%]"
            />
          </div>
        </div>
      </div>
    </section>

    <section
      data-theme="dark"
      class="w-full shrink-0 snap-start snap-always h-dvh overflow-hidden flex items-center bg-primary-950 text-white px-6 pt-24 lg:px-12 lg:pt-0"
    >
      <div ref="recruitEl" class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
        <div
          class="transition-all duration-700 ease-out motion-reduce:transition-none"
          :class="scrollRevealClass(recruitReveal, 'left')"
        >
          <p class="text-accent-500 text-sm font-bold uppercase tracking-widest mb-2 sm:mb-4">
            Sport &amp; recrutement
          </p>
          <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-3 sm:mb-6">
            Ce qu'un terrain montre en dix minutes.
          </h2>
          <p class="text-white/70 mb-4 sm:mb-8">
            Une partie de padel s'invite souvent dans nos recrutements. Le score n'a aucune
            importance : la façon de se parler, de gérer un mauvais point et de jouer avec
            quelqu'un, si.
          </p>
          <RouterLink
            :to="{ name: 'candidat' }"
            class="inline-block bg-accent-500 text-primary-950 font-bold px-6 py-3 rounded-full hover:bg-accent-400 transition"
          >
            Voir notre process
          </RouterLink>
        </div>

        <div
          class="h-[200px] lg:h-[500px] overflow-hidden rounded-2xl transition-all duration-700 ease-out motion-reduce:transition-none"
          :class="scrollRevealClass(recruitReveal, 'right')"
        >
          <img
            :src="photoFit03"
            alt=""
            loading="lazy"
            decoding="async"
            class="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>

    <section
      data-theme="light"
      class="w-full shrink-0 snap-start snap-always min-h-dvh flex flex-col justify-center bg-gray-50 text-primary-950 px-6 pt-24 max-sm:[@media(max-height:700px)]:pt-20 pb-12 max-sm:[@media(max-height:700px)]:pb-8 lg:px-12 lg:pt-12"
    >
      <div
        ref="partnersEl"
        class="transition-all duration-700 ease-out motion-reduce:transition-none"
        :class="scrollRevealClass(partnersReveal)"
      >
        <p class="text-accent-600 text-sm font-bold uppercase tracking-widest mb-2 sm:mb-4">
          Nos partenariats
        </p>
        <h2
          class="text-3xl max-sm:[@media(max-height:700px)]:text-2xl sm:text-4xl md:text-5xl font-extrabold mb-3 max-sm:[@media(max-height:700px)]:mb-2 sm:mb-6"
        >
          Ce que nous soutenons autour de nous.
        </h2>
        <p
          class="text-primary-950/70 mb-6 max-sm:[@media(max-height:700px)]:mb-4 text-lg max-sm:[@media(max-height:700px)]:text-sm max-sm:[@media(max-height:700px)]:leading-snug max-w-3xl sm:mb-12"
        >
          Nous préférons financer ce qui se passe près de nous plutôt que de la publicité : des
          clubs locaux, un joueur professionnel, et les rendez-vous qui font vivre la communauté
          tech des Hauts-de-France.
        </p>
      </div>

      <div
        ref="partnersCarouselEl"
        class="flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden pb-4 shadow-none hide-scrollbar md:grid md:grid-cols-3 md:gap-0 md:overflow-hidden md:pb-0 md:rounded-2xl md:border md:border-gray-200 md:shadow-xl"
      >
        <article
          class="w-[85vw] shrink-0 snap-center rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-700 ease-out motion-reduce:transition-none md:w-auto md:rounded-none md:border-0 md:border-r md:p-8"
          :class="[scrollRevealClass(partnersReveal), CARD_DELAYS[0]]"
        >
          <p class="text-accent-600 text-sm font-bold uppercase tracking-widest mb-3">
            Sport professionnel
          </p>
          <h3 class="text-xl font-bold mb-3">Un joueur de padel pro</h3>
          <p class="text-primary-950/70 text-sm leading-relaxed">
            Nous accompagnons un joueur de padel professionne et il vient jouer avec les équipes.
          </p>
        </article>

        <article
          class="w-[85vw] shrink-0 snap-center rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-700 ease-out motion-reduce:transition-none md:w-auto md:rounded-none md:border-0 md:p-8"
          :class="[scrollRevealClass(partnersReveal), CARD_DELAYS[1]]"
        >
          <p class="text-accent-600 text-sm font-bold uppercase tracking-widest mb-3">
            Clubs locaux
          </p>
          <h3 class="text-xl font-bold mb-3">IRIS Tennis • Sphère Padel • École du Mouvement</h3>
          <p class="text-primary-950/70 text-sm leading-relaxed">
            Des partenariats ouverts à toute l'équipe, du tennis au volley, à côté de l'agence.
          </p>
        </article>

        <article
          class="w-[85vw] shrink-0 snap-center rounded-2xl border border-gray-200 bg-primary-950 p-6 text-white transition-all duration-700 ease-out motion-reduce:transition-none md:w-auto md:rounded-none md:border-0 md:p-8"
          :class="[scrollRevealClass(partnersReveal), CARD_DELAYS[2]]"
        >
          <p class="text-accent-500 text-sm font-bold uppercase tracking-widest mb-3">
            Écosystème tech
          </p>
          <h3 class="text-xl font-bold mb-3">DevFest • Agil'Lille • DataDays</h3>
          <p class="text-white/70 text-sm leading-relaxed">
            Nous sponsorisons les rendez-vous tech et data de la région, et nos ingénieurs y
            prennent la parole.
          </p>
        </article>
      </div>

      <div class="mt-6 flex justify-center gap-4 md:hidden">
        <button
          type="button"
          aria-label="Partenaire précédent"
          class="inline-flex size-11 items-center justify-center rounded-full border border-gray-200 text-primary-900 transition-colors duration-200 hover:bg-primary-900/5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-700"
          @click="scrollPartnersPrev"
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
          aria-label="Partenaire suivant"
          class="inline-flex size-11 items-center justify-center rounded-full border border-gray-200 text-primary-900 transition-colors duration-200 hover:bg-primary-900/5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-700"
          @click="scrollPartnersNext"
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
    </section>

    <!-- aligne footer home : repris ici (App.vue masque son footer global
         pour cette route pour eviter le doublon) -->
    <TheFooter full-page-scroll />
  </div>
</template>
