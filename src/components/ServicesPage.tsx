import { useState } from "react";
import IEPDocument from "./IEPDocument"
import Timeline from "./Timeline"

type Props = {
    selectedYear: number;
    onNext: () => void
    onBack: () => void
}

function ServicesPage({ selectedYear, onNext, onBack }: Props) {
    return (
        <div className="h-full flex flex-col gap-4">
            <h1 className="mb-3">Services</h1>
            <div className="flex-1 min-h-0">
                <IEPDocument>
                    <h2 className="text-2xl font-bold mb-4">Individualized Education Program</h2>
                    <p className="mb-4">Year: {selectedYear}</p>
                </IEPDocument>
            </div>
            <Timeline selectedYear={selectedYear} />
            <div className="flex justify-between">
                <button className="btn" onClick={onBack}>←</button>
                <button className="btn" onClick={onNext}>Next →</button>
            </div>
        </div>



    )
}

export default ServicesPage