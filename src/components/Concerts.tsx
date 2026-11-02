import { useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type { Concert } from '../content'
import './Concerts.css'

interface ConcertsProps {
  readonly items: readonly Concert[]
}

const MONTHS = ['JANV.', 'FÉVR.', 'MARS', 'AVR.', 'MAI', 'JUIN', 'JUIL.', 'AOÛT', 'SEPT.', 'OCT.', 'NOV.', 'DÉC.']

/** « 2026-06-05 » → { day: '05', month: 'JUIN', year: '2026' }. */
function parts(date: string) {
  const [year = '', month = '1', day = ''] = date.split('-')
  return { day, month: MONTHS[Number(month) - 1] ?? '', year }
}

/** La ligne du mois, avec la fin d'un festival sur plusieurs jours. */
function monthLine(concert: Concert): string {
  const start = parts(concert.date)
  if (concert.endDate === undefined) return start.month
  const end = parts(concert.endDate)
  return start.month === end.month ? `${start.month} – ${Number(end.day)}` : `${start.month} – ${Number(end.day)} ${end.month}`
}

/**
 * Les concerts, en billets dans un rail horizontal. Le fond du billet est
 * l'affiche ou une photo de l'artiste ; le talon, à droite, porte la date.
 * Un concert à venir passe en tête et s'allume aux couleurs de l'accent.
 */
export function Concerts({ items }: ConcertsProps) {
  const listRef = useRef<HTMLUListElement>(null)
  const [scrollState, setScrollState] = useState({ left: false, right: false })
  const today = new Date().toISOString().slice(0, 10)
  const sorted = [...items].sort((a, b) => b.date.localeCompare(a.date))
  const upcoming = sorted.filter((concert) => (concert.endDate ?? concert.date) >= today)
  const past = sorted.filter((concert) => (concert.endDate ?? concert.date) < today)

  const allConcerts = [...upcoming].sort((a, b) => a.date.localeCompare(b.date)).concat(past)

  useLayoutEffect(() => {
    const list = listRef.current
    if (list === null) return

    const updateScrollState = () => {
      const maxScroll = list.scrollWidth - list.clientWidth
      const edgeTolerance = 4
      setScrollState({
        left: list.scrollLeft > edgeTolerance,
        right: maxScroll > edgeTolerance && maxScroll - list.scrollLeft > edgeTolerance,
      })
    }

    updateScrollState()
    const frame = window.requestAnimationFrame(updateScrollState)
    list.addEventListener('scroll', updateScrollState, { passive: true })
    const observer = new ResizeObserver(updateScrollState)
    observer.observe(list)
    observer.observe(list.parentElement ?? list)

    return () => {
      window.cancelAnimationFrame(frame)
      list.removeEventListener('scroll', updateScrollState)
      observer.disconnect()
    }
  }, [allConcerts.length])

  return (
    <div className="concerts">
      <div
        className={`concerts__viewport${scrollState.left ? ' concerts__viewport--can-scroll-left' : ''}${scrollState.right ? ' concerts__viewport--can-scroll-right' : ''}`}
      >
        <span className="concerts__scroll-hint concerts__scroll-hint--left" aria-hidden="true">
          &lt;
        </span>
        <ul ref={listRef} className="concerts__list" aria-label="Tous les concerts">
          {allConcerts.map((concert) => {
            const date = parts(concert.date)
            const isUpcoming = upcoming.includes(concert)
            const style = concert.image === undefined ? undefined : ({ '--ticket-image': `url("${concert.image}")` } as CSSProperties)

            return (
              <li
                key={concert.id}
                className={`ticket${concert.image === undefined ? ' ticket--plain' : ''}${isUpcoming ? ' ticket--upcoming' : ''}`}
                style={style}
              >
                <div className="ticket__main">
                  <span className="ticket__tags">
                    {isUpcoming ? <span className="ticket__tag ticket__tag--upcoming">À venir</span> : null}
                    <span className="ticket__tag">{concert.kind}</span>
                  </span>
                  <span className="ticket__title">{concert.title}</span>
                  <span className="ticket__venue">{concert.venue}</span>
                </div>
                <time className="ticket__stub" dateTime={concert.date}>
                  <span className="ticket__day">{date.day}</span>
                  <span className="ticket__month">{monthLine(concert)}</span>
                  <span className="ticket__yr">{date.year}</span>
                </time>
              </li>
            )
          })}
        </ul>
        <span className="concerts__scroll-hint concerts__scroll-hint--right" aria-hidden="true">
          &gt;
        </span>
      </div>
    </div>
  )
}
