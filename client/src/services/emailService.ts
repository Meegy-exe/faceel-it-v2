/**
 * Construction des liens `mailto:` des formulaires publics (V1 sans backend).
 *
 * Le navigateur ouvre la messagerie du visiteur avec un mail pré-rempli : rien
 * ne transite par un service tiers. Limite pratique : au-delà de ~2000
 * caractères, certains navigateurs/clients mail tronquent ou ignorent l'URL,
 * d'où la troncature du champ libre (message, motivation) dans `buildMailto`.
 */

export const CONTACT_EMAIL = 'contact@faceel-it.com'

/** Longueur maximale visée pour l'URL complète, encodage compris. */
const MAX_MAILTO_LENGTH = 1800

const TRUNCATION_MARK = '\n[...]'

function mailtoUrl(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * `buildBody` reçoit le champ libre, éventuellement raccourci. On raccourcit
 * ce champ en priorité : les coordonnées doivent toujours arriver entières.
 */
function buildMailto(
  subject: string,
  freeText: string,
  buildBody: (freeText: string) => string,
): string {
  let text = freeText
  let url = mailtoUrl(subject, buildBody(text))
  while (url.length > MAX_MAILTO_LENGTH && text.length > 0) {
    // Les caractères accentués pèsent 6 caractères une fois encodés : on coupe
    // par paliers plutôt que de calculer l'excédent exact.
    text = text.slice(0, Math.max(0, Math.floor(text.length * 0.85) - 10)).trimEnd()
    url = mailtoUrl(subject, buildBody(text + TRUNCATION_MARK))
  }
  return url
}

function line(label: string, value: string): string {
  return value.trim() ? `${label} : ${value.trim()}\n` : ''
}

export interface ContactMailPayload {
  firstName: string
  lastName: string
  phone: string
  company: string
  email: string
  subject: string
  message: string
}

export function buildContactMailto(p: ContactMailPayload): string {
  return buildMailto(p.subject, p.message, (message) =>
    [
      line('Nom', p.lastName),
      line('Prénom', p.firstName),
      line('Entreprise', p.company),
      line('Email', p.email),
      line('Téléphone', p.phone),
      `\nMessage :\n${message}`,
    ].join(''),
  )
}

export interface ApplicationMailPayload {
  firstName: string
  lastName: string
  email: string
  linkedinUrl: string
  motivation: string
  moreInfo: string
  /** Titre de l'offre visée ; absent pour une candidature spontanée. */
  offerTitle?: string | undefined
  cvFileName: string
}

export function buildApplicationMailto(p: ApplicationMailPayload): string {
  const fullName = `${p.firstName} ${p.lastName}`.trim()
  const subject = p.offerTitle
    ? `[Candidature] ${p.offerTitle}`
    : `[Candidature spontanée] ${fullName}`

  return buildMailto(subject, p.motivation, (motivation) =>
    [
      'IMPORTANT : pensez à joindre votre CV (PDF) en pièce jointe avant d\'envoyer ce mail.\n',
      p.cvFileName ? `(Fichier sélectionné : ${p.cvFileName})\n` : '',
      '\n',
      line('Nom', p.lastName),
      line('Prénom', p.firstName),
      line('Email', p.email),
      line('LinkedIn / portfolio', p.linkedinUrl),
      line('Informations complémentaires', p.moreInfo),
      `\nMotivation :\n${motivation}`,
    ].join(''),
  )
}
