// How the phone is shown on the page
const CLINIC_PHONE_DISPLAY = "298 457-9945"

// For the "tap to call" link: international format with +
// (landline: +54 + area code + number | mobile: +54 9 + area code + number)
const CLINIC_PHONE_TEL = "+5492984579945"

// For WhatsApp: international format, digits only (no +, no 0, no 15)
// Argentine mobile: 54 + 9 + area code + number
const CLINIC_WHATSAPP_NUMBER = "5492984579945"

const WHATSAPP_MESSAGE = "Hola, quisiera agendar un turno en Espacio Mujer."

const CLINIC_WHATSAPP_URL = `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export { CLINIC_PHONE_DISPLAY, CLINIC_PHONE_TEL, CLINIC_WHATSAPP_URL }