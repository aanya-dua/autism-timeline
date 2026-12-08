import type { ServiceSection } from '../data/services'
import ServiceCard from './ServiceCard'

type Props = {
    section: ServiceSection
}

function ServiceColumn({ section }: Props) {
    return (
        <div className="min-h-0 flex flex-col gap-4">
            <h2 className="font-display text-3xl text-center">
                {section.heading}
            </h2>

            <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-4">
                {section.items.map((item) => (
                    <ServiceCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    )
}

export default ServiceColumn