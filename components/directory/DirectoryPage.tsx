import Link from 'next/link'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import type { GroupPageViewModel } from '../../lib/directory/types'
import { withBasePath } from '../../lib/base-path'
import EditorialFrame from './EditorialFrame'
import { EditorialSection } from './EditorialEntries'

const photos = {
  council: {
    path: '/assets/editorial/chicago-jamatkhana-corner-restoration.jpg',
    caption: 'Chicago Jamatkhana',
    credit: '',
    source: '',
  },
  portfolios: {
    path: '/assets/editorial/akm862-iznik-tile.jpg',
    caption: 'Iznik tile, Turkey, 1560–1570, AKM862. CC BY-NC 4.0 CA',
    credit: 'Aga Khan Museum',
    source: 'https://collections.agakhanmuseum.org/collection/artifact/akm862',
  },
  members: {
    path: '/assets/editorial/council-gathering-reference.jpg',
    caption: 'Council gathering — reference photograph',
    credit: '',
    source: '',
  },
  membersFallback: {
    path: '/assets/editorial/glenview-three-sisters.jpg',
    caption: 'Three Sisters of Story perform at Glenview Jamatkhana',
    credit: 'Ramis Nayani / The Ismaili',
    source: 'https://the.ismaili/three-sisters-story-perform-glenview-jamatkhana',
  },
  economic: {
    path: '/assets/editorial/glenview-courtyard.jpg',
    caption: 'Courtyard at Glenview Jamatkhana',
    credit: 'The Ismaili',
    source: 'https://the.ismaili/jamatkhana-glenview',
  },
}

function ChapterPhoto({ photo, miniature = false, artwork = false }: { photo: typeof photos.council; miniature?: boolean; artwork?: boolean }) {
  return <figure className={`editorial-photograph${miniature ? ' editorial-photograph--miniature' : ''}${artwork ? ' editorial-photograph--artwork' : ''}`}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={withBasePath(photo.path)} alt={photo.caption} width={1280} height={900} />
    <figcaption>{photo.source ? <a href={photo.source} title={`${photo.caption} — ${photo.credit}`} target="_blank" rel="noreferrer">{photo.credit.includes('The Ismaili') ? 'The Ismaili' : photo.credit}</a> : <span>{photo.caption}</span>}</figcaption>
  </figure>
}

export default function DirectoryPage({ page }: { page: GroupPageViewModel }) {
  const isCouncil = page.group.name === 'Midwest Council'
  const isLocalPreview = process.env.NODE_ENV === 'development'
  const hasReferencePhoto = isLocalPreview && existsSync(join(process.cwd(), 'public', photos.members.path))
  const leadership = page.sections.find(section => /leadership/i.test(section.title) || (section.cards.length > 0 && section.cards.every(card => card.type === 'person' && /^(president|chair|chairperson|honorary secretary|vice chair)$/i.test(card.subtitle || ''))))
  const centralBoards = isCouncil ? page.sections.find(section => section.title === 'Central Boards') : undefined
  const portfolios = isCouncil ? page.sections.find(section => section.title === 'Portfolios') : undefined
  const members = isCouncil ? page.sections.find(section => section.title === 'Members & Portfolios') : undefined
  const adjunct = isCouncil ? page.sections.find(section => section.title === 'Adjunct Members') : undefined
  const staff = isCouncil ? page.sections.find(section => section.title === 'Staff') : undefined
  const photo = /economic planning/i.test(page.group.name) ? photos.economic : null
  const remaining = page.sections.filter(section => section !== leadership && section !== centralBoards && section !== portfolios && section !== members && section !== adjunct && section !== staff)

  return <EditorialFrame>
    {isCouncil ? <>
      <div className="editorial-contents-spread">
        <div className="editorial-contents-page">
          <h1 className="editorial-contents-title">{page.group.name}</h1>
          {centralBoards && <EditorialSection section={centralBoards} className="editorial-contents-section editorial-contents-boards" />}
          {portfolios && <EditorialSection section={portfolios} className="editorial-contents-section editorial-contents-portfolios" />}
        </div>
        <div className="editorial-contents-image"><ChapterPhoto photo={photos.council} /></div>
      </div>
      {leadership && <EditorialSection section={leadership} leadership hideTitle className="editorial-council-leadership" />}
      {members && <div className="editorial-council-back-spread">
        <div className="editorial-contents-image"><ChapterPhoto photo={hasReferencePhoto ? photos.members : photos.membersFallback} /></div>
        <div className="editorial-contents-page">
          <EditorialSection section={members} className="editorial-contents-section" />
        </div>
      </div>}
      {(adjunct || staff) && <div className="editorial-council-support">
        {adjunct && <EditorialSection section={adjunct} className="editorial-contents-section" />}
        {staff && <EditorialSection section={staff} leadership hideTitle className="editorial-council-leadership editorial-council-staff" placeholderPhone={isLocalPreview && staff.cards.length === 1 && staff.cards[0].subtitle === 'Administrative Officer' ? '333-333-3333' : undefined} />}
      </div>}
    </> : <>
      <div className="editorial-chapter-heading">
        <Link className="editorial-back" href={page.backHref}>← {page.parentGroup?.name || 'Midwest Institutions'}</Link>
        <h1>{page.group.name}</h1>
      </div>
      <div className={`editorial-chapter-spread${photo ? '' : ' editorial-chapter-spread--plain'}`}>
        {photo && <ChapterPhoto photo={photo} />}
        {leadership && <EditorialSection section={leadership} leadership />}
      </div>
    </>}
    <div className={`editorial-sections${isCouncil ? ' editorial-sections--council' : ''}`}>
      {remaining.map(section => <EditorialSection key={section.id} section={section} className={isCouncil ? 'editorial-council-section editorial-secondary' : 'editorial-roster-section'} />)}
    </div>
    {page.sections.length === 0 && <p className="editorial-empty">No directory entries are currently available.</p>}
  </EditorialFrame>
}
