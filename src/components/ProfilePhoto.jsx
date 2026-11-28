import { useState } from 'react'
import { profile } from '../data/profile.js'

export default function ProfilePhoto() {
  const [failed, setFailed] = useState(false)
  const initials = profile.name
    .split(' ')
    .map((word) => word[0])
    .join('')
  const frame =
    'mx-auto aspect-square w-56 rounded-full border-4 border-paper sm:w-64 md:w-72'

  if (failed) {
    return (
      <div
        role="img"
        aria-label={profile.photoAlt}
        className={`${frame} flex items-center justify-center bg-paper font-display text-6xl font-bold text-ink`}
      >
        {initials}
      </div>
    )
  }

  return (
    <img
      src={profile.photo}
      alt={profile.photoAlt}
      width="288"
      height="288"
      onError={() => setFailed(true)}
      className={`${frame} object-cover`}
    />
  )
}