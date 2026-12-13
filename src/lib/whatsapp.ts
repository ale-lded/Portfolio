import { BUSINESS } from './business'

/** The WhatsApp number (business.ts), digits only as wa.me wants it.
 *  It is never written out on the page, only used in the link. */
const WHATSAPP = BUSINESS.phone.replace(/\D/g, '')

/** The WhatsApp chat, opening with a first message in the page's language */
export const whatsappFor = (message: string) => WHATSAPP && `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`
