import Timeline from "./Timeline";

type Props = {
    onNext: () => void
    selectedYear: number
    setSelectedYear: (year: number) => void

}

function HomePage({ onNext, selectedYear, setSelectedYear }: Props) {
    return (
        <>
            <h1 className="mb-3">Timeline</h1>
            <h3 className="mb-26">Select a year to understand what autistic students experienced. Use the orange dots!</h3>
            <Timeline selectedYear={selectedYear} onSelect={setSelectedYear}></Timeline>
            <button className="btn block ml-auto" onClick={onNext}>Next →</button>
        </>
    )
}
export default HomePage