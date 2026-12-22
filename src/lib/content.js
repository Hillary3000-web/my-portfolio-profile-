// All the words on the page live here, so the components only deal with layout.

export const EMAIL = 'princehillary813@gmail.com'
export const GITHUB = 'https://github.com/Hillary3000-web'
export const LINKEDIN = 'https://linkedin.com/in/chukwuma-hillary-318b09337'

export const SWAP_WORDS = ['APIs', 'backends', 'pipelines', 'real-time apps']

export const BAND_ONE = ['Open to remote roles', 'Based in Port Harcourt, NG', 'Backend engineer', 'Cloud in progress', 'Open to relocation']
export const BAND_TWO = ['Go', 'Node.js', 'NestJS', 'Django', 'PostgreSQL', 'Docker', 'GitHub Actions', 'AWS']

export const STACK = [
  'Go', 'Node.js', 'NestJS', 'Django', 'Postgres', 'Redis', 'Docker', 'CI/CD',
  'AWS', 'Socket.IO', 'React', 'Next.js', 'Supabase', 'Prisma', 'Flask', 'Vercel',
]

export const COUNTS = [
  { to: 1, suffix: '+', label: 'year of production backend work' },
  { to: 4, label: 'projects shipped and live' },
  { to: 58, label: 'integration tests on ProjectSync' },
  { to: 2028, from: 2020, label: 'graduating, B.Tech CS at FUTO' },
]

export const PROJECTS = [
  {
    num: '01',
    title: 'ProjectSync',
    tag: 'Real-time · Collaboration',
    year: '2026',
    desc: 'Kanban boards that update live for the whole team: drag a card and it moves on every teammate’s screen, with presence, comments, assignees and an activity feed. Every route and WebSocket room is access-controlled, card order stays correct under concurrent drags thanks to row-locked Postgres transactions, and 58 integration tests run in CI before anything ships.',
    stack: ['Node.js / Express', 'Socket.IO', 'PostgreSQL / Prisma', 'React 19', 'Docker', 'GitHub Actions CI'],
    image: '/projects/projectsync.jpg',
    live: 'https://code-alpha-project-management-tool-sooty.vercel.app',
    repo: 'https://github.com/Hillary3000-web/CodeAlpha_Project-management-tool',
    flagship: true,
  },
  {
    num: '02',
    title: 'FlowState',
    tag: 'Productivity · PWA',
    year: '2026',
    desc: 'Tasks, daily habits and focus sessions in one app, built end-to-end. A Go API with type-safe SQL (sqlc) on Supabase Postgres, and a React app you can install on your phone. GitHub Actions tests every change, including applying, rolling back and re-applying every database migration on a real Postgres.',
    stack: ['Go / Gin', 'sqlc', 'PostgreSQL', 'React 19', 'PWA', 'GitHub Actions CI'],
    image: '/projects/flowstate.jpg',
    live: 'https://flow-state-liart.vercel.app',
    repo: 'https://github.com/Hillary3000-web/Flow-state',
  },
  {
    num: '03',
    title: 'MediRemit',
    tag: 'Fintech · Healthcare',
    year: '2026',
    desc: 'A cross-border healthcare payment platform I designed and shipped alone in one hackathon weekend. Integrated Interswitch’s payment API, built the Node.js backend and React frontend from scratch, and got it live under deadline pressure.',
    stack: ['Node.js / Express', 'React', 'Supabase', 'Interswitch Checkout API'],
    image: '/projects/mediremit.jpg',
    live: 'https://mediremit-frontend.vercel.app',
  },
  {
    num: '04',
    title: 'Sentiment Analysis',
    tag: 'ML · NLP',
    year: '2026',
    desc: 'Three text classification models compared (Naive Bayes, Logistic Regression and SVM) with a Flask API serving live predictions. Built for a university ML course, but went well beyond what was required. The free demo sleeps when idle, so the first load can take a minute.',
    stack: ['Flask', 'Scikit-learn', 'Python', 'NLP'],
    image: '/projects/sentiment.jpg',
    live: 'https://sentiment-analysis-g0cf.onrender.com',
    repo: 'https://github.com/Hillary3000-web/sentiment-analysis',
  },
]

export const EXTRAS = [
  { title: 'UniHub', desc: 'Student results portal for FUTO (in development)' },
  { title: 'Sudoku Solver', desc: 'Django + OpenCV / Tesseract (in development)' },
  { title: 'JungleTrack', desc: 'Django guide on Gumroad', href: 'https://hillarydev.gumroad.com' },
]

export const PIPELINE = [
  { name: 'GitHub', detail: 'The source of truth. Every change is a commit with a diff I can review and roll back.', done: true },
  { name: 'GitHub Actions', detail: 'CI builds the site and audits its dependencies on every push. Nothing ships unless it passes.', done: true },
  { name: 'Vercel', detail: 'Deploys main automatically and serves the static build from a global CDN over HTTPS.', done: true },
  { name: 'AWS', detail: 'Next: the same static build on S3 + CloudFront, as hands-on SAA-C03 practice.', done: false },
]
