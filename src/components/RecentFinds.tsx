import { useEffect, useRef, useState } from 'react'
import { Disc } from '../album/Disc'
import { AlbumPanel } from './TopShelf'
import type { MusicFind, RecentFind } from '../content'
import './RecentFinds.css'

interface RecentFindsProps {
  readonly items: readonly RecentFind[]
}

/** Les filtres regroupent films et séries : on les regarde de la même façon. */
type Filter = 'tout' | 'musique' | 'écran' | 'outil' | 'projet'

const FILTERS: readonly { readonly id: Filter; readonly label: string }[] = [
  { id: 'tout', label: 'Tout' },
  { id: 'musique', label: 'Musique' },
  { id: 'écran', label: 'Films & séries' },
  { id: 'outil', label: 'Outils & apps' },
  { id: 'projet', label: 'Projets' },
]

const LABELS: Readonly<Record<RecentFind['kind'], string>> = {
  album: 'Album',
  single: 'Single',
  film: 'Film',
  série: 'Série',
  outil: 'Outil',
  projet: 'Projet',
}

const isMusicFind = (item: RecentFind): item is MusicFind =>
  item.kind === 'album' || item.kind === 'single'

const filterOf = (kind: RecentFind['kind']): Filter => {
  if (kind === 'album' || kind === 'single') return 'musique'
  return kind === 'film' || kind === 'série' ? 'écran' : kind
}

/**
 * Mes découvertes récentes, en cartes de verre. Les filtres n'apparaissent
 * que si la liste mélange plusieurs types. Au survol d'une carte musique, le
 * disque sort de la pochette.
 */
export function RecentFinds({ items }: RecentFindsProps) {
  const [filter, setFilter] = useState<Filter>('tout')
  const [selected, setSelected] = useState<MusicFind | undefined>()
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog === null) return
    if (selected !== undefined && !dialog.open) dialog.showModal()
    if (selected === undefined && dialog.open) dialog.close()
  }, [selected])

  if (items.length === 0) {
    return <p className="finds__empty">Bientôt ici : la musique, les films et les outils que je recommande.</p>
  }

  const present = new Set(items.map((item) => filterOf(item.kind)))
  const shown = filter === 'tout' ? items : items.filter((item) => filterOf(item.kind) === filter)
  const openMusicFind = (item: RecentFind) => {
    if (isMusicFind(item)) setSelected(item)
  }

  return (
    <>
      {present.size > 1 ? (
        <div className="finds__filters glass" role="group" aria-label="Filtrer par type">
          {FILTERS.filter((entry) => entry.id === 'tout' || present.has(entry.id)).map((entry) => (
            <button
              key={entry.id}
              type="button"
              className="finds__filter"
              aria-pressed={filter === entry.id}
              onClick={() => setFilter(entry.id)}
            >
              {entry.label}
            </button>
          ))}
        </div>
      ) : null}

      <ul className="finds">
        {shown.map((item) => (
          <li
            key={item.id}
            className={`find find--${item.kind} glass${isMusicFind(item) ? ' find--clickable' : ''}`}
            onClick={() => openMusicFind(item)}
            onKeyDown={(event) => {
              if (!isMusicFind(item) || (event.key !== 'Enter' && event.key !== ' ')) return
              event.preventDefault()
              openMusicFind(item)
            }}
            tabIndex={isMusicFind(item) ? 0 : undefined}
            role={isMusicFind(item) ? 'button' : undefined}
            aria-label={isMusicFind(item) ? `Ouvrir les détails de ${item.title}` : undefined}
          >
            <div className="find__art" aria-hidden={isMusicFind(item) ? undefined : true}>
              {isMusicFind(item) ? (
                <span className="find__disc">
                  <Disc printed />
                </span>
              ) : null}
              {item.cover === undefined ? (
                <span className="find__cover find__cover--empty" aria-hidden="true" />
              ) : (
                <img className="find__cover" src={item.cover} alt="" loading="lazy" decoding="async" />
              )}
            </div>

            <span className="chip find__kind">{LABELS[item.kind]}</span>
            <h3 className="find__title">
              {isMusicFind(item) ? (
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    setSelected(item)
                  }}
                >
                  {item.title}
                </button>
              ) : item.href === undefined ? (
                item.title
              ) : (
                <a href={item.href} target="_blank" rel="noreferrer noopener">
                  {item.title}
                </a>
              )}
            </h3>
            <p className="find__by">
              {isMusicFind(item) ? item.artist : item.by}
              {isMusicFind(item)
                ? `  ·  ${item.released.slice(0, 4)}`
                : item.year
                  ? `  ·  ${item.year}`
                  : ''}
            </p>
            {!isMusicFind(item) && item.note ? <p className="find__note">« {item.note} »</p> : null}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="top-dialog"
        aria-labelledby="top-dialog-title"
        onClose={() => setSelected(undefined)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(undefined)
        }}
      >
        {selected === undefined ? null : (
          <AlbumPanel album={selected} closeOnRight onClose={() => setSelected(undefined)} />
        )}
      </dialog>
    </>
  )
}
