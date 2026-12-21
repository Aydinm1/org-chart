'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useRef, useLayoutEffect } from 'react'
import type { Group } from '../../lib/airtable/types'
import type { fetchDirectoryIndex } from '../../lib/airtable/repository'
import { ContactDetails } from '../../components/directory/EditorialEntries'
import './index.css'

type Entry = Awaited<ReturnType<typeof fetchDirectoryIndex>>[number]
type Props = { entries: Entry[]; groups: Group[] }

const alphabet = Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ')
const normalize = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const label = (group: Group) => group.name.replace(/\s*[—–-]\s*Adjunct Members$/i, '')
const initial = (name: string) => normalize(name).match(/[a-z]/)?.[0].toUpperCase() || '#'

export default function IndexReader({entries, groups}: Props) {
  const params = useSearchParams()
  const query = params.get('q') || ''
  const institutions = params.get('view') === 'institutions'
  const reader = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const root = reader.current
    const header = document.getElementById('index-top')
    const tools = root?.querySelector('.reader-tools')
    if (!root || !header || !tools) return
    const measure = () => {
      root.style.setProperty('--masthead-height', header.offsetHeight + 'px')
      root.style.setProperty('--offset', header.offsetHeight + tools.getBoundingClientRect().height + 'px')
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    observer.observe(tools)
    return () => observer.disconnect()
  }, [])
  const input = useRef<HTMLInputElement>(null)
  useLayoutEffect(() => {
    if (input.current && input.current.value !== query) input.current.value = query
  }, [query])
  useLayoutEffect(() => {
    const y = history.state?.directoryY
    if (typeof y !== 'number') return
    const frame = requestAnimationFrame(() => window.scrollTo(0, y))
    return () => cancelAnimationFrame(frame)
  }, [])

  const terms = normalize(query).replace(/\d[\d ().-]+\d/g, match => match.replace(/\D/g, '')).split(/\s+/).filter(Boolean)
  const matches = (text: string) => {
    const haystack = normalize(text)
    return terms.every(term => haystack.includes(term))
  }
  const destinations = new Set(groups.map(group => group.id))
  const sections = new Map<string, (Entry | Group)[]>()
  function add(name: string, row: Entry | Group) {
    const letter = initial(name)
    if (!sections.has(letter)) sections.set(letter, [])
    sections.get(letter)!.push(row)
  }
  if (institutions) {
    for (const group of groups.slice().sort((a,b) => label(a).localeCompare(label(b), 'en'))) {
      if (matches(group.name)) add(label(group), group)
    }
  } else {
    for (const entry of entries) {
      const {person, memberships} = entry
      if (matches([person.fullName, person.email, person.phone.replace(/\D/g, ''), ...memberships.flatMap(m => [m.group.name, m.role])].join(' '))) {
        add(person.fullName, entry)
      }
    }
  }
  const letters = sections.has('#') ? [...alphabet, '#'] : alphabet

  function update(value: string, groupsView: boolean) {
    const url = new URL(location.href)
    url.hash = ''
    if (value) url.searchParams.set('q', value)
    else url.searchParams.delete('q')
    if (groupsView) url.searchParams.set('view', 'institutions')
    else url.searchParams.delete('view')
    history.replaceState(null, '', url)
    window.scrollTo(0, 0)
  }
  const suffix = query ? '?' + new URLSearchParams({q: query}) : ''
  return <div className="reader" ref={reader}>
    <div className="reader-tools">
      <div className="reader-line">
        <h1>Directory</h1>
        <div className="reader-modes">
          {['People','Institutions'].map((mode,i) => <button key={mode} aria-pressed={institutions === Boolean(i)} onClick={() => update(query, Boolean(i))}>{mode}</button>)}
        </div>
        <label>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <input type="search" aria-label="Search directory" placeholder={institutions ? 'Search institutions' : 'Name, role, email, phone or group'} ref={input} defaultValue={query} onChange={e => update(e.target.value, institutions)} />
        </label>
      </div>
      <nav aria-label="Jump to initial">{letters.map(letter => sections.has(letter)
        ? <a key={letter} href={'#letter-'+letter} onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          document.getElementById('letter-'+letter)?.scrollIntoView()
        }}>{letter}</a> : <span key={letter}>{letter}</span>)}</nav>
    </div>
    {letters.map(letter => {
      const rows = sections.get(letter)
      return rows && <section key={letter} id={'letter-'+letter}>
        <h2>{letter}</h2>
        <ul>{rows.map(row => 'person' in row ? <li key={row.person.id}>
          {row.memberships.some(({group}) => destinations.has(group.id))
            ? <Link prefetch={false} className="reader-name" href={'/people/'+row.person.id+suffix}>{row.person.fullName}</Link>
            : <span className="reader-name">{row.person.fullName}</span>}
          <div className="reader-memberships">{row.memberships.map(({group,role},i) =>
            <div key={group.id+i}>{destinations.has(group.id) ? <Link prefetch={false} href={'/groups/'+group.id}>{label(group)}</Link> : label(group)}{role && <em>{role}</em>}</div>)}</div>
          <ContactDetails email={row.person.email} phone={row.person.phone}/>
        </li> : <li className="reader-group" key={row.id}><Link className="reader-name" href={'/groups/'+row.id}>{label(row)} <span aria-hidden="true">→</span></Link></li>)}</ul>
      </section>
    })}
    {!sections.size && <p className="editorial-empty" role="status">No matching {institutions ? 'institutions' : 'people'}. <button onClick={() => update('', institutions)}>Clear search</button></p>}
  </div>
}
