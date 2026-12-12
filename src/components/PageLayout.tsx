import type { ReactNode } from 'react'

type Props = {
    children: ReactNode
}

function PageLayout({ children }: Props) {
    return (
        <div className="h-screen flex flex-col">
            {/* top bars */}
            <div className="h-5 bg-red-400"></div>
            <div className="h-5 bg-orange-300"></div>

            {/* main content area */}
            <main className="flex-1 min-h-0 bg-amber-50 p-8">
                {children}
            </main>

            {/* bottom bars */}
            <div className="h-5 bg-emerald-400"></div>
            <div className="h-5 bg-emerald-700"></div>
        </div>
    )
}

export default PageLayout
