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
            // TODO: change this data
            1972: [[2, 5], [1, 4], [3, 6], [0, 3], [0, 2]],
            1982: [[3, 6], [2, 5], [3, 7], [1, 4], [1, 4]],
            1994: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0]], // TODO: add 1994 ranges
            2006: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0]], // TODO: add 2006 ranges
        },
    },
    {
        id: 'coffee',
        title: 'Barista',
        description: 'Preparing and serving coffee, keeping the cafe clean.',
        background: coffeeBg,
        ranges: {
            1972: [[2, 4], [1, 3], [3, 5], [2, 4], [0, 1]],
            1982: [[3, 6], [2, 4], [4, 5], [2, 5], [0, 2]],
            1994: [[5, 8], [4, 7], [5, 8], [3, 5], [1, 3]],
            2006: [[5, 8], [5, 8], [6, 8], [3, 5], [3, 5]],
        },
    },
    {
        id: 'barber',
        title: 'Barber',
        description: '', // TODO: add description
        background: officeBg, // TODO: add proper background image
        ranges: {
            1972: [[1, 3], [2, 4], [3, 5], [3, 5], [0, 1]],
            1982: [[2, 4], [2, 4], [3, 5], [4, 5], [0, 2]],
            1994: [[4, 7], [4, 7], [5, 7], [2, 5], [1, 3]],
            2006: [[4, 7], [4, 8], [5, 7], [2, 5], [2, 6]],
        },
    },
    {
        id: 'construction-worker',
        title: 'Construction Worker',
        description: '', // TODO: add description
        background: officeBg, // TODO: add proper background image
        ranges: {
            1972: [[2, 4], [2, 4], [3, 5], [2, 4], [0, 1]],
            1982: [[2, 5], [2, 4], [4, 5], [2, 4], [0, 2]],
            1994: [[5, 8], [3, 6], [4, 7], [2, 4], [1, 3]],
            2006: [[5, 8], [3, 6], [5, 7], [2, 4], [3, 5]],
        },
    },
    {
        id: 'factory-work',
        title: 'Factory Work',
        description: '', // TODO: add description
        background: officeBg, // TODO: add proper background image
        ranges: {
            1972: [[3, 4], [1, 3], [3, 5], [3, 5], [0, 1]],
            1982: [[3, 6], [2, 4], [4, 5], [3, 5], [0, 2]],
            1994: [[3, 6], [4, 7], [5, 7], [2, 5], [1, 3]],
            2006: [[3, 6], [5, 8], [6, 7], [2, 5], [2, 6]],
        },
    },
    {
        id: 'retail',
        title: 'Retail',
        description: '', // TODO: add description
        background: officeBg, // TODO: add proper background image
        ranges: {
            1972: [[2, 4], [2, 4], [3, 5], [2, 4], [0, 1]],
            1982: [[3, 5], [2, 4], [3, 5], [2, 4], [0, 2]],
            1994: [[5, 8], [4, 7], [5, 8], [3, 5], [1, 3]],
            2006: [[5, 8], [4, 8], [5, 8], [3, 5], [3, 5]],
        },
    },
    {
        id: 'software-engineering',
        title: 'Software Engineering',
        description: '', // TODO: add description
        background: officeBg, // TODO: add proper background image
        ranges: {
            1972: [[0, 1], [2, 4], [3, 5], [3, 5], [0, 1]],
            1982: [[1, 2], [2, 4], [4, 5], [2, 4], [0, 2]],
            1994: [[5, 8], [4, 7], [5, 8], [2, 4], [1, 3]],
            2006: [[5, 8], [5, 8], [6, 8], [2, 4], [2, 6]],
        },
    },
    {
        id: 'auto-mechanic',
        title: 'Auto Mechanic',
        description: '', // TODO: add description
        background: officeBg, // TODO: add proper background image
        ranges: {
            1972: [[1, 2], [2, 4], [3, 5], [2, 4], [0, 1]],
            1982: [[1, 5], [2, 4], [3, 5], [2, 4], [0, 2]],
            1994: [[3, 6], [3, 6], [5, 8], [2, 4], [1, 3]],
            2006: [[3, 6], [4, 7], [5, 8], [2, 4], [3, 5]],
        },
    },
    {
        id: 'animal-caretaker',
        title: 'Animal Caretaker',
        description: '', // TODO: add description
        background: officeBg, // TODO: add proper background image
        ranges: {
            1972: [[2, 4], [1, 3], [3, 5], [3, 5], [0, 1]],
            1982: [[2, 6], [2, 4], [4, 5], [3, 5], [0, 2]],
            1994: [[4, 7], [4, 7], [5, 7], [2, 5], [1, 3]],
            2006: [[4, 7], [5, 8], [6, 7], [2, 5], [2, 6]],
        },
    },
    {
        id: 'scientific-research',
        title: 'Scientific Research',
        description: '', // TODO: add description
        background: officeBg, // TODO: add proper background image
        ranges: {
            1972: [[0, 1], [2, 4], [3, 5], [2, 4], [0, 1]],
            1982: [[0, 2], [2, 4], [3, 5], [2, 4], [0, 2]],
            1994: [[5, 8], [3, 6], [4, 7], [2, 4], [1, 3]],
            2006: [[5, 8], [4, 9], [5, 7], [2, 4], [3, 5]],
        },
    },
    {
        id: 'waiter',
        title: 'Waiter',
        description: '', // TODO: add description
        background: officeBg, // TODO: add proper background image
        ranges: {
            1972: [[2, 4], [2, 4], [3, 5], [3, 5], [0, 1]],
            1982: [[2, 5], [2, 4], [4, 5], [3, 5], [0, 2]],
            1994: [[5, 8], [4, 7], [5, 8], [3, 5], [1, 3]],
            2006: [[5, 8], [5, 7], [5, 8], [3, 5], [2, 6]],
        },
    },
]
