const svg = (s: string) => `data:image/svg+xml,${encodeURIComponent(s)}`

const iconPeople = svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="16" r="12" fill="#f97316"/><path d="M12 58c0-16 8-24 20-24s20 8 20 24" fill="#f97316"/></svg>')
const iconChart = svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="6" y="36" width="14" height="24" rx="2" fill="#f97316"/><rect x="25" y="16" width="14" height="44" rx="2" fill="#f97316"/><rect x="44" y="26" width="14" height="34" rx="2" fill="#f97316"/></svg>')
const iconGrowth = svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polyline points="8,52 24,32 40,40 56,12" fill="none" stroke="#f97316" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polygon points="48,8 60,8 60,20" fill="#f97316"/></svg>')
const iconClock = svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="none" stroke="#f97316" stroke-width="5"/><line x1="32" y1="32" x2="32" y2="14" stroke="#f97316" stroke-width="4" stroke-linecap="round"/><line x1="32" y1="32" x2="46" y2="38" stroke="#f97316" stroke-width="4" stroke-linecap="round"/></svg>')
const iconBook = svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M8 12l24 6 24-6v40l-24 6-24-6z" fill="none" stroke="#f97316" stroke-width="4" stroke-linejoin="round"/><line x1="32" y1="18" x2="32" y2="58" stroke="#f97316" stroke-width="4"/></svg>')

export type Stat = {
    id: string
    label: string
    value: string
    description?: string
    image?: string
}

export const STATS: Record<number, Stat[]> = {
    1972: [
        { id: 'education-rate', label: 'Students with disabilities receiving public education', value: '1 in 5', description: 'In 1970, U.S. schools educated only one in five kids with disabilities', image: iconPeople },
        { id: 'esea-1966', label: 'ESEA funded public schools to educate students with disabilities', value: '1966', image: iconBook },
        { id: 'hceea-1968', label: "Handicapped Children's Early Education Assistance Act", value: '1968', description: 'Funded early intervention for preschool students with disabilities and provided funding', image: iconBook },
        // TODO: 1 more stat needed to reach 4
    ],
    1982: [
        { id: 'eahca-1975', label: 'Education for All Handicapped Children Act passed', value: '1975', image: iconBook },
        { id: 'autism-olmsted', label: 'Autism rate in Olmsted County, Minnesota', value: '5.5 per 100,000', description: 'From 1980 to 1983', image: iconChart },
        { id: 'eha-students', label: 'Students aged 3-21 served under EHA', value: '4,144,000', description: 'In the 1980-81 school year', image: iconPeople },
        // TODO: 1 more stat needed to reach 4
    ],
    1994: [
        { id: 'autism-rate-1990s', label: 'Children with autism in the 1990s', value: '30 in 10,000', description: 'A 10x increase from the 1970s', image: iconGrowth },
        { id: 'male-disability-employment', label: 'Labor force participation among men ages 20\u201364 with severe disabilities', value: '31.8%', description: 'Compared with 92.4% for men without disabilities (late 1994)', image: iconChart },
        { id: 'female-disability-employment', label: 'Labor force participation among women ages 20\u201364 with severe disabilities', value: '27.7%', description: 'Compared with 76.7% for women without disabilities (late 1994)', image: iconChart },
        { id: 'youth-disability-labor', label: 'Labor force participation gap for younger people with disabilities (ages 18-44)', value: '>20 pts lower', description: 'By 1994, rates were more than 20 percentage points lower than those of typical peers', image: iconChart },
    ],
    2006: [
        { id: 'vr-increase', label: 'Increase in autistic individuals in Vocational Rehabilitation system', value: '121%', description: 'From 2002 to 2006', image: iconGrowth },
        { id: 'vr-employment-quality', label: 'Autism VR employment vs. other VR clients (2002-2006)', value: 'Higher rate', description: 'People with autism were more likely to become employed, but jobs were of lower quality: far lower hourly wages, far fewer hours per week', image: iconChart },
        // TODO: 2 more stats needed to reach 4
    ],
    2018: [
        { id: 'working-age', label: 'Autistic individuals entering working age each year', value: '50,000', image: iconPeople },
        { id: 'employment-rate', label: 'Autistic adults employed in the US and Canada', value: '~14%', image: iconChart },
        { id: 'job-seeking', label: 'Among 21\u201325 year olds with ASD looking for a paid job', value: '<30%', description: 'Approximately 22% found a job on their own', image: iconPeople },
        { id: 'job-search-duration', label: 'Average time for autistic individuals to find employment', value: '14 months', image: iconClock },
    ],
}
