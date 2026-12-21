import { existsSync } from 'node:fs'
import { join } from 'node:path'
import type { GroupPageViewModel } from '../../lib/directory/types'
import { withBasePath } from '../../lib/base-path'
import EditorialFrame from './EditorialFrame'
import { ContactDetails, EditorialEntry, EditorialSection } from './EditorialEntries'

const photos = {
  council: {
    path: '/assets/editorial/chicago-jamatkhana-corner-restoration.jpg',
    caption: 'Chicago Jamatkhana',
    credit: '',
    source: '',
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
    path: '/assets/editorial/chicago-board-of-trade.jpeg',
    caption: 'Chicago Board of Trade Building',
    credit: 'Choose Chicago',
    source: 'https://www.choosechicago.com/event/chicago-art-deco-madness-walking-tour/2025-07-25/',
  },
  walkway: {
    path: '/assets/editorial/glenview-walkway.jpg',
    caption: 'Walkway at Glenview Jamatkhana',
    credit: 'Bailey Edward',
    source: 'https://www.baileyedward.com/our-work/ismaili-jamatkhana-glenview-house-of-worship-community-center/',
  },
  volunteers: {
    path: '/assets/editorial/volunteer-produce.jpg',
    caption: 'Volunteers sorting produce in the Western USA',
    credit: 'The Ismaili',
    source: 'https://the.ismaili/usa/ramadan-inspires-volunteers-western-region-engage-service',
  },
  civic: {
    path: '/assets/editorial/civic-day.jpg',
    caption: 'Global Ismaili CIVIC Day',
    credit: 'The Ismaili',
    source: 'https://the.ismaili/usa/global-ismaili-civic-day-coming-together-nurture-nature',
  },
  courtyard: {
    path: '/assets/editorial/glenview-courtyard.jpg',
    caption: 'Courtyard at Glenview Jamatkhana',
    credit: 'The Ismaili',
    source: 'https://the.ismaili/jamatkhana-glenview',
  },
}

function chapterImage(name: string) {
  if (/economic planning/i.test(name)) return photos.economic
  if (/arts (and|&) culture/i.test(name)) return photos.membersFallback
  if (/volunteer|welfare|settlement/i.test(name)) return photos.volunteers
  if (/community building|youth|civic/i.test(name)) return photos.civic
  if (/property|legal|communication|health/i.test(name)) return photos.walkway
  return photos.courtyard
}

function ChapterPhoto({ photo }: { photo: typeof photos.council }) {
  return <figure className="editorial-photograph">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={withBasePath(photo.path)} alt={photo.caption} width={1280} height={900} />
    <figcaption>{photo.source ? <a href={photo.source} title={`${photo.caption} — ${photo.credit}`} target="_blank" rel="noreferrer">{photo.credit.includes('The Ismaili') ? 'The Ismaili' : photo.credit}</a> : <span>{photo.caption}</span>}</figcaption>
  </figure>
}

function GroupChapter({ page }: { page: GroupPageViewModel }) {
  const title = page.group.name.replace(/\s*[—–-]\s*Adjunct Members$/i, '') || page.group.name
  const photo = chapterImage(title)
  const samplePhone = process.env.NODE_ENV === 'development' && photo === photos.economic ? '333-333-3333' : undefined
  type Section = GroupPageViewModel['sections'][number]
  const hasHeading = (section: Section) => section.title && !/^(leadership|team|members)$/i.test(section.title.trim())
  // Pair adjacent single contacts without merging the team that follows.
  const singleContact = (item: Section) => !hasHeading(item) &&
    item.cards.length === 1 && item.cards[0].type === 'person'
  const sections: Section[] = []
  for (const section of page.sections) {
    const previous = sections.at(-1)
    if (previous && singleContact(previous) && singleContact(section)) {
      sections[sections.length - 1] = { ...previous, cards: [...previous.cards, ...section.cards] }
    } else {
      sections.push(section)
    }
  }

  function renderSection(section: Section) {
    const heading = hasHeading(section)
    return <section key={section.id} id={heading ? `program-${section.id}` : undefined} className={section.title === 'Team' && title === 'Resource Mobilization Team' ? 'chapter-section chapter-team' : 'chapter-section'}>
      {heading && <h2>{section.title === 'PE' && title === 'District Programming' ? 'Program Executives' : section.title}</h2>}
      {section.cards.length ? <ul className="board-contacts">
        {section.cards.map(card => card.type === 'person' ? <li key={card.id}>
          {card.subtitle && card.subtitle !== 'Member' && (!heading || card.subtitle !== section.title) && <em>{card.subtitle}</em>}
          <span>{card.title}</span>
          <ContactDetails email={card.email} phone={card.phone} placeholderPhone={samplePhone} />
        </li> : <EditorialEntry key={card.id} card={card} />)}
      </ul> : <p className="editorial-empty">No entries currently assigned.</p>}
    </section>
  }

  const secondPhoto = /social welfare board|ismaili volunteers/i.test(title) ? photos.civic
    : /health board/i.test(title) ? photos.courtyard : null
  const split = secondPhoto ? sections.findIndex(hasHeading) : -1
  const opening = split > 0 ? sections.slice(0, split) : sections
  const programs = split > 0 ? sections.slice(split) : []
  const photoRight = ['Communication & Publication', 'Capacity Development', 'Property Matters', 'Agreement of Cooperation'].includes(title)
  const count = sections.reduce((sum, section) => sum + section.cards.length, 0)
  const layout = photo === photos.economic ? 'board-economic'
    : count <= 3 ? 'board-small'
    : title === 'Property Matters' ? 'board-property'
    : count > 12 || title === 'District Programming' ? 'board-long' : ''

  return <>
    <div className={`board-opening ${layout}${photoRight ? ' photo-right' : ''}`}>
      <ChapterPhoto photo={photo} />
      <div className="board-intro">
        <h1 className="editorial-contents-title">{title}</h1>
        {opening.map(renderSection)}
        {!sections.length && <p className="editorial-empty">No directory entries are currently available.</p>}
      </div>
    </div>
    {secondPhoto && programs.length > 0 && <div className={`board-opening photo-right board-programs${programs.length >= 3 ? ' board-dense' : ''}`}>
      <ChapterPhoto photo={secondPhoto} />
      <div className="board-intro">{programs.map(renderSection)}</div>
    </div>}
  </>
}

export default function DirectoryPage({ page }: { page: GroupPageViewModel }) {
  if (page.group.name !== 'Midwest Council') return <EditorialFrame back={{ href: page.backHref, label: page.parentGroup?.name || "Midwest Institutions" }}><GroupChapter page={page} /></EditorialFrame>
  const isLocalPreview = process.env.NODE_ENV === 'development'
  const hasReferencePhoto = isLocalPreview && existsSync(join(process.cwd(), 'public', photos.members.path))
  const leadership = page.sections.find(section => /leadership/i.test(section.title) || (section.cards.length > 0 && section.cards.every(card => card.type === 'person' && /^(president|chair|chairperson|honorary secretary|vice chair)$/i.test(card.subtitle || ''))))
  const centralBoards = page.sections.find(section => section.title === 'Central Boards')
  const portfolios = page.sections.find(section => section.title === 'Portfolios')
  const members = page.sections.find(section => section.title === 'Members & Portfolios')
  const adjunct = page.sections.find(section => section.title === 'Adjunct Members')
  const staff = page.sections.find(section => section.title === 'Staff')
  const remaining = page.sections.filter(section => section !== leadership && section !== centralBoards && section !== portfolios && section !== members && section !== adjunct && section !== staff)

  return <EditorialFrame>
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
      <div className="editorial-sections editorial-sections--council">
        {remaining.map(section => <EditorialSection key={section.id} section={section} className="editorial-council-section editorial-secondary" />)}
      </div>
      {!page.sections.length && <p className="editorial-empty">No directory entries are currently available.</p>}
  </EditorialFrame>
}
