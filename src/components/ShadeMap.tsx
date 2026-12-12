import { useEffect, useRef, useState } from 'react'
import * as maplibregl from 'maplibre-gl'
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import 'maplibre-gl/dist/maplibre-gl.css'
import type { ShadeSpot } from '../content/shadeSpots'

interface ShadeMapProps {
  spots: ShadeSpot[]
  onSelectSpot: (spot: ShadeSpot) => void
  recenterSignal?: number
  focusTarget?: { lat: number; lng: number; signal: number }
}

const OPENFREEMAP_STYLE = 'https://tiles.openfreemap.org/styles/liberty'

export function ShadeMap({
  spots,
  onSelectSpot,
  recenterSignal = 0,
  focusTarget,
}: ShadeMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const markersRef = useRef<maplibregl.Marker[]>([])
  const onSelectRef = useRef(onSelectSpot)
  onSelectRef.current = onSelectSpot

  const [mapError, setMapError] = useState(false)
  const [mapReady, setMapReady] = useState(false)
  const primarySpot = spots[0]
  const initialCenterRef = useRef<[number, number]>(
    primarySpot ? [primarySpot.coordinates.lng, primarySpot.coordinates.lat] : [105.8408, 21.0406],
  )

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let map: maplibregl.Map | null = null

    try {
      const resolvedWorkerUrl =
        typeof window !== 'undefined'
          ? new URL(maplibreWorkerUrl, window.location.href).href
          : maplibreWorkerUrl
      maplibregl.setWorkerUrl(resolvedWorkerUrl)

      map = new maplibregl.Map({
        container,
        style: OPENFREEMAP_STYLE,
        center: initialCenterRef.current,
        zoom: 15.8,
        attributionControl: false,
      })

      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right')
      map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right')
      mapRef.current = map
      setMapReady(true)
    } catch {
      setMapError(true)
    }

    return () => {
      for (const m of markersRef.current) m.remove()
      markersRef.current = []
      if (map) {
        map.remove()
      }
      mapRef.current = null
      setMapReady(false)
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !mapReady) return

    for (const m of markersRef.current) m.remove()
    markersRef.current = []

    for (const spot of spots) {
      const isVerified = spot.verificationStatus === 'verified'
      const wrapper = document.createElement('div')
      wrapper.className = 'flex flex-col items-center group font-sans'

      const btn = document.createElement('button')
      btn.type = 'button'
      btn.setAttribute('aria-label', `Xem chi tiết ${spot.name}`)
      btn.className = isVerified
        ? 'relative flex items-center justify-center w-12 h-12 rounded-full bg-[#2E7D32] text-white border-[3px] border-white shadow-[0_6px_16px_rgba(27,77,31,0.45)] cursor-pointer transition-transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-leaf/40'
        : 'relative flex items-center justify-center w-11 h-11 rounded-full bg-[#D97706] text-white border-[3px] border-white shadow-[0_6px_16px_rgba(148,74,0,0.4)] cursor-pointer transition-transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-amber-400/50'

      if (isVerified) {
        const pulse = document.createElement('span')
        pulse.setAttribute('aria-hidden', 'true')
        pulse.className =
          'absolute inset-0 rounded-full bg-[#2E7D32]/40 animate-ping pointer-events-none'
        btn.appendChild(pulse)
      }

      const svgNS = 'http://www.w3.org/2000/svg'
      const svg = document.createElementNS(svgNS, 'svg')
      svg.setAttribute('viewBox', '0 0 24 24')
      svg.setAttribute('fill', 'currentColor')
      svg.setAttribute('aria-hidden', 'true')
      svg.setAttribute('class', 'relative z-10 w-6 h-6')
      const path = document.createElementNS(svgNS, 'path')
      path.setAttribute(
        'd',
        'M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66l.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z',
      )
      svg.appendChild(path)

      btn.appendChild(svg)
      btn.addEventListener('click', () => onSelectRef.current(spot))

      const label = document.createElement('span')
      label.className = isVerified
        ? 'mt-1.5 px-2.5 py-1 rounded-full bg-white/95 text-bark text-xs font-extrabold font-sans shadow-md border border-bark/10 whitespace-nowrap pointer-events-none'
        : 'mt-1.5 px-2.5 py-1 rounded-full bg-[#FFF8EC]/95 text-[#944A00] text-xs font-extrabold font-sans shadow-md border border-amber-300/80 whitespace-nowrap pointer-events-none'
      label.textContent = spot.name

      wrapper.appendChild(btn)
      wrapper.appendChild(label)

      const marker = new maplibregl.Marker({ element: wrapper, anchor: 'center' })
        .setLngLat([spot.coordinates.lng, spot.coordinates.lat])
        .addTo(map)
      markersRef.current.push(marker)
    }
  }, [spots, mapReady])

  useEffect(() => {
    if (recenterSignal > 0 && mapRef.current && primarySpot) {
      mapRef.current.flyTo({
        center: [primarySpot.coordinates.lng, primarySpot.coordinates.lat],
        zoom: 15.8,
        duration: 700,
      })
    }
  }, [recenterSignal, primarySpot])

  useEffect(() => {
    if (focusTarget && focusTarget.signal > 0 && mapRef.current) {
      mapRef.current.flyTo({
        center: [focusTarget.lng, focusTarget.lat],
        zoom: 16,
        duration: 700,
      })
    }
  }, [focusTarget])

  if (mapError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#FFF8EC] text-center p-6">
        <p className="font-extrabold text-bark text-base">Không thể khởi tạo bản đồ WebGL trên thiết bị này</p>
        <p className="mt-1 text-sm text-ink">
          Bạn vẫn có thể xem thông tin chi tiết điểm nghỉ chân ở thẻ bên dưới.
        </p>
      </div>
    )
  }

  return <div ref={containerRef} className="w-full h-full" aria-label="Bản đồ Bóng Mát Hà Nội" />
}
