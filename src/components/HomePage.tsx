type Props = {
    onNext: () => void
}

function HomePage({ onNext }: Props) {
    return (
        <>
            <h1>Home</h1>
            <button onClick={onNext}>Let's go!</button>
        </>
    )
}
export default HomePage