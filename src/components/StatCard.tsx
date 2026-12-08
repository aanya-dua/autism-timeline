import type { Stat } from '../data/stats'

type Props = {
    stat: Stat
}

function StatCard({ stat }: Props) {
    return (
        <div className="bg-white rounded-lg shadow p-6 flex gap-6 items-center">
            <div className="flex-1">
                <p className="text-5xl font-bold">{stat.value}</p>
                <p className="text-lg">{stat.label}</p>
                {stat.description && <p className="text-sm mt-2">{stat.description}</p>}
            </div>
            {stat.image && (
                <img src={stat.image} alt={stat.label} className="w-1/4 object-contain" />
            )}
        </div>
    )
}

export default StatCard