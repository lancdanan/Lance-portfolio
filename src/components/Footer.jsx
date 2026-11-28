import Container from './Container.jsx'
import { profile } from '../data/profile.js'

const linkClass = 'font-semibold underline underline-offset-4 hover:no-underline'

export default function Footer() {
  return (
    <footer className="mt-16 bg-ink text-paper">
      <Container className="flex flex-col gap-3 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. Built with React and
          Tailwind CSS.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          <li>
            <a className={linkClass} href={`mailto:${profile.email}`}>
              Email
            </a>
          </li>
          {profile.github && (
            <li>
              <a className={linkClass} href={profile.github}>
                GitHub
              </a>
            </li>
          )}
          {profile.facebook && (
            <li>
              <a className={linkClass} href={profile.facebook}>
                Facebook
              </a>
            </li>
          )}
        </ul>
      </Container>
    </footer>
  )
}
