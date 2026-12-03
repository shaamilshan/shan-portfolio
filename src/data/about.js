/**
 * About section content.
 * Text in [square brackets] renders as a visible draft marker — remove once verified.
 */
export const about = {
  // Path to a photo in /public, e.g. '/shamil.jpg'. null = placeholder polaroid.
  portrait: '/shamil.jpg',
  // Which part of the photo stays in frame when it's cropped to the polaroid (CSS object-position)
  portraitPosition: '65% 40%',
  portraitCaption: 'that’s me!',

  lead: 'I’m a designer with an interest in technology and how people interact with digital products.',

  paragraphs: [
    'In 2024 I co-founded Zenorix, a web and software studio building custom, flexible solutions for everyone. I lead UI/UX design, front-end development and project management there, turning ideas and client requirements into websites and digital products.',
    'I enjoy the whole process: shaping an idea, designing the experience, and helping bring it to life through code. I’m especially interested in UI/UX, digital products, web design and frontend implementation.',
  ],

  // Grouped skills. Keep each list short and honest — only what you'd be comfortable being asked about.
  skills: [
    {
      group: 'UI/UX',
      tone: 'blush',
      items: ['Figma', 'Wireframing', 'Prototyping', 'User flows', 'Design systems', 'Responsive UI', 'Dashboards'],
    },
    {
      group: 'Design',
      tone: 'sun',
      items: ['Photoshop', 'Illustrator', 'Canva'],
    },
    {
      group: 'Front-end',
      tone: 'sky',
      items: ['HTML & CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap'],
    },
    {
      group: 'Back-end',
      tone: 'mint',
      items: ['Node.js', 'Express', 'MongoDB', 'Firebase'],
    },
    {
      group: 'Platforms',
      tone: 'sky',
      items: ['Shopify', 'WordPress', 'Webflow', 'Git & GitHub'],
    },
    {
      group: 'Languages',
      tone: 'sun',
      items: ['Malayalam (native)', 'English (IELTS 7.5)', 'Hindi'],
    },
  ],
  // Shown under the skills until the lists are confirmed. Set to null to hide.
  skillsNote: null,
}
