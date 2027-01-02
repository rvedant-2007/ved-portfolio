/**
 * --------------------------------------------------------------------------
 * Portfolio Work Content (Easy to Edit)
 * --------------------------------------------------------------------------
 * All thumbnail images live in:
 * `public/images/work-thumbnails/`
 *
 * - `allWorks`: Every project shown on the `/work` page.
 * - `featuredWork`: Exactly 4 featured projects shown on the main Home page.
 *   (Derived automatically from items where `featured: true`, capped at 4.)
 */

export const allWorks = [
  {
    id: 'forma',
    number: '01',
    title: 'Forma',
    role: 'Web Design & Frontend Concept',
    category: 'Interior design / Editorial concept',
    filterTag: 'Concept',
    conceptLabel: 'Personal concept',
    year: '2026',
    featured: true,
    description:
      'A calm, architectural interior design concept exploring spatial typography, clean layout rhythm, and thoughtful visual storytelling for living spaces.',
    highlights: ['Editorial layout', 'Warm palette', 'Responsive UI'],
    liveUrl: 'https://forma-interior-concept.vercel.app/',
    githubUrl: '',
    image: '/images/work-thumbnails/forma.jpg',
    alt: 'Forma interior design concept website thumbnail showing warm living room interior and Spaces that feel like you headline',
    aspect: '16/10',
    accentBg: '#EDE4D7',
  },
  {
    id: 'redbull',
    number: '02',
    title: 'Red Bull',
    role: 'Creative Frontend Developer',
    category: 'Creative development / 3D product experience',
    filterTag: '3D & Motion',
    conceptLabel: 'Unofficial concept',
    year: '2025',
    featured: true,
    description:
      'An unofficial Red Bull concept website exploring interactive product presentation, lightweight 3D elements, and scroll-driven storytelling.',
    highlights: ['Scroll storytelling', '3D elements', 'GSAP motion'],
    liveUrl: 'https://ved-redbull.vercel.app',
    githubUrl: 'https://github.com/rvedant-2007/redbull-concept',
    image: '/images/work-thumbnails/redbull.jpg',
    alt: 'Red Bull Defy Gravity unofficial concept website thumbnail',
    aspect: '16/10',
    accentBg: '#E6EAEF',
  },
  {
    id: 'sapteaya',
    number: '03',
    title: 'சாப் TEA யா?',
    role: 'Branding & Landing Page',
    category: 'Branding / Creative landing page',
    filterTag: 'Branding',
    conceptLabel: 'Personal concept',
    year: '2025',
    featured: true,
    description:
      'A fictional Tamil tea shop website that turns an everyday cup of tea into a playful, visually engaging digital experience.',
    highlights: ['Tamil typography', 'Brand voice', 'Interactive menu'],
    liveUrl: 'https://ved-sapteaya.vercel.app',
    githubUrl: 'https://github.com/rvedant-2007/sapteaya',
    image: '/images/work-thumbnails/sapteaya.jpg',
    alt: 'சாப் TEA யா? fictional Tamil tea shop website thumbnail',
    aspect: '16/10',
    accentBg: '#F1E5D8',
  },
  {
    id: 'goofygen',
    number: '04',
    title: 'GoofyGen',
    role: 'UI & Creative Development',
    category: 'Creative concept / Interactive website',
    filterTag: 'Concept',
    conceptLabel: 'Personal concept',
    year: '2025',
    featured: true,
    description:
      'A personality-driven creative website exploring expressive typography, bold visual identity, and crisp interactive web design.',
    highlights: ['Expressive type', 'Playful identity', 'Smooth micro-interactions'],
    liveUrl: 'https://ved-goofygenchess.vercel.app',
    githubUrl: 'https://github.com/rvedant-2007/goofygenchess-website',
    image: '/images/work-thumbnails/goofygen.jpg',
    alt: 'GoofyGen creative concept website thumbnail featuring Suthershun Asokan',
    aspect: '16/10',
    accentBg: '#EAE4EE',
  },
  {
    id: 'drdoom',
    number: '05',
    title: 'Doctor Doom',
    role: 'Creative Frontend Developer',
    category: 'Fictional campaign / Creative development',
    filterTag: '3D & Motion',
    conceptLabel: 'Unofficial concept',
    year: '2025',
    featured: false,
    description:
      'A fictional election campaign website for Doctor Doom, combining character-driven storytelling with a bold visual identity and interactive design.',
    highlights: ['Campaign storytelling', 'Bold visuals', 'Custom motion'],
    liveUrl: 'https://ved-victor-doom.vercel.app',
    githubUrl: 'https://github.com/rvedant-2007/drdoom-website',
    image: '/images/work-thumbnails/drdoom.jpg',
    alt: 'Doctor Doom Make Earth Doom again fictional campaign website thumbnail',
    aspect: '16/10',
    accentBg: '#E4E9E3',
  },
];

/**
 * Only the first 4 featured works are displayed on the main Home page.
 */
export const featuredWork = allWorks.filter((item) => item.featured).slice(0, 4);

/**
 * Filter categories available on the Work page.
 */
export const workFilters = ['All', 'Concept', '3D & Motion', 'Branding'];
