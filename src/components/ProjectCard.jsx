import { useState } from 'react'

const linkClass = 'font-semibold text-brand underline-offset-4 hover:underline'

export default function ProjectCard({ project }) {
  const [imageFailed, setImageFailed] = useState(false)
  const { title, description, tech, image, alt, repo, demo } = project

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-line bg-white">
      {imageFailed ? (
        <div
          role="img"
          aria-label={alt}
          className="flex aspect-video items-center justify-center bg-brand/10 p-4 text-center font-display text-lg font-semibold text-brand"
        >
          {title}
        </div>
      ) : (
        <img
          src={image}
          alt={alt}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="aspect-video w-full border-b border-line object-cover"
        />
      )}

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-muted">{description}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
          {tech.map((item) => (
            <li
              key={item}
              className="rounded-md bg-accent/10 px-2 py-0.5 text-sm font-semibold text-accent"
            >
              {item}
            </li>
          ))}
        </ul>
        {(repo || demo) && (
          <div className="mt-auto flex gap-5 pt-2">
            {repo && (
              <a className={linkClass} href={repo}>
                View code
              </a>
            )}
            {demo && (
              <a className={linkClass} href={demo}>
                Live demo
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
