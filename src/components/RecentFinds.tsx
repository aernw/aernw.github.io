import { useEffect, useRef, useState } from 'react'
import { Disc } from '../album/Disc'
import { AlbumPanel } from './TopShelf'
import type { MusicFind, RecentFind } from '../content'
import './RecentFinds.css'

interface RecentFindsProps {
  readonly items: readonly RecentFind[]
}

type FindGroup = 'musique' | 'écran' | 'outils'

const GROUPS: readonly { readonly id: FindGroup; readonly label: string }[] = [
  { id: 'musique', label: 'Albums & singles' },
  { id: 'écran', label: 'Clips vidéo, films & séries' },
  { id: 'outils', label: 'Outils & projets' },
]

const LABELS: Readonly<Record<RecentFind['kind'], string>> = {
  album: 'Album',
  single: 'Single',
  film: 'Film',
  série: 'Série',
  clip: 'Clip vidéo',
  outil: 'Outil',
  projet: 'Projet',
}

const isMusicFind = (item: RecentFind): item is MusicFind =>
  item.kind === 'album' || item.kind === 'single'

const groupOf = (kind: RecentFind['kind']): FindGroup => {
  if (kind === 'album' || kind === 'single') return 'musique'
  if (kind === 'film' || kind === 'série' || kind === 'clip') return 'écran'
  return 'outils'
}

/**
 * Mes découvertes récentes, en cartes de verre. Au survol d'une carte musique,
 * le disque sort de la pochette.
 */
export function RecentFinds({ items }: RecentFindsProps) {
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

  const openMusicFind = (item: RecentFind) => {
    if (isMusicFind(item)) setSelected(item)
  }

  const renderFind = (item: RecentFind) => (
    <li
      key={item.id}
      className={`find find--${item.kind}${isMusicFind(item) ? ' find--clickable' : ''}`}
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
  )

  return (
    <>
      <div className="finds__groups">
        {GROUPS.map((group) => {
          const groupItems = items.filter((item) => groupOf(item.kind) === group.id).toReversed()
          if (groupItems.length === 0) return null
          return (
            <section className="finds__group" key={group.id} aria-labelledby={`finds-${group.id}`}>
              <h2 className="finds__group-title" id={`finds-${group.id}`}>{group.label}</h2>
              <ul className="finds">{groupItems.map(renderFind)}</ul>
            </section>
          )
        })}
      </div>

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
