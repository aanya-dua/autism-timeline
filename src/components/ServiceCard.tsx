import type { ServiceItem } from '../data/services'

type Props = {
    item: ServiceItem
}

function ServiceCard({ item }: Props) {
    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col gap-2 shrink-0">
            {item.title && <h3 className="text-sm font-bold text-left">{item.title}</h3>}
            <ul className="list-disc pl-5 text-sm flex flex-col gap-1 text-gray-700">
                {item.points.map((point) => (
                    <li key={point}>{point}</li>
                ))}
            </ul>
            {item.image && (
                <img
                    src={item.image}
                    alt={item.title ?? ''}
                    className="w-full object-contain rounded-lg"
                />
            )}
        </div>
    )
}

export default ServiceCard
