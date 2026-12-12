import { YEARS } from "../data/Years.ts"

type Props = {
    selectedYear: number
    onSelect?: (year: number) => void
}

const first = YEARS[0]
const last = YEARS[YEARS.length - 1]

function position(year: number) {
    return ((year - first) / (last - first)) * 100
}

function nearestYear(value: number) {
    return YEARS.reduce((best, y) =>
        Math.abs(y - value) < Math.abs(best - value) ? y : best
    )
}

function Timeline({ selectedYear, onSelect }: Props) {
    return (
        <div className="mx-8 mt-8 mb-12">
            <div className="relative h-1.5 bg-gray-300 rounded-full">
                {/* dots */}
                {YEARS.map((year) => (
                    <button
                        key={year}
                        style={{ left: `${position(year)}%` }}
                        className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full transition-all duration-300 ${
                            year === selectedYear ? 'bg-orange-500 scale-125' : 'bg-orange-400'
                        }`}
                    />
                ))}

                {/* labels */}
                {YEARS.map((year) => (
                    <span
                        key={year}
                        style={{ left: `${position(year)}%` }}
                        className={`absolute top-6 -translate-x-1/2 text-sm transition-all duration-300 ${
                            year === selectedYear ? 'font-bold text-orange-600' : 'text-gray-400'
                        }`}
                    >
                        {year}
                    </span>
                ))}

                {/* moving thumb */}
                <div
                    style={{ left: `${position(selectedYear)}%` }}
                    className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-orange-500 ring-4 ring-orange-200 transition-[left] duration-500 ease-in-out pointer-events-none"
                />

                <input
                    type="range"
                    min={first}
                    max={last}
                    step={1}
                    value={selectedYear}
                    onChange={(e) => onSelect?.(nearestYear(Number(e.target.value)))}
                    disabled={!onSelect}
                    className="absolute left-0 -top-3 w-full h-8 opacity-0 cursor-pointer z-10 disabled:cursor-default"
                />
            </div>
        </div>
    )
}

export default Timeline
