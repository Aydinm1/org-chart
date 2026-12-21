import DirectoryScroll from './DirectoryScroll'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { withBasePath } from '../../lib/base-path'

export default function EditorialFrame({ children, indexPage = false, back }: { children: ReactNode; indexPage?: boolean; back?: { href: string; label: string } }) {
  return (
    <main className="editorial-directory">
      <DirectoryScroll />
      <header className="editorial-masthead" id={indexPage ? "index-top" : undefined}>
        <Link href="/" className="editorial-nameplate">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="editorial-emblem" src={withBasePath('/assets/editorial/ismaili-emblem.png')} alt="" width={32} height={32} />
          <span>Midwest Institutions</span>
        </Link>
        <nav className="masthead-actions" aria-label="Directory navigation">
          {(back || indexPage) && <Link href={back?.href ?? "/"} className="editorial-search-link editorial-back">← {back?.label ?? "Midwest Council"}</Link>}
          {!indexPage && <Link href="/directory" className="editorial-search-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
          Directory
          </Link>}
        </nav>
      </header>
      <div className="editorial-content">{children}</div>
      <footer className="editorial-footer"><Link href="/">Midwest Institutions</Link>{indexPage ? <a href="#index-top">Back to top ↑</a> : <Link href="/directory">Directory index ↗</Link>}</footer>
    </main>
  )
}
