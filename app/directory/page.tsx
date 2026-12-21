import EditorialFrame from '../../components/directory/EditorialFrame'
import { fetchAllGroups, fetchDirectoryIndex } from '../../lib/airtable/repository'
import IndexReader from './IndexReader'

export const revalidate = 300

// The root, Council homepage and staff entries are not separate directory destinations.
const omittedInstitutions = new Set(['Midwest Institutions', 'Midwest Council', 'Agreement of Cooperation — Staff', 'Staff'])

export default async function DirectoryIndex({ searchParams }: { searchParams: Promise<{ q?: string; view?: string }> }) {
  const [entries, groups] = await Promise.all([fetchDirectoryIndex(), fetchAllGroups(), searchParams])
  return <EditorialFrame indexPage>
    <IndexReader entries={entries} groups={groups.filter(group => !omittedInstitutions.has(group.name))} />
  </EditorialFrame>
}
