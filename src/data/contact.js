/**
 * Contact details. Only fill in links you've verified and are happy to make public.
 * `null` shows a TBD marker; set `show: false` to hide a link entirely (e.g. no Behance).
 */
export const contact = {
  email: 'shaamilshaan7@gmail.com',

  // Shown as a tap-to-call link plus a WhatsApp shortcut. null = hidden.
  phone: '+91 90723 74704',

  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/shaamilshan/', show: true, tone: 'sky' },
    { label: 'GitHub', url: null, show: false, tone: 'mint' }, // hidden — contains company code
    { label: 'Behance', url: null, show: false, tone: 'blush' }, // hidden — the portfolio covers it
  ],

  // Path to the CV in /public, e.g. '/Shamil-CV.pdf'. null = hidden until ready.
  cv: '/Shamil-VK-CV.pdf',

  location: 'Calicut, Kerala, India',
}
