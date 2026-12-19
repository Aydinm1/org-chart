import Link from 'next/link'
import EditorialFrame from '../../components/directory/EditorialFrame'
import { ContactDetails } from '../../components/directory/EditorialEntries'
import { fetchDirectoryIndex } from '../../lib/airtable/repository'

export const revalidate = 300

export default async function DirectoryIndex({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = '' } = await searchParams
  const query = typeof q === 'string' ? q.trim() : ''
  const entries = await fetchDirectoryIndex()
  const searchTerms = query.toLowerCase().split(/\s+/).filter(Boolean)
  const results = entries.filter(({ person, memberships }) => {
    const haystack = [person.fullName, person.email, person.phone, ...memberships.flatMap(item => [item.group.name, item.role])].join(' ').toLowerCase()
    return searchTerms.every(term => haystack.includes(term) || (term.replace(/\D/g, '').length >= 3 && person.phone.replace(/\D/g, '').includes(term.replace(/\D/g, ''))))
  })
  return <EditorialFrame>
    <div className="editorial-chapter-heading"><Link className="editorial-back" href="/">← Midwest Council</Link><h1>Directory index</h1></div>
    <form className="editorial-index-form" action=""><label className="sr-only" htmlFor="directory-query">Search contacts</label><input id="directory-query" name="q" defaultValue={query} placeholder="Name, role, email, phone or group" type="search"/><button type="submit">Search ↗</button></form>
    <p className="editorial-result-count">{results.length} {results.length === 1 ? 'contact' : 'contacts'}</p>
    <ul className="editorial-index-list">{results.map(({ person, memberships }) => <li key={person.id} className="editorial-person-entry"><div className="editorial-person-identity"><Link className="editorial-person-name" href={`/people/${person.id}`}>{person.fullName}</Link><span className="editorial-role">{memberships.map(item => `${item.role}${item.role ? ' · ' : ''}${item.group.name}`).join(' / ')}</span></div><ContactDetails email={person.email} phone={person.phone}/></li>)}</ul>
    {results.length === 0 && <p className="editorial-empty">No matching contacts.</p>}
  </EditorialFrame>
}
