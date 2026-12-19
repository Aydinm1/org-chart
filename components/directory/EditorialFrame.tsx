import Link from 'next/link'
import type { ReactNode } from 'react'
import { withBasePath } from '../../lib/base-path'

export default function EditorialFrame({ children }: { children: ReactNode }) {
  return (
    <main className="editorial-directory">
      <header className="editorial-masthead">
        <Link href="/" className="editorial-nameplate">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="editorial-emblem" src={withBasePath('/assets/editorial/ismaili-emblem.png')} alt="" width={32} height={32} />
          <span>Midwest Institutions</span>
        </Link>
        <Link href="/directory" className="editorial-search-link">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
          Find a contact
        </Link>
      </header>
      <div className="editorial-content">{children}</div>
      <footer className="editorial-footer"><Link href="/">Midwest Institutions</Link><Link href="/directory">Directory index ↗</Link></footer>
    </main>
  )
}
