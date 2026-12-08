import JobScene from "./JobScene"
import Timeline from "./Timeline"
import { useMemo, useState } from "react"
import { FACTORS, JOBS, generateRatings } from '../data/jobs'
import PhoneScreen from './PhoneScreen'

type Result = 'undecided' | 'hired' | 'rejected'

type Props = {
    selectedYear: number
    setSelectedYear: (year: number) => void
    onNext: () => void
    onBack: () => void
}

function JobsPage({ selectedYear, setSelectedYear, onNext, onBack }: Props) {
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

    function handleNextJob() {
        setJobIndex((jobIndex + 1) % JOBS.length)
        setResult('undecided')
    }

    return (
        <div className="h-full flex flex-col gap-4">
            <h1 className="mb-3">Job Applications</h1>
            <div className="flex-1 min-h-0 flex gap-4">
                {/* left column: scene + test button */}
                <div className="flex-1 min-w-0 flex flex-col gap-4">
                    <div className="flex-1 min-h-0">
                        <JobScene background={job.background} result={result} />
                    </div>
                </div>

                {/* right column: phone */}
                <PhoneScreen
                    key={jobIndex}
                    job={job}
                    ratings={ratings}
                    onApply={handleApply}
                    onNextJob={handleNextJob}
                    decided={result !== 'undecided'}
                />
            </div>

            {/* bottom row: back, timeline, next */}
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

export default JobsPage