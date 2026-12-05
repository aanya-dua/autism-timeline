import type { ReactNode } from 'react'

type Props = {
    children: ReactNode
}

function IEPDocument({ children }: Props) {
    return (
        <div className="h-full overflow-y-auto bg-white max-w-2xl mx-auto p-10 shadow-xl border border-gray-200">
            {children}
        </div>
    )
}

export default IEPDocument