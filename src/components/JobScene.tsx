import employerWaiting from '../assets/employer-waiting.png'
import employerHappy from '../assets/employer-happy.png'
import employerNo from '../assets/employer-no.png'

const EMPLOYER_IMAGES: Record<Result, string> = {
    undecided: employerWaiting,
    hired: employerHappy,
    rejected: employerNo,
}

type Result = 'undecided' | 'hired' | 'rejected'

type Props = {
    background: string
    result: Result
}

const MESSAGES: Record<Result, string | null> = {
    undecided: null,
    hired: 'Welcome to the team!',
    rejected: "Sorry, you don't seem like the right fit.",
}

function JobScene({ background, result }: Props) {
    return (
        <div className="relative h-full w-full flex gap-4">
            {/* workplace image */}
            <div className="relative h-full w-2/3 overflow-hidden rounded-2xl shadow-md">
                <img
                    src={background}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                />
            </div>

            {/* employer*/}
            <div className="flex-1 min-w-0 h-full flex items-end justify-center">
                <img
                    src={EMPLOYER_IMAGES[result]}
                    alt="Employer"
                    className="max-h-[90%] max-w-full object-contain"
                />
            </div>

            {/* speech bubble*/}
            {MESSAGES[result] && (
                <div className={`absolute top-4 right-4 max-w-xs rounded-2xl px-5 py-3 shadow-lg font-semibold ${
                    result === 'hired'
                        ? 'bg-green-50 border-2 border-green-400 text-green-700'
                        : 'bg-red-50 border-2 border-red-300 text-red-600'
                }`}>
                    {MESSAGES[result]}
                </div>
            )}
        </div>
    )
}

export default JobScene
