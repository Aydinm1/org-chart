import Link from 'next/link'
import { notFound } from 'next/navigation'
import EditorialFrame from '../../../components/directory/EditorialFrame'
import { ContactDetails } from '../../../components/directory/EditorialEntries'
import { fetchDirectoryIndex } from '../../../lib/airtable/repository'

export const revalidate = 300

export default async function PersonPage({ params, searchParams }: { searchParams: Promise<{q?: string}>; params: Promise<{ personId: string }> }) {
  const { q } = await searchParams
  const { personId } = await params
  const entry = (await fetchDirectoryIndex()).find(item => item.person.id === personId)
  if (!entry) notFound()
  const { person, memberships } = entry
  return <EditorialFrame>
    <div className="editorial-chapter-heading"><Link className="editorial-back" href={typeof q === "string" && q ? {pathname: "/directory", query: {q}} : "/directory"}>← Directory index</Link><h1>{person.fullName}</h1></div>
    <div className="editorial-person-page">
      <section className="editorial-section"><h2 className="editorial-section-title">Contact</h2><ContactDetails email={person.email} phone={person.phone}/></section>
      <section className="editorial-section"><h2 className="editorial-section-title">Memberships</h2><ul className="editorial-entries">{memberships.map(({ group, role }, index) => <li className="editorial-group-entry" key={`${group.id}:${index}`}><Link className="editorial-group-link" href={`/groups/${group.id}`}><span>{group.name}</span><span aria-hidden="true">→</span></Link>{role && <span className="editorial-role">{role}</span>}</li>)}</ul></section>
    </div>
  </EditorialFrame>
}
