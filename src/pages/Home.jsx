import { Link } from 'react-router-dom'
import Container from '../components/Container.jsx'
import ProfilePhoto from '../components/ProfilePhoto.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'

const buttonBase =
  'inline-block rounded-md border-2 px-5 py-3 font-semibold transition-colors'

export default function Home() {
  usePageTitle('')

  return (
    <>
      <div className="bg-ink text-paper">
        <Container className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-3 font-display text-2xl font-semibold">
              {profile.title}
            </p>
            <p className="mt-5 max-w-prose">
              I'm an IT student at {profile.school} who builds practical,
              user-friendly websites and systems. I enjoy turning a design into
              something that works well on every screen.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className={`${buttonBase} border-paper bg-paper text-ink hover:bg-ink hover:text-paper`}
              >
                See my projects
              </Link>
              <Link
                to="/contact"
                className={`${buttonBase} border-paper text-paper hover:bg-paper hover:text-ink`}
              >
                Contact me
              </Link>
            </div>
          </div>
          <ProfilePhoto />
        </Container>
      </div>

      <Container className="py-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold sm:text-3xl">Recent projects</h2>
          <Link
            to="/projects"
            className="font-semibold underline underline-offset-4 hover:no-underline"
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