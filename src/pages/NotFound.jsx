import { Link } from 'react-router-dom'
import Container from '../components/Container.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page not found')

  return (
    <Container className="py-20 text-center">
      <p className="font-display text-6xl font-bold text-brand">404</p>
      <h1 className="mt-4 text-3xl font-bold sm:text-4xl">Page not found</h1>
      <p className="mx-auto mt-4 max-w-prose text-muted">
        The page you tried to open doesn't exist or has moved. Check the
        address, or go back to the home page.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-md bg-brand px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        Back to home
      </Link>
    </Container>
  )
}
