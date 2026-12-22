const PHOTO = (id, width = 1100) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const PROFILE = {
  name: 'Muhammad Fawwaz Arrayyan',
  role: 'Junior Web Developer',
  location: 'Bekasi, West Java',
  email: 'fawwazarrayyan65@gmail.com',
  stack: [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Python',
    'Django',
    'PostgreSQL',
    'Tailwind CSS',
    'Bootstrap',
    'Git',
  ],
  introduction:
    'I build considered digital experiences, balancing useful interfaces with thoughtful engineering.',
  availability: 'Open to thoughtful opportunities',
  github: 'https://github.com/fawwazarroyyan65-jpg',
  linkedin: 'https://www.linkedin.com/in/fawwaz-arrayyan-739944391/',
}

export const PROJECTS = [
  {
    id: 'english-project',
    number: '01',
    title: 'English Project',
    category: 'English learning platform',
    year: '2025',
    summary:
      'A friendly place to practice English vocabulary, review grammar, and build confidence through short interactive exercises.',
    stack: ['React', 'JavaScript', 'CSS', 'Django'],
    architecture:
      'A React learning interface organizes lessons, quizzes, and progress into reusable components. A Django REST API can manage learning content and user progress, with clear separation between the client and service layer.',
    image: PHOTO('photo-1456513080510-7bf3a84b82f8'),
    pos: { x: 420, y: 140 },
    accent: 'sage',
    link: 'https://drive.google.com/drive/folders/1lib5vy6Lc_UuTLPjcmZ5I3zQD2zmGOLv?usp=sharing',
    linkLabel: 'English Project link',
  },
  {
    id: 'informatika',
    number: '02',
    title: 'Informatika',
    category: 'IT learning resource',
    year: '2025',
    summary:
      'An introductory informatics learning project for exploring computer fundamentals, basic programming concepts, and practical digital skills.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Python', 'React', 'Django', 'PostgreSQL', 'Tailwind CSS'],
    architecture:
      'A responsive web interface presents topic modules and small interactive examples. Core concepts are introduced with semantic HTML, CSS layouts, and JavaScript interactions, while Python examples demonstrate basic programming logic.',
    image: PHOTO('photo-1498050108023-c5249f4df085'),
    pos: { x: 960, y: 110 },
    accent: 'clay',
    link: 'https://github.com/fawwazarroyyan65-jpg?tab=repositories',
  },
  {
    id: 'studytrack',
    number: '03',
    title: 'StudyTrack Planner',
    category: 'Study planner',
    year: '2026',
    summary:
      'A web-based study planner for tracking school assignments, visualizing completion progress, and highlighting urgent tasks with a priority filter.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Chart.js', 'localStorage'],
    architecture:
      'Task state is managed centrally in App.jsx synced with localStorage, then passed via props to Dashboard, Explore, and Manage pages. Includes a custom priority marking feature and sample task fetching from JSONPlaceholder API.',
    image: '/studytrack.jpeg',
    pos: { x: 1480, y: 180 },
    accent: 'blue',
    link: 'https://studytrack-three-gamma.vercel.app/',
  },
  {
    id: 'tasmi-juz-28',
    number: '04',
    title: "Tasmi' Qur'an Juz 28",
    category: 'Religious milestone',
    year: '2026',
    summary:
      'A dedicated memorization milestone of reciting the entirety of Juz 28 (from Surah Al-Mujadilah to Surah At-Tahrim) in a single sitting without looking at the mushaf.',
    stack: ['Memorization', 'Murajaah', 'Tajweed', 'Discipline'],
    architecture:
      'Prepared through structured daily murajaah, tajweed refinement, and gradual section-by-section testing before completing the full continuous recitation of Juz 28.',
    image: '/quran.jpeg',
    pos: { x: 1140, y: 660 },
    accent: 'ochre',
    link: '',
  },
]

export const GALLERY = [
  {
    id: 'morning-light',
    plate: 'P.01',
    title: 'Trail companions',
    caption: 'A day on the trail with good company.',
    image: '/asset/gallery/photo_2026-12-10_13-19-48.jpg',
    ratio: '9 / 16',
    pos: { x: 220, y: 470 },
    tilt: -3,
    exif: { camera: 'Not recorded', lens: 'Not recorded', aperture: 'Not recorded', date: '10 Dec 2026' },
  },
  {
    id: 'open-studio',
    plate: 'P.02',
    title: 'DevFest Jogjakarta',
    caption: 'A moment from DevFest Jogjakarta 2026.',
    image: '/asset/gallery/photo_2026-12-10_13-21-05.jpg',
    ratio: '16 / 9',
    pos: { x: 640, y: 560 },
    tilt: 2,
    exif: { camera: 'Not recorded', lens: 'Not recorded', aperture: 'Not recorded', date: '10 Dec 2026' },
  },
  {
    id: 'soft-geometry',
    plate: 'P.03',
    title: 'Lines against the sky',
    caption: 'A closer look at the city’s upward geometry.',
    image: '/asset/gallery/photo_2026-12-10_13-21-11.jpg',
    ratio: '9 / 16',
    pos: { x: 1620, y: 560 },
    tilt: -2,
    exif: { camera: 'Not recorded', lens: 'Not recorded', aperture: 'Not recorded', date: '10 Dec 2026' },
  },
  {
    id: 'green-hours',
    plate: 'P.04',
    title: 'City facade',
    caption: 'Architecture seen on an ordinary city walk.',
    image: '/asset/gallery/photo_2026-12-10_13-21-30.jpg',
    ratio: '9 / 16',
    pos: { x: 460, y: 920 },
    tilt: 2,
    exif: { camera: 'Not recorded', lens: 'Not recorded', aperture: 'Not recorded', date: '10 Dec 2026' },
  },
  {
    id: 'last-train',
    plate: 'P.05',
    title: 'Yogyakarta arrival',
    caption: 'A familiar arrival at the Yogyakarta station.',
    image: '/asset/gallery/photo_2026-12-10_13-21-38.jpg',
    ratio: '9 / 16',
    pos: { x: 1460, y: 920 },
    tilt: -3,
    exif: { camera: 'Not recorded', lens: 'Not recorded', aperture: 'Not recorded', date: '10 Dec 2026' },
  },
]