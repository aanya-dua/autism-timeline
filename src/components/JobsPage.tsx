import JobScene from "./JobScene"
import Timeline from "./Timeline"
import { useMemo, useState } from "react"
import { FACTORS, JOBS, generateRatings } from '../data/jobs'
import PhoneScreen from './PhoneScreen'

type Result = 'undecided' | 'hired' | 'rejected'

type Props = {
    selectedYear: number
    onNext: () => void
    onBack: () => void
}

function JobsPage({ selectedYear, onNext, onBack }: Props) {
    const [jobIndex, setJobIndex] = useState(0)
    const [result, setResult] = useState<Result>('undecided')

    const job = JOBS[jobIndex]

    const ratings = useMemo(
        () => generateRatings(job, selectedYear),
        [job, selectedYear]
    )

    function handleApply() {
        const total = FACTORS.reduce((sum, f) => sum + ratings[f], 0)
        setResult(total / FACTORS.length >= 5 ? 'hired' : 'rejected')
    }

    return (
        <div className="h-full flex flex-col gap-4">
            <div className="flex-1 min-h-0 flex gap-4">
                <div className="flex-1 min-w-0">
                    <JobScene background={job.background} result={result} />
                </div>
                <PhoneScreen
                    key={jobIndex}
                    job={job}
                    ratings={ratings}
                    onApply={handleApply}
                    disabled={result !== 'undecided'}
                />
            </div>

            {/* temporary test button */}
            <button
                className="btn"
                onClick={() => {
                    setJobIndex((jobIndex + 1) % JOBS.length)
                    setResult('undecided')
                }}
            >
                Next job
            </button>

            <Timeline selectedYear={selectedYear} />
            <div className="flex justify-between">
                <button className="btn" onClick={onBack}>←</button>
                <button className="btn" onClick={onNext}>Next →</button>
            </div>
        </div>
    )
}

export default JobsPage