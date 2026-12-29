/**
 * Central site and contact configuration.
 * Contains only verified personal and contact details.
 */
export const siteConfig = {
  fullName: 'Vethantha Vel',
  preferredName: 'Ved',
  role: 'Freelance frontend and creative web developer',
  location: 'Tamil Nadu, India',
  availabilityText: 'Available for freelance work',
  navAvailabilityText: 'Available for work',
  siteUrl: '', // e.g. 'https://ved.dev' — used for canonical URL once deployed
  githubUrl: 'https://github.com/rvedant-2007',

  contact: {
    email: 'vethanthavel07@gmail.com',
    instagramHandle: '@v3d.webzzz',
    instagramUrl: 'https://www.instagram.com/v3d.webzzz/',
  },

  /**
   * Optional real portrait placed in `public/images/portrait.webp`.
   * Set to '/images/portrait.webp' once you add your photo.
   */
  portrait: {
    src: '',
    alt: 'Vethantha Vel (Ved), frontend developer based in Tamil Nadu, India',
  },

  education: {
    degree: 'B.E. in Computer Science with Artificial Intelligence and Machine Learning',
    institution: 'PSN College of Engineering and Technology',
  },

  experience: {
    role: 'Developer Intern',
    company: 'Cravent',
    highlight: 'KH International',
  },

  skillsLine: 'React · JavaScript · Tailwind CSS · GSAP · Three.js · Git',
  additionalSkills: ['HTML', 'CSS', 'Python', 'SQL', 'React Three Fiber'],
};
