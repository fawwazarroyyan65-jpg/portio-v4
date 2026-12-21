const PHOTO = (id, width = 1100) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const PROFILE = {
  name: 'Muhammad Fawwaz Arrayyan',
  role: 'Junior Web Developer',
  location: 'Bekasi, West Java',
  email: 'your.email@example.com',
  stack: ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'Django', 'Git'],
  introduction:
    'I build considered digital experiences, balancing useful interfaces with thoughtful engineering.',
  availability: 'Open to thoughtful opportunities',
  github: 'https://github.com/your-username',
  linkedin: 'https://www.linkedin.com/in/your-profile',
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
    pos: { x: 470, y: 170 },
    accent: 'sage',
    link: '',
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
    stack: ['HTML', 'CSS', 'JavaScript', 'Python'],
    architecture:
      'A responsive web interface presents topic modules and small interactive examples. Core concepts are introduced with semantic HTML, CSS layouts, and JavaScript interactions, while Python examples demonstrate basic programming logic.',
    image: PHOTO('photo-1498050108023-c5249f4df085'),
    pos: { x: 980, y: 110 },
    accent: 'clay',
    link: 'https://github.com/',
  },
  {
    id: 'weekend-atlas',
    number: '03',
    title: 'Weekend Atlas',
    category: 'Travel planner',
    year: '2024',
    summary:
      'A compact trip-planning board for collecting destinations, organizing day plans, and keeping useful travel details together.',
    stack: ['React', 'JavaScript', 'CSS', 'Local Storage'],
    architecture:
      'A responsive React interface models trips as reusable collections of destinations and daily plans. Local storage preserves drafts between visits, while shared components keep the itinerary easy to extend.',
    image: PHOTO('photo-1488646953014-85cb44e25828'),
    pos: { x: 1450, y: 265 },
    accent: 'blue',
    link: 'https://github.com/',
  },
  {
    id: 'little-habits',
    number: '04',
    title: 'Little Habits',
    category: 'Wellness tracker',
    year: '2024',
    summary:
      'A gentle habit tracker that helps people set small daily goals and review progress without turning routines into a competition.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Django', 'SQLite'],
    architecture:
      'A progressively enhanced front end reads a Django REST API for habits and check-ins. SQLite stores the entries, while the backend summarizes weekly completion data for accessible progress views.',
    image: PHOTO('photo-1506126613408-eca07ce68773'),
    pos: { x: 720, y: 660 },
    accent: 'green',
    link: 'https://github.com/',
  },
  {
    id: 'pocket-ledger',
    number: '05',
    title: 'Pocket Ledger',
    category: 'Personal finance',
    year: '2023',
    summary:
      'A straightforward expense journal for recording everyday spending, sorting purchases, and spotting monthly patterns.',
    stack: ['React', 'JavaScript', 'Django', 'PostgreSQL'],
    architecture:
      'A React interface sends categorized transactions to a Django REST API. PostgreSQL stores transaction and category records, with server-side totals used to build a simple monthly overview.',
    image: PHOTO('photo-1554224155-6726b3ff858f'),
    pos: { x: 1240, y: 720 },
    accent: 'ochre',
    link: 'https://github.com/',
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
    pos: { x: 270, y: 455 },
    tilt: -4,
    exif: { camera: 'Not recorded', lens: 'Not recorded', aperture: 'Not recorded', date: '10 Dec 2026' },
  },
  {
    id: 'open-studio',
    plate: 'P.02',
    title: 'DevFest Jogjakarta',
    caption: 'A moment from DevFest Jogjakarta 2026.',
    image: '/asset/gallery/photo_2026-12-10_13-21-05.jpg',
    ratio: '16 / 9',
    pos: { x: 1030, y: 470 },
    tilt: 3,
    exif: { camera: 'Not recorded', lens: 'Not recorded', aperture: 'Not recorded', date: '10 Dec 2026' },
  },
  {
    id: 'soft-geometry',
    plate: 'P.03',
    title: 'Lines against the sky',
    caption: 'A closer look at the city’s upward geometry.',
    image: '/asset/gallery/photo_2026-12-10_13-21-11.jpg',
    ratio: '9 / 16',
    pos: { x: 1630, y: 550 },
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
    pos: { x: 550, y: 900 },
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
    pos: { x: 1510, y: 900 },
    tilt: -3,
    exif: { camera: 'Not recorded', lens: 'Not recorded', aperture: 'Not recorded', date: '10 Dec 2026' },
  },
]
