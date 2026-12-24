import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Photo } from '@/components/ui/Photo'
import type { Destination } from '@/data/destinations'
import { FactList } from './FactList'

export function DestinationModal({ destination: d, onClose }: { destination: Destination; onClose: () => void }) {
  return (
    <Modal label={d.name} onClose={onClose}>
      <Photo id={d.slug} className="aspect-[2/1]" sizes="42rem" />
      <div className="p-6 md:p-8">
        <p className="font-medium text-moss">{d.region}</p>
        <h2 className="mt-1 text-3xl">{d.name}</h2>
        <p className="mt-4 leading-relaxed">{d.description[0]}</p>
        <FactList facts={d.facts} className="mt-6" />
        <p className="mt-6"><strong>Ең жақсы уақыты:</strong> {d.seasonLabel}. <strong>Ұзақтығы:</strong> {d.days}.</p>
        <Button to={`/destinations/${d.slug}`} className="mt-7">Толық бетін ашу</Button>
      </div>
    </Modal>
  )
}
