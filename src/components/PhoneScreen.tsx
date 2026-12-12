import { useEffect, useState } from 'react'
import { FACTORS, type Job, type Ratings } from '../data/jobs'

type Props = {
    job: Job
    ratings: Ratings
    onApply: () => void
    onNextJob: () => void
    decided: boolean
}

function PhoneScreen({ job, ratings, onApply, decided, onNextJob }: Props) {
    const [filled, setFilled] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => setFilled(true), 100)
        return () => clearTimeout(timer)
    }, [])

    return (
        <div className="h-full w-60 shrink-0 bg-gray-900 rounded-[2rem] p-3 shadow-xl">
            <div className="h-full bg-white rounded-[1.4rem] p-4 overflow-y-auto flex flex-col gap-3 text-sm">
                <h2 className="text-lg font-bold text-gray-800">{job.title}</h2>
                <p className="text-gray-500 text-xs">{job.description}</p>

                {FACTORS.map((factor, i) => (
                    <div key={factor}>
                        <div className="flex justify-between text-xs text-gray-600">
                            <span>{factor}</span>
                            <span className="font-semibold">{ratings[factor]}/10</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className="h-full rounded-full transition-[width] duration-700 ease-out"
                                style={{
                                    width: filled ? `${ratings[factor] * 10}%` : '0%',
                                    transitionDelay: `${i * 300}ms`,
                                    backgroundColor: ratings[factor] >= 7 ? '#22c55e' : ratings[factor] >= 4 ? '#f59e0b' : '#ef4444',
                                }}
                            />
                        </div>
                    </div>
                ))}

                <button
                    key={decided ? 'next' : 'apply'}
                    className="btn mt-auto animate-pop active:scale-95 transition-transform text-sm"
                    onClick={decided ? onNextJob : onApply}
                >
                    {decided ? 'Next Job' : 'Apply'}
                </button>
            </div>
        </div>
    )
}

export default PhoneScreen
