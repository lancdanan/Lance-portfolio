import Container from '../components/Container.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { projects } from '../data/projects.js'

export default function Projects() {
  usePageTitle('Projects')

  return (
    <Container className="py-12 md:py-16">
      <h1 className="text-4xl font-bold sm:text-5xl">Projects</h1>
      <p className="mt-4 max-w-prose text-muted">
        Systems I built for my IT courses at Gordon College.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Container>
  )
}
