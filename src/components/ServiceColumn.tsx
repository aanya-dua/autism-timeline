import type { ServiceSection } from '../data/services'
import ServiceCard from './ServiceCard'

type Props = {
    section: ServiceSection
}

function ServiceColumn({ section }: Props) {
    return (
        <div className="min-h-0 flex flex-col gap-3">
            <h2 className="font-display text-2xl text-center text-gray-800">
                {section.heading}
            </h2>

            <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-3">
                {section.items.map((item) => (
                    <ServiceCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    )
}

export default ServiceColumn
