import { Link } from 'react-router-dom'
import Container from '../components/Container.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page not found')

  return (
    <Container className="py-20 text-center">
      <p className="font-display text-6xl font-bold">404</p>
      <h1 className="mt-4 text-3xl font-bold sm:text-4xl">Page not found</h1>
      <p className="mx-auto mt-4 max-w-prose">
        The page you tried to open doesn't exist or has moved. Check the
        address, or go back to the home page.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-md border-2 border-ink bg-ink px-5 py-3 font-semibold text-paper transition-colors hover:bg-paper hover:text-ink"
      >
        Back to home
      </Link>
    </Container>
  )
}
