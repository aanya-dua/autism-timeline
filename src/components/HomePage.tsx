import Timeline from "./Timeline";

type Props = {
    onNext: () => void
    selectedYear: number
    setSelectedYear: (year: number) => void
}

function HomePage({ onNext, selectedYear, setSelectedYear }: Props) {
    return (
        <div className="h-full flex flex-col items-center justify-center gap-6">
            <h1>Timeline</h1>
            <h3>Select a year to understand what autistic students experienced. Use the orange dots!</h3>
            <div className="w-full max-w-3xl">
                <Timeline selectedYear={selectedYear} onSelect={setSelectedYear} />
            </div>
            <button className="btn" onClick={onNext}>Next →</button>
            <p className="mt-8 text-xl font-medium text-center text-gray-600 max-w-2xl leading-relaxed">
                To what extent have U.S. public schools adjusted and maintained programs to prepare autistic students for the workforce from the 1970s to the present?
            </p>
        </div>
    )
}
export default HomePage
