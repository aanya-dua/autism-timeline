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

    //
    useEffect(() => {
        const timer = setTimeout(() => setFilled(true), 100)
        return () => clearTimeout(timer)
    }, [])

    return (
        <div className="h-full aspect-[9/16] shrink-0 bg-gray-900 rounded-[2rem] p-3 shadow-xl">
            <div className="h-full bg-white rounded-[1.4rem] p-4 overflow-y-auto flex flex-col gap-3 text-sm">
                <h2 className="text-lg font-bold">{job.title}</h2>
                <p>{job.description}</p>

                {FACTORS.map((factor, i) => (
                    <div key={factor}>
                        <div className="flex justify-between">
                            <span>{factor}</span>
                            <span>{ratings[factor]}/10</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-green-500 rounded-full transition-[width] duration-700 ease-out"
                                style={{
                                    width: filled ? `${ratings[factor] * 10}%` : '0%',
                                    transitionDelay: `${i * 300}ms`,
                                }}
                            />
                        </div>
                    </div>
                ))}

                <button
                    key={decided ? 'next' : 'apply'}
                    className="btn mt-auto animate-pop active:scale-95 transition-transform"
                    onClick={decided ? onNextJob : onApply}
                >
                    {decided ? 'Next Job' : 'Apply'}
                </button>
            </div>
        </div>
    )
}

export default PhoneScreen
