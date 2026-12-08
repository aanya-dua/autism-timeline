import pecsImage1994 from '../assets/pecs-image-1994.png'
import educationForAll1972 from '../assets/education-for-all-1972.png'
import ivarLovaas from '../assets/ivar-lovaas.png'
import brianIwata from '../assets/brian-iwata.png'
import before1975 from '../assets/before-1975.png'
import publicSchool1972 from '../assets/public-school-1972.png'
import teacch1972 from '../assets/teacch-1972.png'
import publicSchool1982 from '../assets/public-school-1982.png'
import idea1990 from '../assets/idea-1990.png'
import iepInfographic1994 from '../assets/iep-infographic-1994.png'
import iepBook2004 from '../assets/iep-book-2004.png'
import rti from '../assets/rti.png'
import asan from '../assets/asan.png'
import projectSearch from '../assets/project-search.png'
import wioa from '../assets/wioa.png'
import lisaGoring from '../assets/lisa-goring.png'
import microsoft from '../assets/microsoft.png'

export type ServiceItem = {
    id: string
    title?: string
    points: string[]
    image?: string
}

export type ServiceSection = {
    id: string
    heading: string
    items: ServiceItem[]
}

export const SERVICES: Record<number, ServiceSection[]> = {
    1972: [
        {
            id: 'legal',
            heading: 'Legal Updates',
            items: [
                {
                    id: 'no-federal-action',
                    points: [
                        'Prior to and during 1972, no major federal actions were taken to support children with disabilities. Though autism was not a clinically recognized disability, researchers had already identified methods to help autistic individuals. The state of North Carolina added the TEACCH method in special education classrooms in public school.',
                    ],
                    image: before1975,
                },
            ],
        },
        {
            id: 'schools',
            heading: 'Public Schools',
            items: [
                {
                    id: 'schools-main',
                    points: [
                        'Public schools were legally allowed to and actively turned away children with disabilities. The majority of students with disabilities received no public education.',
                    ],
                    image: publicSchool1972,
                },
            ],
        },
        {
            id: 'research',
            heading: 'Outside Research',
            items: [
                {
                    id: 'teacch',
                    title: 'TEACCH Method',
                    points: [
                        'The TEACCH method was developed as an educational program for young autistic children by Dr. Eric Schopler and Dr. Robert Reichler in the University of North Carolina. Throughout the 1970s, the idea spread and was implemented in North Carolina public schools. Over the years, it gained recognition all over the world and was further researched and developed specifically to target employment for autistic individuals. A major advancement includes the 6 separate modules to work on organization, social, and emotional regulation skills in recent versions of the TEACCH method.',
                    ],
                    image: teacch1972,
                },
            ],
        },
    ],
    1982: [
        {
            id: 'legal',
            heading: 'Legal Updates',
            items: [
                {
                    id: 'eahca',
                    title: 'Education for All Handicapped Children Act (1975)',
                    points: [
                        'The Education for All Handicapped Children Act required schools to provide access to a free appropriate public education (FAPE) to all students with disabilities and introduced Individualized Education Plans (IEPs). IEPs were required for all students with disabilities. However, at this point in time autism was not recognized as an included disability.',
                    ],
                    image: educationForAll1972,
                },
                {
                    id: 'rowley',
                    title: 'Board of Education v. Rowley',
                    points: [
                        'This was a court case based on FAPE, centered around a deaf student, Rowley, being denied a sign language interpreter. The Supreme Court ruled that schools must provide individual instruction to benefit the child, but did not specify how much was "enough".',
                    ],
                },
            ],
        },
        {
            id: 'schools',
            heading: 'Public Schools',
            items: [
                {
                    id: 'schools-main',
                    points: [
                        'Public schools still had no required services for autistic students, since autism was still not recognized as a disability category. Autistic students labeled as another disability category sometimes received an IEP. The Education for All Handicapped Children Act legally required public schools to provide FAPE, so autistic students were no longer allowed to be denied education.',
                    ],
                    image: publicSchool1982,
                },
            ],
        },
        {
            id: 'research',
            heading: 'Outside Research',
            items: [
                {
                    id: 'lovaas',
                    title: 'Dr. O. Ivar Lovaas',
                    points: [
                        'Worked on emerging research about Applied Behavior Analysis (ABA) and Discrete Trial Instruction (DTI). These included strategies to reinforce positive behaviors by splitting work into discrete tasks and rewarding results.',
                    ],
                    image: ivarLovaas,
                },
                {
                    id: 'iwata',
                    title: 'Dr. Brian A. Iwata',
                    points: [
                        'Worked with colleagues on research about functional behaviors and how antecedents from the environment lead to behavior and actions.',
                    ],
                    image: brianIwata,
                },
            ],
        },
    ],
    1994: [
        {
            id: 'legal',
            heading: 'Legal Updates',
            items: [
                {
                    id: 'idea-1990',
                    title: 'IDEA (1990)',
                    points: [
                        'The Education for All Handicapped Children Act was renamed to the Individuals with Disabilities Education Act (IDEA). This required IEPs for all children with disabilities by the age of 16 and added autism as a recognized disability category. IDEA required IEPs to include services for an easier transition to the workforce. Previously, autistic students were often disregarded and excluded from support. The inclusion of autism as a disability category gave autistic students access to further resources and support, funded and mandated by the federal government.',
                    ],
                    image: idea1990,
                },
            ],
        },
        {
            id: 'schools',
            heading: 'Public Schools',
            items: [
                {
                    id: 'iep-requirements',
                    title: 'Requirements for IEPs in Public Schools',
                    points: [
                        'IEPs in public schools were required to include the following information:',
                        'Current levels of academic ability',
                        'Measurable annual goals for the child - academic and functional',
                        "How child's goals will be measured with periodic reports",
                        'Services being provided to the child',
                        'To what extent the child will participate in regular classes',
                        'The projected date to start services',
                    ],
                    image: iepInfographic1994,
                },
            ],
        },
        {
            id: 'research',
            heading: 'Outside Research',
            items: [
                {
                    id: 'division-teacch',
                    title: 'Division TEACCH',
                    points: [
                        'Division TEACCH, a program run by the University of North Carolina, offered programs for autistic children and adults, specifically in categories like social skills, emotional regulation, transition to adulthood, and adult mental health.',
                        '"Individuals who have been diagnosed with autism are not divorced from living in poverty or experiencing racism or dealing with other things that marginalized and vulnerable groups deal with in this society. When you are at the intersection of having a disability but also being a member of another marginalized group, then that can really affect your outcomes. Autism has no racial or ethnic boundaries, and neither should our research studies." - Brian Boyd, Professor in Education at the University of North Carolina',
                    ],
                },
                {
                    id: 'pecs',
                    title: 'Picture Exchange Communication System (PECS)',
                    points: [
                        'New technologies emerged for non-verbal autistic individuals to communicate their needs to others, using images and sentence structures to get a point across. This technology was first developed in 1985.',
                    ],
                    image: pecsImage1994,
                },
            ],
        },
    ],
    2006: [
        {
            id: 'legal',
            heading: 'Legal Updates',
            items: [
                {
                    id: 'idea-1997',
                    title: 'IDEA Update (1997)',
                    points: [
                        'Schools were now required to give students access to regular school curriculum and include them in state testing. Parents and families of students with disabilities were now further included in their child\'s education, and IEPs were required by the age of 14 instead of 16. Schools were also required to work with students on positive behavior and create plans to address this.',
                    ],
                },
                {
                    id: 'idea-2004',
                    title: 'IDEA Update (2004)',
                    points: [
                        'Response to Intervention (RTI) was introduced to identify disabilities including autism earlier before children fell behind. Public schools now require special education teachers with appropriate qualifications. Applied Behavior Analysis (ABA) was now included in provided services reinforcing positive behavior.',
                    ],
                    image: iepBook2004,
                },
            ],
        },
        {
            id: 'schools',
            heading: 'Public Schools',
            items: [
                {
                    id: 'iep-requirements',
                    title: 'Requirements for IEPs in Public Schools',
                    points: [
                        'Current levels of academic ability',
                        'Measurable annual goals for the child - academic and functional',
                        "How child's goals will be measured with periodic reports",
                        'Services being provided to the child',
                        'To what extent the child will participate in regular classes',
                        'The projected date to start services',
                    ],
                },
                {
                    id: 'rti',
                    title: 'Response to Intervention',
                    points: [
                        'RTI was used to identify disabilities earlier, giving students support earlier on.',
                    ],
                    image: rti,
                },
                {
                    id: 'transition-planning',
                    title: 'Transition Planning',
                    points: [
                        'Autistic students at the age of 16 had access to services to plan their career and further education after high school.',
                    ],
                },
            ],
        },
        {
            id: 'research',
            heading: 'Outside Research',
            items: [
                {
                    id: 'autism-speaks-asan',
                    title: 'Autism Speaks & ASAN',
                    points: [
                        'Autism Speaks, now a major organization that works on autism advocacy and funding research, was founded in 2005. Autism Self Advocacy Network (ASAN) was founded in 2006, with a goal to increase the voice of autistic people in conversations about autism.',
                    ],
                    image: asan,
                },
                {
                    id: 'project-search',
                    title: 'Project SEARCH',
                    points: [
                        'Project SEARCH began in 1996 with a goal to give people with disabilities access to competitive employment opportunities. The project grew to help over 55,000 people get into competitive careers. The organization ran a successful 9 month program to help public school students transition to the workforce.',
                    ],
                    image: projectSearch,
                },
            ],
        },
    ],
    2018: [
        {
            id: 'legal',
            heading: 'Legal Updates',
            items: [
                {
                    id: 'wioa',
                    title: 'Workforce Innovation and Opportunity Act (WIOA)',
                    points: [
                        'The WIOA was signed into law in 2014 to help job seekers gain access to training and education for employment. The act required vocational rehabilitation services that helped autistic students in high schools gain job counseling, work experience, and college prep.',
                    ],
                    image: wioa,
                },
            ],
        },
        {
            id: 'schools',
            heading: 'Public Schools',
            items: [
                {
                    id: 'iep-requirements',
                    title: 'Requirements for IEPs in Public Schools',
                    points: [
                        'Current levels of academic ability',
                        'Measurable annual goals for the child - academic and functional',
                        "How child's goals will be measured with periodic reports",
                        'Services being provided to the child',
                        'To what extent the child will participate in regular classes',
                        'The projected date to start services',
                    ],
                },
                {
                    id: 'rti',
                    title: 'Response to Intervention',
                    points: [
                        'RTI was used to identify disabilities earlier, giving students support earlier on.',
                    ],
                    image: rti,
                },
                {
                    id: 'transition-planning',
                    title: 'Transition Planning',
                    points: [
                        'Autistic students at the age of 16 had access to services to plan their career and further education after high school.',
                    ],
                },
                {
                    id: 'vocational-rehabilitation',
                    title: 'Vocational Rehabilitation (VR)',
                    points: [
                        'Schools provided access to real work experience and job counseling through VR and expanded Pre-Employment Transitional Services. This gave autistic individuals a higher chance of going to college and stable employment.',
                    ],
                },
            ],
        },
        {
            id: 'research',
            heading: 'Outside Research',
            items: [
                {
                    id: 'lisa-goring',
                    title: "Lisa Goring's Congressional Testimony",
                    points: [
                        'In 2016, Lisa Goring from Autism Speaks spoke about the research behind how small businesses were "uniquely fit" to employ autistic individuals. She emphasized that autistic individuals are capable of being employed, but don\'t get the necessary work experience to gain soft skills. Goring highlighted the need to change the narrative from hiring autistic individuals for diversity to using their unique skills to improve businesses.',
                    ],
                    image: lisaGoring,
                },
                {
                    id: 'neurodiversity-hiring',
                    title: 'Neurodiversity Hiring Programs',
                    points: [
                        'Major technology companies including Dell and Microsoft introduced programs to hire neurodivergent individuals, showing data that their unique abilities increased company revenue. Individuals on the autism spectrum were increasingly being hired for software engineering, data analysis, and cybersecurity. These companies also made an effort to make the work environment more accessible and inclusive for neurodivergent employees.',
                    ],
                    image: microsoft,
                },
            ],
        },
    ],
}
