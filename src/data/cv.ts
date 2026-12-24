/** Experience / Education / Skills data */
export interface ExperienceEntry {
    role: string,
    org: string,
    period: string,
    detail: string,
}

export interface EducationEntry {
    degree: string,
    school: string,
    period: string,
    detail: string,
}

export const bookExperience: ExperienceEntry[] = [
    {
        role: 'Independent Contractor',
        org: 'Mercor Intelligence',
        period: 'Oct 2025 - present',
        detail: 'Train AI models and evaluate AI responses based on domain knowledge.',
    },
    {
        role: 'Postdoctoral researcher',
        org: 'University of Jyväskylä',
        period: 'Sep 2022- Sep 2025',
        detail: 'Built phenomenological models of physical subatomic systems for description and prediction.',
    },
    {
        role: 'Postdoctoral researcher',
        org: 'CPHT, École polytechnique, IP Paris',
        period: 'Jan 2022 - Aug 2022',
        detail: 'Constructed a probabilistic model of rare configurations 1D branching Brownian motion.',
    },
]


export const bookEducation: EducationEntry[] = [
    {
        degree: 'M.Eng. Cloud-based Software Engineering',
        school: 'Vaasa University of Applied Sciences (VAMK), Finland',
        period: 'Sep 2026 — July 2027 (expected) ',
        detail: '',
    },
    {
        degree: 'Ph.D. Physics',
        school: 'École polytechnique, IP Paris, France',
        period: 'Oct 2018 - Dec 2021',
        detail: '',
    },
    {
        degree: 'M.Sc. Physics',
        school: 'École polytechnique, Université Paris-Saclay, France',
        period: 'Sep 2016 - Aug 2018',
        detail: '',
    },
    {
        degree: 'B.Sc. Physics',
        school: 'Hanoi University of Science, Vietnam National University (VNU-HUS), Vietnam',
        period: 'Sep 2009 - Oct 2013',
        detail: '',
    },
]