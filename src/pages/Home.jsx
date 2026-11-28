import { Link } from 'react-router-dom'
import Container from '../components/Container.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'

const buttonBase =
  'inline-block rounded-md px-5 py-3 font-semibold transition-colors'

function NetworkArt() {
  return (
    <svg
      viewBox="0 0 400 320"
      aria-hidden="true"
      className="mx-auto w-full max-w-sm text-brand"
    >
      <g stroke="currentColor" strokeWidth="2" opacity="0.35" fill="none">
        <path d="M60 80 L190 150 L330 70" />
        <path d="M190 150 L120 260" />
        <path d="M190 150 L310 250" />
        <path d="M60 80 L120 260" />
        <path d="M330 70 L310 250" />
      </g>
      <g fill="currentColor">
        <circle cx="60" cy="80" r="12" />
        <circle cx="330" cy="70" r="12" />
        <circle cx="120" cy="260" r="12" />
        <circle cx="310" cy="250" r="12" />
      </g>
      <circle cx="190" cy="150" r="26" className="fill-accent" />
      <circle cx="190" cy="150" r="10" fill="#f5f7fa" />
    </svg>
  )
}

export default function Home() {
  usePageTitle('')

  return (
    <>
      <Container className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-display text-2xl font-semibold text-brand">
            {profile.title}
          </p>
          <p className="mt-5 max-w-prose text-muted">
            I'm an IT student at {profile.school} who builds practical,
            user-friendly websites and systems. I enjoy turning a design into
            something that works well on every screen.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/projects"
              className={`${buttonBase} bg-brand text-white hover:bg-brand-dark`}
            >
              See my projects
            </Link>
            <Link
              to="/contact"
              className={`${buttonBase} border border-brand text-brand hover:bg-brand/10`}
            >
              Contact me
            </Link>
          </div>
        </div>
        <NetworkArt />
      </Container>

      <Container className="py-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold sm:text-3xl">Recent projects</h2>
          <Link
            to="/projects"
            className="font-semibold text-brand underline-offset-4 hover:underline"
          >
            All projects
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </>
  )
}
