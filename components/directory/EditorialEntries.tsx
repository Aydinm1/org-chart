import Link from 'next/link'
import type { ReactNode } from 'react'
import type { DirectoryCardViewModel, DirectorySectionViewModel } from '../../lib/directory/types'

export function ContactDetails({ email, phone, placeholderPhone }: { email?: string; phone?: string; placeholderPhone?: string }) {
  return <div className="editorial-contacts">
    {email && <a href={`mailto:${email}`}>{email}</a>}
    {phone && <a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a>}
    {!phone && placeholderPhone && <span title="Temporary placeholder phone number" aria-label={`Temporary placeholder phone number: ${placeholderPhone}`}>{placeholderPhone}</span>}
  </div>
}

export function EditorialEntry({ card, leadership = false, roleHeading = false, placeholderPhone }: { card: DirectoryCardViewModel; leadership?: boolean; roleHeading?: boolean; placeholderPhone?: string }) {
  const personHref = !roleHeading && card.personId ? `/people/${card.personId}` : null
  const groupHref = card.destinationGroupId ? `/groups/${card.destinationGroupId}` : null
  if (card.type !== 'person') {
    const groupName = card.destinationGroupLabel || card.badge || card.title
    const label = card.sectionName === 'Central Boards'
      ? groupName.replace(/^Aga Khan\s+/i, '').replace(/\s+Board$/i, '') || groupName
      : ['Adjunct Members', 'Members & Portfolios'].includes(card.sectionName)
        ? groupName.replace(/\s*[—–-]\s*Adjunct Members$/i, '') || groupName
        : groupName
    return <li className="editorial-group-entry">
      {groupHref ? <Link href={groupHref} className="editorial-group-link" aria-label={label !== groupName ? groupName : undefined}><span>{label}</span><span aria-hidden="true">→</span></Link> : <span className="editorial-group-link">{label}</span>}
      {card.type === 'representative-group' && <div className="editorial-representative">
        {personHref ? <Link href={personHref}>{card.title}</Link> : card.title}{card.subtitle && <span> · {card.subtitle}</span>}
        <ContactDetails email={card.email} phone={card.phone} />
      </div>}
    </li>
  }
  return <li className={`editorial-person-entry${leadership ? ' editorial-person-entry--leader' : ''}`}>
    <div className="editorial-person-identity">
      {leadership && card.subtitle && (roleHeading ? <h2 className="editorial-role">{card.subtitle}</h2> : <span className="editorial-role">{card.subtitle}</span>)}
      {personHref ? <Link href={personHref} className="editorial-person-name">{card.title}</Link> : <span className="editorial-person-name">{card.title}</span>}
      {!leadership && card.subtitle && <span className="editorial-role">{card.subtitle}</span>}
    </div>
    <ContactDetails email={card.email} phone={card.phone} placeholderPhone={placeholderPhone} />
  </li>
}

export function EditorialSection({ section, leadership = false, className = '', illustration, hideTitle = false, placeholderPhone }: { section: DirectorySectionViewModel; leadership?: boolean; className?: string; illustration?: ReactNode; hideTitle?: boolean; placeholderPhone?: string }) {
  const roster = !section.showTitle && section.cards.length > 0 && section.cards.every(card => card.type === 'person')
  return <section className={`editorial-section ${className}`}>
    {!hideTitle && (section.showTitle || leadership || roster) && <h2 className="editorial-section-title">{leadership ? 'Leadership' : roster ? 'Team' : section.title}</h2>}
    {illustration}
    {section.cards.length > 0 ? <ul className={leadership ? 'editorial-leaders' : 'editorial-entries'}>
      {section.cards.map(card => <EditorialEntry key={card.id} card={card} leadership={leadership} roleHeading={leadership && hideTitle} placeholderPhone={placeholderPhone} />)}
    </ul> : <p className="editorial-empty">No entries currently assigned.</p>}
  </section>
}
