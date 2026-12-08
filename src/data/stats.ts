export type Stat = {
    id: string
    label: string        // "Employment rate for autistic adults"
    value: string        // "15%" (a string so you can write "1 in 150")
    description?: string // optional extra context
    image?: string       // optional graph or picture
}

export const STATS: Record<number, Stat[]> = {
    1972: [
        { id: 'education-rate', label: 'Students with disabilities receiving public education', value: '1 in 5', description: 'In 1970, U.S. schools educated only one in five kids with disabilities' },
        { id: 'esea-1966', label: 'ESEA funded public schools to educate students with disabilities', value: '1966' },
        { id: 'hceea-1968', label: "Handicapped Children's Early Education Assistance Act", value: '1968', description: 'Funded early intervention for preschool students with disabilities and provided funding' },
        // TODO: 3 more stats needed to reach 6
    ],
    1982: [
        { id: 'eahca-1975', label: 'Education for All Handicapped Children Act passed', value: '1975' },
        // TODO: 5 more stats needed to reach 6
    ],
    1994: [
        { id: 'autism-rate-1990s', label: 'Children with autism in the 1990s', value: '30 in 10,000', description: 'A 10x increase from the 1970s' },
        { id: 'male-disability-employment', label: 'Labor force participation among men ages 20\u201364 with severe disabilities', value: '31.8%', description: 'Compared with 92.4% for men without disabilities (late 1994)' },
        { id: 'female-disability-employment', label: 'Labor force participation among women ages 20\u201364 with severe disabilities', value: '27.7%', description: 'Compared with 76.7% for women without disabilities (late 1994)' },
        // TODO: 3 more stats needed to reach 6
    ],
    2006: [
        { id: 'vr-increase', label: 'Increase in autistic individuals in Vocational Rehabilitation system', value: '121%', description: 'From 2002 to 2006' },
        // TODO: 5 more stats needed to reach 6
    ],
}
