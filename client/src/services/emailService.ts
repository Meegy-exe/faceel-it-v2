import emailjs from '@emailjs/browser'

/**
 * Envoi des formulaires publics (contact, candidature) via EmailJS.
 *
 * Les clés EmailJS sont publiques par conception (embarquées dans le bundle) :
 * la protection contre l'abus se règle côté tableau de bord EmailJS (liste de
 * domaines autorisés, quota), pas ici.
 */

export class EmailSendError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'EmailSendError'
  }
}

export interface ContactEmailPayload {
  firstName: string
  lastName: string
  email: string
  phone: string
  company: string
  subject: string
  message: string
}

export interface ApplicationEmailPayload {
  firstName: string
  lastName: string
  email: string
  linkedinUrl: string
  motivation: string
  moreInfo: string
  /** Titre de l'offre visée, ou « Candidature spontanée ». */
  position: string
  applicationType: 'offre' | 'spontanee'
  /** Nom du CV seul : EmailJS n'est pas utilisé pour transporter le fichier. */
  cvFileName: string
}

function readConfig() {
  const env = import.meta.env
  const serviceId = env.VITE_EMAILJS_SERVICE_ID
  const publicKey = env.VITE_EMAILJS_PUBLIC_KEY
  return { serviceId, publicKey }
}

async function send(
  templateId: string | undefined,
  params: Record<string, string>,
): Promise<void> {
  const { serviceId, publicKey } = readConfig()

  if (!serviceId || !templateId || !publicKey) {
    // Dev sans clés : on ne bloque pas le travail sur les formulaires.
    if (import.meta.env.DEV) {
      console.warn(
        '[emailService] Clés EmailJS absentes (VITE_EMAILJS_*) : envoi simulé en dev.',
        params,
      )
      return
    }
    throw new EmailSendError("Le service d'envoi n'est pas configuré.")
  }

  try {
    await emailjs.send(serviceId, templateId, params, { publicKey })
  } catch {
    throw new EmailSendError("L'envoi a échoué. Réessayez dans un instant.")
  }
}

export function sendContactEmail(p: ContactEmailPayload): Promise<void> {
  return send(import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID, {
    from_name: `${p.firstName} ${p.lastName}`.trim(),
    first_name: p.firstName,
    last_name: p.lastName,
    reply_to: p.email,
    phone: p.phone,
    company: p.company,
    subject: p.subject,
    message: p.message,
  })
}

export function sendApplicationEmail(p: ApplicationEmailPayload): Promise<void> {
  return send(import.meta.env.VITE_EMAILJS_APPLICATION_TEMPLATE_ID, {
    from_name: `${p.firstName} ${p.lastName}`.trim(),
    first_name: p.firstName,
    last_name: p.lastName,
    reply_to: p.email,
    linkedin_url: p.linkedinUrl,
    position: p.position,
    application_type: p.applicationType,
    motivation: p.motivation,
    more_info: p.moreInfo,
    cv_file_name: p.cvFileName,
  })
}
