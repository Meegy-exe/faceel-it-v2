<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import type { BackgroundTone } from './types'

/**
 * Bandeau de confiance partenaires : défilement horizontal infini
 * (« marquee ») de logos cliquables, en remplacement du bandeau statique
 * (`LogoWall`) pour cette section précise.
 *
 * MÉCANIQUE DU DÉFILEMENT INFINI
 * La piste (le `<ul>`) est rendue deux fois de suite : la liste réelle des
 * partenaires, puis une copie strictement identique juste derrière. Le
 * jeton `--animate-marquee` (cf. `main.css`) ne fait que translater toute la
 * piste de 0 à -50 % de sa propre largeur  comme les deux moitiés sont
 * identiques, au moment où la translation atteint -50 % la copie occupe
 * exactement la position de départ de l'originale : la boucle repart sans
 * saut ni blanc visible. Sans ce doublon, la fin d'un cycle laisserait un
 * vide avant que la piste ne revienne à son point de départ.
 *
 * La copie dupliquée est purement décorative : `aria-hidden="true"` sur
 * chaque entrée et `tabindex="-1"` sur ses liens la retirent entièrement de
 * l'arbre d'accessibilité et de l'ordre de tabulation. Sans ça, un lecteur
 * d'écran annoncerait deux fois « Visiter le site d'Auchan », et un
 * utilisateur clavier pourrait tabuler vers un lien visuellement sorti du
 * cadre (le conteneur est en `overflow-hidden`) sans jamais le voir.
 *
 * DURÉE FIXE, PAS DÉRIVÉE DU CONTENU
 * La durée de cycle est une constante du jeton d'animation, pas une valeur
 * calculée à partir du nombre de partenaires : le projet interdit tout calcul
 * de rendu non déterministe (cf. CLAUDE.md, pré-rendu `vite-ssg`)  une
 * constante fixe évite d'avoir à se poser la question.
 *
 * PAUSE AU SURVOL *ET* AU FOCUS CLAVIER
 * `group-hover/marquee` et `group-focus-within/marquee` mettent tous les
 * deux la piste en pause (`animation-play-state: paused`). Un survol souris
 * ne suffit pas : un utilisateur au clavier qui tabule jusqu'à un logo doit
 * pouvoir lire son intitulé sans que la piste continue de défiler sous lui.
 *
 * `prefers-reduced-motion`
 * L'animation ne se contente pas de s'arrêter net : la piste repasse en
 * disposition statique qui s'enroule (`flex-wrap`), et la copie dupliquée
 * est masquée (`motion-reduce:hidden`). Un simple gel de la translation
 * aurait laissé la moitié du contenu hors champ pour toujours, le
 * conteneur restant en `overflow-hidden`  ce n'est pas un défilement figé
 * qu'il faut sous cette préférence, mais un bandeau qui ne bouge jamais.
 */
export interface PartnerCarouselItem {
  name: string
  /** URL résolue par Vite (import statique)  jamais un chemin en dur. */
  logoUrl: string
  /** Site officiel du partenaire ; ouvert dans un nouvel onglet. */
  url: string
}

withDefaults(defineProps<{ partners: PartnerCarouselItem[]; tone?: BackgroundTone }>(), {
  tone: 'light',
})

/**
 * Couleur de l'anneau de focus. Même arbitrage que `BaseButton` : l'accent
 * (#12D80A) n'atteint pas 3:1 sur fond clair (WCAG 1.4.11 non-textuel), le
 * navy n'atteint pas 3:1 sur fond sombre  chaque surface a donc sa propre
 * couleur d'anneau plutôt qu'une valeur unique qui échouerait sur l'une des
 * deux.
 */
const FOCUS_RING: Record<BackgroundTone, string> = {
  light: 'focus-visible:outline-primary-900',
  dark: 'focus-visible:outline-accent-500',
}

/**
 * Filtre appliqué en plus de `grayscale` au repos : `mix-blend-multiply`,
 * sans aucun `brightness()`.
 *
 * Pourquoi pas `brightness-0` : il écrase tout pixel opaque au noir, donc
 * les logos à fond opaque sombre + détail blanc (Kiabi, Mondial Relay)
 * devenaient un aplat noir. Et `brightness()` rend opaque la zone
 * transparente d'un SVG chargé en `<img>`, ce qui exclut aussi toute
 * correction à la source par un trou transparent (vérifié en navigateur).
 * En `multiply`, un pixel blanc devient optiquement transparent (le fond de
 * section reste visible) et un pixel sombre reste sombre : `mix-blend-mode`
 * est une composition, pas un filtre par pixel, donc non concernée par ce bug.
 *
 * Effet de bord assumé : les logos sans fond opaque ne sont plus forcés au
 * noir pur, `grayscale` les convertit vers leur propre gris (cf. ADR 10).
 *
 * Verspieren : tracé intégralement blanc, donc invisible en `multiply` sur
 * fond clair. Le SVG source est corrigé directement (`fill="#000066"`,
 * `--color-primary-900`), le composant n'étant utilisé que sur fond clair.
 *
 * Sur fond sombre, `multiply` tendrait vers le noir ; chaque logo repose
 * donc sur une tuile claire (`CHIP_CLASS`), ce qui permet d'appliquer la
 * même recette. `dark` est donc volontairement une copie de `light`, pas un
 * oubli de duplication.
 */
const MONOCHROME_FILTER: Record<BackgroundTone, string> = {
  light: 'mix-blend-multiply group-hover:mix-blend-normal group-focus-visible:mix-blend-normal',
  dark: 'mix-blend-multiply group-hover:mix-blend-normal group-focus-visible:mix-blend-normal',
}

/**
 * Tuile claire portée par chaque logo en tonalité sombre (cf. commentaire de
 * `MONOCHROME_FILTER` ci-dessus)  absente en tonalité claire, le fond de la
 * section suffit déjà. `/90` et non opaque : laisse deviner le fond du
 * bandeau derrière, cohérent avec le reste du design system (`bg-white/95`
 * de la Navbar, `bg-white/25` du reflet de survol des boutons).
 */
const CHIP_CLASS: Record<BackgroundTone, string> = {
  light: '',
  dark: 'rounded-md bg-white/90 px-2 py-1.5 shadow-soft',
}

const marqueeList = ref<HTMLElement | null>(null)

interface DragSession {
  startX: number
  initialTx: number
  halfWidth: number
  duration: number
}

let dragSession: DragSession | null = null

function getTranslateX(el: HTMLElement): number {
  return new DOMMatrix(getComputedStyle(el).transform).m41
}

function startDrag(e: MouseEvent) {
  const el = marqueeList.value
  if (!el || dragSession) return

  const tx = getTranslateX(el)
  const duration = parseFloat(getComputedStyle(el).animationDuration) || 80

  el.style.animation = 'none'
  el.style.transform = `translateX(${tx}px)`

  dragSession = { startX: e.clientX, initialTx: tx, halfWidth: el.scrollWidth / 2, duration }

  window.addEventListener('mousemove', moveDrag)
  window.addEventListener('mouseup', endDrag)
}

function moveDrag(e: MouseEvent) {
  if (!dragSession || !marqueeList.value) return
  e.preventDefault()
  const delta = e.clientX - dragSession.startX
  marqueeList.value.style.transform = `translateX(${dragSession.initialTx + delta}px)`
}

function endDrag() {
  const el = marqueeList.value
  if (!dragSession || !el) return

  const currentTx = getTranslateX(el)
  const absTx = Math.abs(currentTx) % dragSession.halfWidth
  const progress = absTx / dragSession.halfWidth
  const delay = -(progress * dragSession.duration)

  el.style.transform = ''
  el.style.animation = ''
  el.style.animationDelay = `${delay}s`

  dragSession = null
  window.removeEventListener('mousemove', moveDrag)
  window.removeEventListener('mouseup', endDrag)
}

onBeforeUnmount(() => {
  window.removeEventListener('mousemove', moveDrag)
  window.removeEventListener('mouseup', endDrag)
})
</script>

<template>
  <div
    class="group/marquee overflow-hidden motion-reduce:overflow-visible cursor-grab active:cursor-grabbing select-none"
    @mousedown="startDrag"
  >
    <ul
      ref="marqueeList"
      class="flex w-max shrink-0 items-center gap-16 animate-marquee will-change-transform group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-8"
    >
      <li v-for="partner in partners" :key="partner.name" class="shrink-0">
        <a
          :href="partner.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Visiter le site de ${partner.name} (nouvel onglet)`"
          class="group block rounded-md p-1 outline-offset-4 focus-visible:outline-3"
          :class="[FOCUS_RING[tone], CHIP_CLASS[tone]]"
        >
          <div class="flex h-20 w-48 items-center justify-center sm:h-24 sm:w-56">
            <img
              :src="partner.logoUrl"
              :alt="partner.name"
              class="max-h-full max-w-full object-contain grayscale transition-all duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0"
              :class="MONOCHROME_FILTER[tone]"
            />
          </div>
        </a>
      </li>

      <!-- Copie dupliquée, purement visuelle : cf. note de tête de fichier
           sur la mécanique du défilement infini et son retrait de
           l'accessibilité. -->
      <li
        v-for="partner in partners"
        :key="`${partner.name}-clone`"
        aria-hidden="true"
        class="shrink-0 motion-reduce:hidden"
      >
        <a :href="partner.url" tabindex="-1" class="block rounded-md p-1" :class="CHIP_CLASS[tone]">
          <div class="flex h-20 w-48 items-center justify-center sm:h-24 sm:w-56">
            <img
              :src="partner.logoUrl"
              alt=""
              class="max-h-full max-w-full object-contain grayscale"
              :class="MONOCHROME_FILTER[tone]"
            />
          </div>
        </a>
      </li>
    </ul>
  </div>
</template>
