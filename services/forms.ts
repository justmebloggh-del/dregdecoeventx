// Sends website enquiries to Formspree, which emails them to the business.
export const FORMSPREE_ENDPOINT: string = 'https://formspree.io/f/xnpvwwwz';

export const SEND_ERROR =
  'Sorry, your message could not be sent. Please try again, or reach us on WhatsApp or by phone on +44 7442 852561.';

/** Resolves only when Formspree has accepted the submission; throws otherwise. */
export async function sendForm(subject: string, fields: object): Promise<void> {
  if (!FORMSPREE_ENDPOINT) throw new Error('FORMSPREE_ENDPOINT is not set');
  const r = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ _subject: subject, ...fields }),
  });
  if (!r.ok) throw new Error(`Formspree responded ${r.status}`);
}
