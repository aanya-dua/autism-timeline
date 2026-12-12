import type { Stat } from '../data/stats'

type Props = {
    stat: Stat
}

function StatCard({ stat }: Props) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex gap-5 items-center">
            {stat.image && (
                <img src={stat.image} alt={stat.label} className="w-12 h-12 object-contain opacity-80" />
            )}
            <div className="flex-1 min-w-0">
                <p className="text-4xl font-bold text-orange-500">{stat.value}</p>
                <p className="text-sm text-gray-700 mt-1">{stat.label}</p>
                {stat.description && <p className="text-xs text-gray-500 mt-1">{stat.description}</p>}
            </div>
        </div>
    )
}

export default StatCard
