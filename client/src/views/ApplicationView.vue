<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { buildApplicationMailto } from '@/services/emailService'
import { useSeo } from '@/composables/useSeo'
import { OFFERS } from '@/data/jobOffers'
import TheFooter from '@/components/layout/TheFooter.vue'
import PrivacyNoticeModal from '@/components/ui/PrivacyNoticeModal.vue'

const route = useRoute()

/** Route `candidature-spontanee` : pas de `:id`, donc aucune offre à afficher. */
const isSpontaneous = computed(() => !route.params.id)

const offer = computed(() =>
  isSpontaneous.value
    ? undefined
    : (OFFERS.find((o) => String(o.id) === String(route.params.id)) ?? OFFERS[0]!),
)

useSeo({
  title: computed(() =>
    isSpontaneous.value
      ? 'Candidature spontanée - ESN Faceel-IT à Wasquehal'
      : `Postuler - ${offer.value!.title} - Faceel-IT Wasquehal`,
  ),
  description:
    'Déposez votre candidature chez Faceel-IT, ESN à Wasquehal, dans la métropole lilloise, en quelques minutes. CV, lettre de motivation et coordonnées - nous reviendrons vers vous rapidement.',
})

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const linkedinUrl = ref('')
const motivation = ref('')
const moreInfo = ref('')
/* V1 mailto: un lien mailto ne peut pas joindre un fichier. Upload masque
 * (markup, refs et handlers conservés) et CV joint à la main par le candidat.
 * TODO : passer à true au branchement du back-end (upload réel). */
const isCvUploadEnabled = false
const cvFile = ref<File | null>(null)
const cvDragOver = ref(false)
const certifiesCdi = ref(false)
const certifiesLocation = ref(false)
const privacyAccepted = ref(false)
const isPrivacyModalOpen = ref(false)
const submitted = ref(false)
const mailtoHref = ref('')

function openPrivacyModal() {
  isPrivacyModalOpen.value = true
}

/** Ville de l'offre → case à cocher de résidence obligatoire. Pas de ville
 *  reconnue (ex. candidature spontanée, offre remote) : pas de case. */
const requiredCity = computed<'Lille' | 'Lyon' | null>(() => {
  const location = offer.value?.location
  if (!location) return null
  if (location.includes('Lille')) return 'Lille'
  if (location.includes('Lyon')) return 'Lyon'
  return null
})

function onCvFileInput(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file && file.type === 'application/pdf') cvFile.value = file
}

function onCvDrop(e: DragEvent) {
  cvDragOver.value = false
  const file = e.dataTransfer?.files[0]
  if (file && file.type === 'application/pdf') cvFile.value = file
}

/* Le lien LinkedIn finit dans le corps du mail : on n'accepte que https://
 * (refus de javascript:, data:, http:). Champ facultatif, donc vide = valide. */
const isLinkedinValid = computed(() => {
  const value = linkedinUrl.value.trim()
  if (!value) return true
  try {
    return new URL(value).protocol === 'https:'
  } catch {
    return false
  }
})

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const isFormValid = computed(() => {
  if (!firstName.value.trim()) return false
  if (!lastName.value.trim()) return false
  if (!EMAIL_PATTERN.test(email.value.trim())) return false
  if (!isLinkedinValid.value) return false
  if (!motivation.value.trim()) return false
  if (!moreInfo.value.trim()) return false
  if (isCvUploadEnabled && !cvFile.value) return false
  if (!certifiesCdi.value) return false
  if (!privacyAccepted.value) return false
  if (requiredCity.value && !certifiesLocation.value) return false
  return true
})

function handleSubmit() {
  if (!isFormValid.value) return
  mailtoHref.value = buildApplicationMailto({
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    linkedinUrl: linkedinUrl.value,
    motivation: motivation.value,
    moreInfo: moreInfo.value,
    offerTitle: isSpontaneous.value ? undefined : offer.value?.title,
    cvFileName: cvFile.value?.name ?? '',
  })
  submitted.value = true
  window.location.href = mailtoHref.value
}
</script>

<template>
  <!-- Pas de <main> ici : App.vue le fournit déjà. Défilement naturel de la
       page (hauteur figée + scroll interne retirés : ils coupaient le formulaire
       en 1366x768). Le footer reste intégré ici car cette route n'est pas dans `LOCAL_SNAP_FOOTER_ROUTES` (chemin dynamique
       `/offres/:id/postuler`, pas compatible avec le `Set` de chemins exacts
       d'App.vue) - exclue via les noms de route à la place, cf. App.vue. -->
  <div
    class="flex flex-col h-auto min-h-screen w-full overflow-x-hidden overflow-y-visible snap-none scroll-smooth lg:block"
  >
    <div
      class="flex-1 h-auto min-h-dvh w-full shrink-0 snap-none flex flex-col pt-0 lg:flex-row"
    >
      <!-- Colonne gauche : résumé de l'offre (ou message spontané) -->
      <div
        data-theme="dark"
        class="w-full lg:w-1/2 bg-gradient-to-b from-[#000066] via-[#000066] via-65% to-blue-800 text-white px-8 pt-24 pb-10 md:px-12 md:pt-28 md:pb-12 lg:px-12 lg:pt-32 lg:pb-16 flex flex-col justify-center"
      >
        <template v-if="isSpontaneous">
          <RouterLink
            :to="{ name: 'offres' }"
            class="mb-10 inline-flex items-center gap-2 text-sm font-medium text-white transition-all hover:text-gray-200 hover:underline self-start"
          >
            <svg
              class="h-4 w-4"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <path d="M10 3L5 8l5 5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            Retour aux offres
          </RouterLink>

          <p class="text-xs font-semibold uppercase tracking-widest text-blue-300 mb-3">
            Candidature spontanée
          </p>

          <h1 class="font-display text-3xl font-bold text-white leading-tight mb-6 lg:text-4xl">
            Un profil, pas encore une offre ? Rejoignez notre ESN à Wasquehal
          </h1>

          <p class="text-base leading-relaxed text-white/75">
            Aucune de nos offres actuelles ne correspond à votre profil ? Envoyez-nous votre
            candidature : nous la gardons en tête pour nos prochains recrutements.
          </p>
        </template>

        <template v-else>
          <RouterLink
            :to="{ name: 'offre-detail', params: { id: offer!.id } }"
            class="mb-10 inline-flex items-center gap-2 text-sm font-medium text-white transition-all hover:text-gray-200 hover:underline self-start"
          >
            <svg
              class="h-4 w-4"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <path d="M10 3L5 8l5 5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            Retour à l'offre
          </RouterLink>

          <p class="text-xs font-semibold uppercase tracking-widest text-blue-300 mb-3">
            Candidature pour
          </p>

          <h1 class="font-display text-3xl font-bold text-white leading-tight mb-6 lg:text-4xl">
            {{ offer!.title }}<span class="sr-only"> - ESN à Wasquehal</span>
          </h1>

          <div class="flex flex-wrap gap-2 mb-8">
            <span
              class="rounded-full border-none pr-3 pl-0 py-1 text-sm font-semibold text-accent-400"
            >
              {{ offer!.category }}
            </span>
            <span
              class="inline-flex items-center gap-1.5 rounded-full border-none px-3 py-1 text-sm font-semibold text-accent-400"
            >
              <svg
                class="h-3.5 w-3.5 shrink-0"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fill-rule="evenodd"
                  d="M8 1.5A4.5 4.5 0 003.5 6c0 2.9 3.23 6.77 4.5 8.25C9.27 12.77 12.5 8.9 12.5 6A4.5 4.5 0 008 1.5zm0 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"
                  clip-rule="evenodd"
                />
              </svg>
              {{ offer!.location }}
            </span>
            <span class="rounded-full border-none px-3 py-1 text-sm font-semibold text-accent-400">
              {{ offer!.contract }}
            </span>
            <span class="rounded-full border-none px-3 py-1 text-sm font-semibold text-accent-400">
              {{ offer!.level }}
            </span>
          </div>

          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-blue-300 mb-4">
              Prérequis
            </p>
            <ul class="space-y-3">
              <li v-for="point in offer!.profil" :key="point" class="flex items-start gap-3">
                <span
                  class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#12D80A]"
                  aria-hidden="true"
                />
                <span class="text-sm leading-relaxed text-white/80">{{ point }}</span>
              </li>
            </ul>
          </div>
        </template>
      </div>

      <!-- Colonne droite : formulaire -->
      <div
        data-theme="light"
        class="w-full lg:w-1/2 max-h-none overflow-y-visible bg-white px-8 pt-10 pb-16 md:px-12 md:pb-20 lg:px-12 lg:pt-24 lg:pb-8 flex flex-col justify-center"
      >
        <div
          v-if="submitted"
          class="rounded-2xl border border-green-200 bg-green-50 p-8 text-center"
        >
          <svg
            class="mx-auto mb-4 size-12 text-green-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h2 class="text-xl font-bold text-green-800">Votre messagerie va s'ouvrir</h2>
          <p class="mt-2 text-sm text-green-700">
            Le mail de candidature est pré-rempli. Pensez à joindre votre CV (PDF) en pièce
            jointe avant de l'envoyer depuis votre messagerie.
          </p>
          <p class="mt-2 text-sm text-green-700">
            Rien ne s'ouvre ?
            <a :href="mailtoHref" class="font-semibold underline">Cliquez ici pour ouvrir le mail</a>.
          </p>
          <RouterLink
            :to="
              isSpontaneous
                ? { name: 'offres' }
                : { name: 'offre-detail', params: { id: offer!.id } }
            "
            class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#000066] hover:underline"
          >
            {{ isSpontaneous ? 'Voir nos offres' : "Retour à l'offre" }}
          </RouterLink>
        </div>

        <template v-else>
          <h2 class="text-2xl font-bold text-[#000066] mb-4 lg:mb-2">
            {{ isSpontaneous ? 'Candidature spontanée' : 'Postuler à cette offre' }}
          </h2>

          <form class="space-y-3 lg:space-y-2" novalidate @submit.prevent="handleSubmit">
            <div class="grid gap-4 sm:grid-cols-2 lg:gap-3">
              <div>
                <label for="firstName" class="mb-1.5 block text-sm lg:mb-1 font-medium text-primary-900">
                  Prénom <span class="text-red-500">*</span>
                </label>
                <input
                  id="firstName"
                  v-model="firstName"
                  maxlength="80"
                  type="text"
                  autocomplete="given-name"
                  required
                  class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm lg:py-1.5 text-primary-900 outline-none transition-shadow focus:border-transparent focus:ring-2 focus:ring-[#000066]"
                />
              </div>
              <div>
                <label for="lastName" class="mb-1.5 block text-sm lg:mb-1 font-medium text-primary-900">
                  Nom <span class="text-red-500">*</span>
                </label>
                <input
                  id="lastName"
                  v-model="lastName"
                  maxlength="80"
                  type="text"
                  autocomplete="family-name"
                  required
                  class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm lg:py-1.5 text-primary-900 outline-none transition-shadow focus:border-transparent focus:ring-2 focus:ring-[#000066]"
                />
              </div>
            </div>

            <div>
              <label for="email" class="mb-1.5 block text-sm lg:mb-1 font-medium text-primary-900">
                Email <span class="text-red-500">*</span>
              </label>
              <input
                id="email"
                v-model="email"
                maxlength="254"
                type="email"
                autocomplete="email"
                required
                class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm lg:py-1.5 text-primary-900 outline-none transition-shadow focus:border-transparent focus:ring-2 focus:ring-[#000066]"
              />
            </div>

            <div>
              <label for="linkedinUrl" class="mb-1.5 block text-sm lg:mb-1 font-medium text-primary-900">
                Profil LinkedIn
              </label>
              <input
                id="linkedinUrl"
                v-model="linkedinUrl"
                maxlength="200"
                pattern="https://.*"
                type="url"
                autocomplete="url"
                placeholder="https://www.linkedin.com/in/votre-profil"
                class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm lg:py-1.5 text-primary-900 outline-none transition-shadow focus:border-transparent focus:ring-2 focus:ring-[#000066]"
              />
              <p v-if="!isLinkedinValid" role="alert" class="mt-1 text-xs text-red-700">
                Le lien doit commencer par https://
              </p>
            </div>

            <div>
              <label for="motivation" class="mb-1.5 block text-sm lg:mb-1 font-medium text-primary-900">
                Parlez nous de vous <span class="text-red-500">*</span>
              </label>
              <textarea
                id="motivation"
                v-model="motivation"
                maxlength="1500"
                rows="2"
                required
                class="w-full resize-none rounded-lg border border-gray-200 px-4 py-2.5 text-sm lg:py-1.5 text-primary-900 outline-none transition-shadow focus:border-transparent focus:ring-2 focus:ring-[#000066]"
              />
            </div>

            <div>
              <label for="moreInfo" class="mb-1.5 block text-sm lg:mb-1 font-medium text-primary-900">
                Que voudriez-vous savoir de plus ? <span class="text-red-500">*</span>
              </label>
              <textarea
                id="moreInfo"
                v-model="moreInfo"
                maxlength="1000"
                rows="2"
                required
                class="w-full resize-none rounded-lg border border-gray-200 px-4 py-2.5 text-sm lg:py-1.5 text-primary-900 outline-none transition-shadow focus:border-transparent focus:ring-2 focus:ring-[#000066]"
              />
            </div>

            <div v-if="isCvUploadEnabled">
              <p class="mb-1.5 text-sm font-medium text-primary-900">
                CV <span class="text-red-500">*</span>
              </p>
              <label
                for="cvFile"
                class="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-dashed border-gray-300 px-4 py-3 text-left lg:py-1.5 transition-colors"
                :class="
                  cvDragOver
                    ? 'border-[#000066] bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                "
                @dragover.prevent="cvDragOver = true"
                @dragleave="cvDragOver = false"
                @drop.prevent="onCvDrop"
              >
                <svg
                  class="size-6 shrink-0 text-gray-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  aria-hidden="true"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                  />
                </svg>
                <span class="flex flex-col">
                  <span v-if="cvFile" class="text-sm font-medium text-[#000066]">{{
                    cvFile.name
                  }}</span>
                  <span v-else class="text-sm text-gray-500">
                    <span class="block font-semibold text-[#000066] md:hidden"
                      >Ajouter votre CV</span
                    >
                    <span class="hidden md:inline">
                      Glissez votre CV ici ou
                      <span class="font-semibold text-[#000066]">parcourir</span>
                    </span>
                  </span>
                  <span class="hidden text-xs text-gray-400 md:block">Format PDF uniquement</span>
                </span>
                <input
                  id="cvFile"
                  type="file"
                  accept=".pdf"
                  class="sr-only"
                  required
                  @change="onCvFileInput"
                />
              </label>
            </div>

            <div class="space-y-2 border-t border-gray-100 pt-3 lg:space-y-1 lg:pt-2">
              <label
                v-if="requiredCity"
                class="flex cursor-pointer items-start gap-3 text-sm text-primary-900"
              >
                <input
                  v-model="certifiesLocation"
                  type="checkbox"
                  required
                  class="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#000066]"
                />
                Je certifie habiter à {{ requiredCity }} ou être prêt à emménager à
                {{ requiredCity }}
                <span class="text-red-500">*</span>
              </label>

              <label class="flex cursor-pointer items-start gap-3 text-sm text-primary-900">
                <input
                  v-model="certifiesCdi"
                  type="checkbox"
                  required
                  class="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#000066]"
                />
                Je certifie rechercher un CDI
                <span class="text-red-500">*</span>
              </label>

              <label class="flex cursor-pointer items-start gap-3 text-sm text-primary-900">
                <input
                  v-model="privacyAccepted"
                  type="checkbox"
                  required
                  class="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#000066]"
                />
                <!-- texte rgpd en un seul bloc : evite la casse en flex items -->
                <span>
                  Vous déclarez avoir lu et accepté
                  <button
                    type="button"
                    class="font-bold text-blue-600 underline transition-colors hover:text-blue-800"
                    @click.prevent.stop="openPrivacyModal"
                  >
                    l'avis de confidentialité
                  </button>
                  de Faceel IT.
                  <span class="text-red-500">*</span>
                </span>
              </label>
            </div>

            <p
              v-if="!isCvUploadEnabled"
              class="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm lg:p-2.5 lg:text-xs text-primary-900"
            >
              Au clic, votre messagerie s'ouvrira avec un mail pré-rempli. Pensez à joindre votre
              CV en PDF directement dans cet email avant de l'envoyer.
            </p>

            <button
              type="submit"
              :disabled="!isFormValid"
              class="w-full rounded-xl bg-[#12D80A] px-6 py-4 text-base font-semibold lg:py-2.5 text-gray-900 transition-colors hover:bg-[#0fc009] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12D80A] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#12D80A]"
            >
              Envoyer ma candidature
            </button>
          </form>
        </template>
      </div>
    </div>

    <section
      class="h-auto shrink-0 w-full snap-none flex flex-col justify-end bg-[#000066] "
    >
      <TheFooter />
    </section>
  </div>

  <PrivacyNoticeModal :is-open="isPrivacyModalOpen" @close="isPrivacyModalOpen = false" />
</template>
