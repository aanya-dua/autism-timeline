import coffeeBg from '../assets/coffee-shop.png'
import barberShopBg from '../assets/barber-shop.png'
import constructionWorkBg from '../assets/construction-work.png'
import factoryWorkBg from '../assets/factory-work.png'
import retailBg from '../assets/retail.png'
import softwareBg from '../assets/software.png'
import autoMechanicBg from '../assets/auto-mechanic.png'
import animalCaretakerBg from '../assets/animal-caretaker.png'
import scienceBg from '../assets/science.png'
import waiterBg from '../assets/waiter.png'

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
        id: 'coffee',
        title: 'Barista',
        description: 'Makes coffee, tea, and snacks while keeping the cafe clean and helping customers.',
        background: coffeeBg,
        ranges: {
            1972: [[2, 4], [1, 3], [3, 5], [1, 3], [0, 1]],
            1982: [[3, 6], [2, 4], [4, 5], [1, 4], [0, 2]],
            1994: [[5, 8], [3, 5], [1, 3], [3, 5], [1, 3]],
            2006: [[1, 3], [3, 5], [3, 7], [3, 5], [3, 5]],
            2018: [[3, 6], [3, 5], [3, 7], [3, 5], [3, 6]],
        },
    },
    {
        id: 'barber',
        title: 'Barber',
        description: 'Cuts, fades, and styles hair and beards using clippers, scissors, and razors.',
        background: barberShopBg,
        ranges: {
            1972: [[1, 3], [2, 4], [3, 5], [1, 3], [0, 1]],
            1982: [[2, 4], [2, 4], [3, 5], [1, 4], [0, 2]],
            1994: [[4, 7], [3, 5], [2, 4], [3, 5], [1, 3]],
            2006: [[2, 4], [3, 5], [4, 8], [2, 5], [2, 6]],
            2018: [[3, 6], [3, 5], [4, 8], [3, 5], [3, 7]],
        },
    },
    {
        id: 'construction-worker',
        title: 'Construction Worker',
        description: 'Builds and repairs roads, homes, and buildings using heavy tools and physical labor.',
        background: constructionWorkBg,
        ranges: {
            1972: [[2, 4], [2, 4], [3, 5], [1, 3], [0, 1]],
            1982: [[2, 5], [2, 4], [4, 5], [1, 4], [0, 2]],
            1994: [[5, 8], [3, 5], [2, 4], [3, 5], [1, 3]],
            2006: [[4, 6], [3, 6], [3, 7], [2, 4], [3, 5]],
            2018: [[4, 6], [3, 6], [3, 7], [3, 5], [3, 6]],
        },
    },
    {
        id: 'factory-work',
        title: 'Factory Work',
        description: 'Runs machines, puts parts together, and checks products on an assembly line.',
        background: factoryWorkBg,
        ranges: {
            1972: [[3, 4], [1, 3], [3, 5], [1, 3], [0, 1]],
            1982: [[3, 6], [2, 4], [4, 5], [1, 4], [0, 2]],
            1994: [[3, 6], [3, 5], [5, 7], [2, 5], [1, 3]],
            2006: [[3, 6], [5, 6], [4, 8], [2, 5], [2, 6]],
            2018: [[3, 6], [5, 6], [4, 9], [3, 5], [3, 6]],
        },
    },
    {
        id: 'retail',
        title: 'Retail',
        description: 'Helps shoppers find what they need, stocks shelves, and works the cash register.',
        background: retailBg,
        ranges: {
            1972: [[2, 4], [2, 4], [3, 5], [1, 3], [0, 1]],
            1982: [[3, 5], [2, 4], [1, 3], [1, 4], [0, 2]],
            1994: [[5, 8], [3, 5], [5, 8], [3, 5], [1, 3]],
            2006: [[4, 7], [4, 6], [3, 7], [3, 5], [3, 5]],
            2018: [[4, 7], [4, 6], [3, 7], [3, 5], [3, 6]],
        },
    },
    {
        id: 'software-engineering',
        title: 'Software Engineering',
        description: 'Writes and tests code to build apps, websites, and computer programs.',
        background: softwareBg,
        ranges: {
            1972: [[0, 1], [2, 4], [3, 5], [1, 3], [0, 1]],
            1982: [[1, 2], [2, 4], [2, 4], [1, 4], [0, 2]],
            1994: [[5, 8], [3, 5], [5, 8], [2, 4], [1, 3]],
            2006: [[4, 6], [5, 8], [4, 8], [3, 5], [2, 6]],
            2018: [[3, 6], [5, 8], [4, 9], [3, 5], [3, 6]],
        },
    },
    {
        id: 'auto-mechanic',
        title: 'Auto Mechanic',
        description: "Figures out what's wrong with cars and fixes engines, brakes, and other parts.",
        background: autoMechanicBg,
        ranges: {
            1972: [[1, 2], [2, 4], [3, 5], [1, 3], [0, 1]],
            1982: [[1, 5], [2, 4], [2, 4], [1, 4], [0, 2]],
            1994: [[1, 3], [3, 5], [5, 8], [2, 4], [1, 3]],
            2006: [[3, 6], [4, 7], [3, 7], [3, 5], [3, 5]],
            2018: [[3, 6], [4, 7], [3, 8], [3, 5], [3, 6]],
        },
    },
    {
        id: 'animal-caretaker',
        title: 'Animal Caretaker',
        description: 'Feeds, walks, cleans up after, and looks after the health of animals.',
        background: animalCaretakerBg,
        ranges: {
            1972: [[2, 4], [1, 3], [3, 5], [1, 3], [0, 1]],
            1982: [[2, 6], [2, 4], [4, 5], [1, 4], [0, 2]],
            1994: [[2, 4], [3, 5], [5, 7], [2, 5], [1, 3]],
            2006: [[4, 7], [5, 6], [4, 8], [3, 5], [2, 6]],
            2018: [[4, 7], [5, 6], [4, 8], [3, 5], [3, 7]],
        },
    },
    {
        id: 'scientific-research',
        title: 'Scientific Research',
        description: 'Runs experiments and studies data to discover new things in science.',
        background: scienceBg,
        ranges: {
            1972: [[0, 1], [2, 4], [3, 5], [1, 3], [0, 1]],
            1982: [[0, 2], [2, 4], [3, 5], [1, 4], [0, 2]],
            1994: [[2, 4], [3, 5], [4, 7], [2, 4], [1, 3]],
            2006: [[4, 6], [4, 9], [3, 7], [2, 4], [3, 5]],
            2018: [[4, 6], [4, 9], [3, 8], [3, 5], [3, 6]],
        },
    },
    {
        id: 'waiter',
        title: 'Waiter',
        description: 'Takes orders, brings out food and drinks, and checks on tables at a restaurant.',
        background: waiterBg,
        ranges: {
            1972: [[2, 4], [2, 4], [3, 5], [1, 3], [0, 1]],
            1982: [[2, 5], [2, 4], [4, 5], [1, 4], [0, 2]],
            1994: [[5, 8], [4, 7], [5, 8], [3, 5], [1, 3]],
            2006: [[4, 6], [5, 7], [4, 8], [3, 5], [2, 6]],
            2018: [[4, 6], [5, 7], [4, 8], [3, 5], [3, 6]],
        },
    },
]
