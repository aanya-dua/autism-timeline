import Timeline from "./Timeline"
import StatCard from "./StatCard"
import { STATS } from "../data/stats"

type Props = {
    onNext: () => void
    onBack: () => void
    selectedYear: number
    setSelectedYear: (year: number) => void
}

function StatsPage({ onNext, onBack, selectedYear, setSelectedYear }: Props) {
    return (
        <div className="h-full flex flex-col gap-4">
            <h1 className="mb-3">Statistics</h1>
            <h3 className="mb-3">Real numbers about education for autistic students</h3>
            <div className="flex-1 min-h-0 grid grid-cols-2 grid-rows-2 gap-4">
                {STATS[selectedYear].map((stat) => (
                    <StatCard key={stat.id} stat={stat} />
                ))}
            </div>
            <div className="flex items-center gap-4">
                <button className="btn" onClick={onBack}>←</button>
                <div className="flex-1">
                    <Timeline selectedYear={selectedYear} onSelect={setSelectedYear} />
                </div>
                <button className="btn" onClick={onNext}>Next →</button>
            </div>
        </div>
    )
}
export default StatsPage