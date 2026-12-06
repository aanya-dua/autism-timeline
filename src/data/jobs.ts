import officeBg from '../assets/office.png'
import coffeeBg from '../assets/coffee-shop.png'

export const FACTORS = [
    'Skills & Competence',
    'Emotional Regulation',
    'Problem-Solving',
    'Self-Awareness & Advocacy',
    'Work Experience',
] as const

export type Factor = typeof FACTORS[number]
export type Range = [number, number]
export type FactorRanges = [Range, Range, Range, Range, Range]
export type Ratings = Record<Factor, number>

function randomBetween(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

export function generateRatings(job: Job, year: number): Ratings {
    const ranges = job.ranges[year]
    const ratings = {} as Ratings
    FACTORS.forEach((factor, i) => {
        const [min, max] = ranges[i]
        ratings[factor] = randomBetween(min, max)
    })
    return ratings
}

export type Job = {
    id: string
    title: string
    description: string
    background: string
    ranges: Record<number, FactorRanges> //key = year
}

export const JOBS: Job[] = [
    {
        id: 'office',
        title: 'Office Assistant',
        description: 'Filing, answering phones, and data entry.',
        background: officeBg,
        ranges: {
            //TODO: change this data
            1970: [[2, 5], [1, 4], [3, 6], [0, 3], [0, 2]],
            1980: [[3, 6], [2, 5], [3, 7], [1, 4], [1, 4]],

            2010: [[4, 8], [3, 7], [4, 8], [3, 7], [3, 7]],
        },
    },
    {
        id: 'coffee',
        title: 'Barista',
        description: 'Preparing and serving coffee, keeping the cafe clean.',
        background: coffeeBg,
        ranges: {
            //TODO: change this data
            1970: [[2, 5], [1, 4], [3, 6], [0, 3], [0, 2]],
            1980: [[3, 6], [2, 5], [3, 7], [1, 4], [1, 4]],
            2010: [[4, 8], [3, 7], [4, 8], [3, 7], [3, 7]],
        }
    }
]
