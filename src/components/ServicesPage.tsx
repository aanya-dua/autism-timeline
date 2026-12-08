import Timeline from "./Timeline"
import ServiceColumn from "./ServiceColumn"
import { SERVICES } from "../data/services"

type Props = {
    selectedYear: number;
    setSelectedYear: (year: number) => void
    onNext: () => void
    onBack: () => void
}

function ServicesPage({ selectedYear, setSelectedYear, onNext, onBack }: Props) {
    return (
        <div className="h-full flex flex-col gap-4">
            {/* <h1 className="mb-3">Services</h1> */}
            <div className="h-full min-h-0 flex flex-col gap-4">
                <div className="flex-1 min-h-0 grid grid-cols-3 grid-rows-1 gap-8 overflow-hidden">
                    {SERVICES[selectedYear].map((section) => (
                        <ServiceColumn key={section.id} section={section} />
                    ))}
                </div>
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

export default ServicesPage