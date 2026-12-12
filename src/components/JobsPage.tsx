import JobScene from "./JobScene"
import Timeline from "./Timeline"
import { useEffect, useMemo, useState } from "react"
import { FACTORS, JOBS, generateRatings, type Job } from '../data/jobs'
import PhoneScreen from './PhoneScreen'

type Result = 'undecided' | 'hired' | 'rejected'

const JOBS_PER_ROUND = 5

type Props = {
    selectedYear: number
    setSelectedYear: (year: number) => void
    onNext: () => void
    onBack: () => void
}

function JobsPage({ selectedYear, setSelectedYear, onNext, onBack }: Props) {
    const [shuffledJobs, setShuffledJobs] = useState<Job[]>(() =>
        [...JOBS].sort(() => Math.random() - 0.5).slice(0, JOBS_PER_ROUND)
    )
    const [jobIndex, setJobIndex] = useState(0)
    const [result, setResult] = useState<Result>('undecided')
    const [hiredCount, setHiredCount] = useState(0)

    const done = jobIndex >= JOBS_PER_ROUND
    const job = shuffledJobs[Math.min(jobIndex, JOBS_PER_ROUND - 1)]

    useEffect(() => {
        setShuffledJobs([...JOBS].sort(() => Math.random() - 0.5).slice(0, JOBS_PER_ROUND))
        setJobIndex(0)
        setResult('undecided')
        setHiredCount(0)
    }, [selectedYear])

    const ratings = useMemo(
        () => generateRatings(job, selectedYear),
        [job, selectedYear]
    )

    function handleApply() {
        const total = FACTORS.reduce((sum, f) => sum + ratings[f], 0)
        const hired = total / FACTORS.length >= 5
        setResult(hired ? 'hired' : 'rejected')
        if (hired) setHiredCount(c => c + 1)
    }

    function handleNextJob() {
        setJobIndex(jobIndex + 1)
        setResult('undecided')
    }

    return (
        <div className="h-full flex flex-col gap-4">
            <h1 className="mb-3">Job Applications</h1>
            <div className="flex-1 min-h-0 flex gap-4">
                {/* left column: scene */}
                <div className="flex-1 min-w-0 flex flex-col gap-4">
                    <div className="flex-1 min-h-0">
                        <JobScene background={job.background} result={done ? 'undecided' : result} />
                    </div>
                </div>

                {/* right column: phone */}
                {done ? (
                    <div className="h-full w-60 shrink-0 bg-gray-900 rounded-[2rem] p-3 shadow-xl">
                        <div className="h-full bg-white rounded-[1.4rem] p-4 flex flex-col items-center justify-center gap-6 text-center">
                            <h2 className="text-lg font-bold text-gray-800">Job Search Complete!</h2>
                            <p className="text-5xl font-bold text-orange-500">{hiredCount} / {JOBS_PER_ROUND}</p>
                            <p className="text-gray-500">job offers received</p>
                        </div>
                    </div>
                ) : (
                    <PhoneScreen
                        key={jobIndex}
                        job={job}
                        ratings={ratings}
                        onApply={handleApply}
                        onNextJob={handleNextJob}
                        decided={result !== 'undecided'}
                    />
                )}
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
