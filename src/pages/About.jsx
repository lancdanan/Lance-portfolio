import Container from '../components/Container.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { profile, skills } from '../data/profile.js'

export default function About() {
  usePageTitle('About')

  return (
    <Container className="py-12 md:py-16">
      <h1 className="text-4xl font-bold sm:text-5xl">About me</h1>

      <div className="mt-6 max-w-prose space-y-4 text-muted">
        <p>
          I'm {profile.name}, a Bachelor of Science in Information Technology
          student at {profile.school}. I focus on building practical,
          user-friendly systems, with experience in web development, UI/UX
          design, database management, and Cisco networking.
        </p>
        <p>
          Outside of tech, I enjoy unwinding with PC gaming.
        </p>
      </div>

      <h2 className="mt-12 text-2xl font-bold sm:text-3xl">Skills</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {skills.map((skill) => (
          <section
            key={skill.group}
            className="rounded-lg border border-line bg-white p-5"
          >
            <h3 className="text-lg font-bold">{skill.group}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {skill.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md bg-brand/10 px-2.5 py-1 text-sm font-semibold text-brand"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Container>
  )
}
