import { useEffect, useRef, useState } from 'react'
import type { Feature } from 'geojson'
import L from 'leaflet'
import { GeoJSON, MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { Link } from 'react-router-dom'
import { Photo } from '@/components/ui/Photo'
import { destinations } from '@/data/destinations'
import border from '@/data/kazakhstan.geo.json'

const outline = border as unknown as Feature
const bounds = L.geoJSON(outline).getBounds()

const icon = (active: boolean) =>
  L.divIcon({
    className: '',
    iconSize: [36, 44],
    iconAnchor: [18, 42],
    popupAnchor: [0, -38],
    html: `<svg viewBox="0 0 36 44" width="36" height="44"><path d="M18 42C18 42 33 27 33 16.500A15 15 0 0 0 3 16.500C3 27 18 42 18 42Z" fill="${active ? '#C9E66B' : '#174D3B'}" stroke="#fff" stroke-width="2.500"/><path d="m9.500 21.500 5.500-8 3.200 4.500 2.200-3 6 6.500Z" fill="${active ? '#174D3B' : '#C9E66B'}"/></svg>`,
  })

function Focus({ slug, markers }: { slug: string | null; markers: Record<string, L.Marker | null> }) {
  const map = useMap()
  useEffect(() => {
    const place = destinations.find((d) => d.slug === slug)
    if (!place) return
    const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    map.once('moveend', () => markers[place.slug]?.openPopup())
    // Попап толық көрінуі үшін орталықты маркерден сәл жоғары аламыз
    const target = map.unproject(map.project(place.coords, 7).subtract([0, 110]), 7)
    if (animate) map.flyTo(target, 7, { duration: 1.1 })
    else map.setView(target, 7, { animate: false })
  }, [slug, map, markers])
  return null
}

export function KazakhstanMap() {
  const [active, setActive] = useState<string | null>(null)
  const [offline, setOffline] = useState(false)
  const markers = useRef<Record<string, L.Marker | null>>({})

  return (
    <div className="overflow-hidden rounded-[2rem] bg-white shadow-soft">
      <div className="flex gap-2 overflow-x-auto p-4 md:flex-wrap md:p-5" role="group" aria-label="Картадан орын табу">
        {destinations.map((d) => (
          <button key={d.slug} type="button" aria-pressed={active === d.slug} onClick={() => setActive(d.slug)} className={`h-11 shrink-0 rounded-full px-4.5 font-semibold transition-colors ${active === d.slug ? 'bg-forest text-white' : 'bg-cream hover:bg-lime'}`}>{d.name}</button>
        ))}
      </div>
      <div className="isolate">
        <MapContainer bounds={bounds} zoomSnap={0.25} minZoom={3} maxZoom={14} scrollWheelZoom={false} className="h-[30rem] md:h-[36rem]">
          <TileLayer
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            eventHandlers={{ tileerror: () => setOffline(true), tileload: () => setOffline(false) }}
          />
          <GeoJSON data={outline} interactive={false} style={{ color: '#174D3B', weight: 2.5, fillColor: '#C9E66B', fillOpacity: offline ? 0.4 : 0.14 }} />
          {destinations.map((d) => (
            <Marker
              key={d.slug}
              position={d.coords}
              icon={icon(active === d.slug)}
              alt={d.name}
              title={d.name}
              ref={(m) => { markers.current[d.slug] = m }}
            >
              <Popup>
                <Photo id={d.slug} sizes="240px" className="aspect-[16/9] rounded-2xl" />
                <p className="pt-3 text-base font-bold text-ink">{d.name}</p>
                <p className="pt-1 text-sm leading-snug text-moss">{d.summary}</p>
                <Link to={`/destinations/${d.slug}`} className="mt-3 inline-block text-sm font-semibold text-forest! underline underline-offset-4">View Details</Link>
              </Popup>
            </Marker>
          ))}
          <Focus slug={active} markers={markers.current} />
        </MapContainer>
      </div>
      {offline && <p role="status" className="px-6 py-4 text-sm text-moss">Карта фоны жүктелмеді, интернетті тексеріңіз. Шекара мен маркерлер офлайн да жұмыс істейді.</p>}
    </div>
  )
}
