import officeBg from '../assets/office.png'

export type Stat = {
    id: string
    label: string        // "Employment rate for autistic adults"
    value: string        // "15%" (a string so you can write "1 in 150")
    description?: string // optional extra context
    image?: string       // optional graph or picture
}

export const STATS: Record<number, Stat[]> = {
    1970: [
        { id: 'a', label: 'Placeholder', value: '??%', description: 'Fake for now' },
        { id: 'b', label: 'Placeholder graph', value: '??', image: officeBg },
    ],
    1980: [ /* ... */],
    2010: [ /* ... */],
}