// Project metadata used to render the homepage Projects section.
// Full case-study content for each project lives in its own component
// under src/Components/WorkBlocks - this file only drives the cards.
export const projects = [
    {
        slug: 'ubh',
        title: 'UNSW Bionic Heart (UBH)',
        oneLiner:
            'Total Artificial Heart research at UNSW Bionic Heart, where I work on wireless power and data transfer through the skin.',
        areas: ['Electronics', 'Biomedical'],
        tech: ['Altium', 'CAN Bus', 'Analog Front-End'],
        year: '2026',
        dates: 'March 2026 - Present',
        featured: true,
        cardImageClass: 'transcutaneous-data-transfer',
        // Child pages shown on the UBH hub. Add more entries here (and register
        // a component in ProjectDetail's SUBPAGES) to grow the hub.
        subpages: [
            {
                slug: 'tet',
                title: 'Transcutaneous Energy Transfer (TET)',
                oneLiner:
                    'Wireless transmission (transcutaneous) of data from implanted electronics without skin penetration (percutaneous driveline).',
                areas: ['Electronics'],
                tech: ['Altium', 'CAN Bus', 'Analog Front-End'],
                dates: 'March 2026 - Present',
            },
            {
                slug: 'presentation',
                title: 'Research Presentation',
                oneLiner:
                    'Presented the wireless data link research as a poster at ISMCS 2026 in China.',
                areas: ['Research'],
                tech: ['Poster', 'ISMCS 2026'],
                dates: '2026',
            },
        ],
    },
    {
        slug: 'morphing-aircraft-wing',
        title: 'Morphing Aircraft Wing',
        oneLiner:
            'A morphing wing system using compliant mechanisms to improve lift-to-drag ratio and reduce fuel-inefficient airfoil design.',
        areas: ['Mechanical', 'Electronics', 'Software'],
        tech: ['Solidworks', 'OnShape', 'C++', 'Additive Manufacturing'],
        year: '2024',
        dates: 'September - December 2024',
        featured: true,
        cardImageClass: 'morphing-aircraft-wing',
    },
    {
        slug: 'tinkering',
        title: 'Tinkering',
        oneLiner:
            'Small 3D-printed household fixes - custom watch holders and a coat hanger rack - designed and iterated in OnShape.',
        areas: ['Mechanical'],
        tech: ['OnShape', 'Solidworks', '3D Printing'],
        year: '2024 - 2025',
        dates: 'December 2024 - February 2025',
        featured: true,
        hidden: true,
        cardImageClass: 'tinkering',
    },
    {
        slug: 'micromouse',
        title: 'Micromouse',
        oneLiner: '',
        areas: [],
        tech: [],
        year: '',
        dates: '',
        featured: true,
        hidden: true,
        cardImageClass: 'micromouse',
    },
    {
        slug: 'project-beacon',
        title: 'Project Beacon',
        oneLiner:
            'A student-led, not-for-profit initiative running hands-on robotics workshops in NSW high schools, where students build, program and take home their own robot.',
        areas: ['Education', 'Electronics', 'Software'],
        tech: ['Arduino', '3D Printing', 'Circuitry'],
        year: '2025',
        dates: 'November 2025 - Present',
        featured: true,
        cardImageClass: 'project-beacon',
    },
    {
        slug: 'coming-soon',
        title: 'Coming Soon',
        oneLiner: 'More projects are on the way - check back soon.',
        areas: [],
        tech: [],
        featured: true,
        comingSoon: true,
        cardImageClass: 'coming-soon',
    },
];

export function getProjectBySlug(slug) {
    return projects.find((project) => project.slug === slug);
}

export function getSubpage(slug, subSlug) {
    return getProjectBySlug(slug)?.subpages?.find((sub) => sub.slug === subSlug);
}

export default projects;
