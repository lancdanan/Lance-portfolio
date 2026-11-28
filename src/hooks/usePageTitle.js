import { useEffect } from 'react'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | Lance Danan`
      : 'Lance Danan | Frontend Developer'
  }, [title])
}
