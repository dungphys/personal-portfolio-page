/** three sections of the site, corresponding to the route /swe, /ds-ml, and /phys */
export type Track = "swe" | "ds-ml" | "physics";

/** External link shown on the project (repo/paper) */
export interface ProjectLink {
    label: string,
    url: string,
};

/** interface for a single project */
export interface Project {
    slug: string, /** url segment, unique, also used as React key */
    track: Track, /** which track? */
    title: string, /** project title and card headline */
    summary: string, /** summary used on cards */
    year: string, /** published year */
    context: string, /** personal project, thesis, work publication */
    status: 'complete' | 'in-progress', /** 'in-progress', 'completed' */
    stack: string[], /** technologies used */
    links: ProjectLink[], /** repo/doi links; the first one is the card destination */
}

/** page-level copy of a track,
* the three pages don't hard-code strings
*/
export interface TrackMeta {
    id: Track, 
    path: string, /** route path */
    label: string, /** full label for headings and metadata */
    shortLabel: string, /** short label for navigation and chips */
    blurb: string, /** one line under track heading */
    description: string, /** meta description for the track page */
}

/***/
export const TRACKS: TrackMeta[] = [
    {
        id: "swe",
        path: "/swe",
        label: "Software Engineering",
        shortLabel: 'SWE',
        blurb: "System building.",
        description: "Software engineering projects: apps built to run",
    },
    {
        id: "ds-ml",
        path: "/ds-ml",
        label: "Data Science & Machine Learning",
        shortLabel: "Data & ML",
        blurb: "From raw signals to models you can defend.",
        description:"Data science and machine learning project: modelling choices and evaluation.", 
    },
    {
        id: "physics",
        path: "/phys",
        label: "Physics",
        shortLabel: "Physics",
        blurb: "Modelling and computation for physical systems",
        description: "Physics projects in high-energy quantum chromodynamics (QCD) and statistical mechanics.",
    },
]

/** projects in order */
export const projects: Project[] = [
    /** SWE */
    {
        slug: "portfolio",
        track: "swe",
        title: "Personal portfolio (what you are reading)",
        summary: "A static portfolio with three track pages and a personal favorites  corner that works without a backend. This is to develop my skills on React + Typescript, and to showcase my updated works in three tracks.",
        year: "2026",
        context: "personal project",
        status: "in-progress",
        stack: [
            "React", "TypeScript", "Vite", "CSS",
        ],
        links: [
            {
                label: 'Repository',
                url: 'https://github.com/dungphys/personal-portfolio-page',
            },
        ],
    },
    /** Data & ML */
    {
        slug: 'credit-risk',
        track: 'ds-ml',
        title: 'Creditworthiness Prediction with Low False-Positive Rates: A Comparative Study of Machine-Learning Classifiers',
        summary:
            'Using credit-risk data from 32,581 borrowers, the project compares decision tree, logistic regression and XGBoost classifiers for loan-default prediction. XGBoost performs best, reaching test ROC-AUC 0.946, PR-AUC 0.902, F1 0.838, precision 98.2% and recall 73.0%, beating the baselines mainly by cutting false positives rather than catching more defaults.',
        year: '2026',
        context: 'Personal project',
        status: 'complete',
        stack: ['Python', 'pandas', 'scikit-learn', 'XGBoost', 'SHAP', 'SciPy'],
        links: [
            {
                label: 'Repository',
                url: 'https://github.com/dungphys/CodeAlpha_CreditworthinessModelling',
            },
        ],
    },
    {
        slug: 'speech-emotion',
        track: 'ds-ml',
        title: 'What a CNN buys you over averaged MFCCs',
        summary:
            'This project compares classical and deep-learning emotion recognition from German Emo-DB speech, using speaker-independent splits and either summary MFCC statistics (for an SVC baseline) or full frame-level MFCC sequences (for 1D and 2D CNNs). The 1D CNN performs best with test accuracy 0.787 ± 0.034, UAR 0.779 ± 0.038 and macro-F1 0.776 ± 0.039, followed by the 2D CNN (accuracy 0.740, UAR 0.746, macro-F1 0.738), while the SVC baseline reaches only about 0.63 balanced accuracy and 0.60 macro-F1. Both CNNs clearly beat the classical baseline, though the small 123-sample test set and moderate overfitting leave the 1D-vs-2D difference inconclusive.',
        year: '2026',
        context: 'Personal project',
        status: 'complete',
        stack: ['Python', 'NumPy', 'PyTorch', 'scikit-learn'],
        links: [
            {
                label: 'Repository',
                url: 'https://github.com/dungphys/CodeAlpha_EmotionRecognition',
            },
        ],
    },
    /** Physics */
    {
        slug: 'proton-hotspot',
        track: 'physics',
        title: "Exclusive J/ψ production off a dilute proton within a refined hotspot description",
        summary:
            'This study revisits exclusive J/ψ production in electron–proton scattering within the QCD dipole model, refining the proton as a dilute system of gluonic hot spots. Beyond earlier studies, it includes event-by-event fluctuations in both the number of hot spots and their local saturation scales, plus the first relativistic corrections to the J/ψ wave function, and uses a Bayesian analysis of HERA data to constrain the model parameters. These additions significantly improve agreement with HERA data: saturation-scale fluctuations matter more than fluctuations in the number of hot spots, and the relativistic correction proves especially important for describing the observed power-law behavior of the incoherent cross section at large momentum transfer.',
        year: '2025',
        context: 'Physics research project',
        status: 'complete',
        stack: ['Python', 'NumPy', 'SciPy', 'Matplotlib', 'scikit-learn', 'emcee', 'C++'],
        links: [
            {
                label: 'Paper',
                url: 'https://journals.aps.org/prd/abstract/10.1103/rqhc-dfsf',
            },
        ],
    },
    {
        slug: 'neutrino-scattering',
        track: 'physics',
        title: "Inclusive and diffractive neutrino-nucleus scattering at high energy",
        summary:
            'This paper calculates the energy dependence of inclusive and diffractive neutrino–nucleus deep-inelastic scattering cross sections in the dipole picture at ultrahigh energies, using small-x nonlinear Balitsky–Kovchegov evolution. It predicts up to ~10% nuclear suppression in inclusive neutrino–oxygen scattering from nonlinear QCD dynamics, finds diffraction to be only a 1–4% contribution to the total cross section (with coherent and incoherent channels equally important), and shows that the |qq̄g⟩ Fock state of the W± and Z bosons can reach up to 40% of the diffractive cross section.',
        year: '2024',
        context: 'Physics research project',
        status: 'complete',
        stack: ['Python', 'NumPy', 'SciPy', 'Matplotlib', 'C++'],
        links: [
            {
                label: 'Paper',
                url: 'https://journals.aps.org/prd/abstract/10.1103/PhysRevD.110.114048',
            },
        ],
    },
    {
        slug: 'lecture-note',
        track: 'physics',
        title: "Scattering from an external field in quantum chromodynamics at high energies: From foundations to interdisciplinary connections",
        summary:
            'These lecture notes review how S-matrix elements factorize for particle scattering off an external field (a model for a large nucleus), writing the amplitude as a convolution of light-cone wave functions and Wilson-line correlators. Specializing to high-energy elastic onium scattering, they introduce the color dipole model, recast the squared wave function as a branching random walk, and treat scattering amplitudes as observables of that stochastic process. Using methods for general branching processes, they derive analytical asymptotics and exact large-rapidity expressions for onium–nucleus cross sections, from which electron–nucleus cross sections can be inferred.',
        year: '2025',
        context: 'Physics research project',
        status: 'complete',
        stack: ['Python', 'NumPy', 'Matplotlib'],
        links: [
            {
                label: 'Paper',
                url: 'https://scipost.org/10.21468/SciPostPhysLectNotes.92',
            },
        ],
    },
    {
        slug: 'coherent-diffraction-hera-eic',
        track: 'physics',
        title: "Rapidity gap distribution of diffractive small-xp events at HERA and at the EIC",
        summary:
            'This study resums contributions from large-invariant-mass diffractive final states to diffractive structure functions in the dipole picture using the Kovchegov–Levin equation, starting from a modified McLerran–Venugopalan model for the proton with free parameters fitted to HERA inclusive data and a proton density profile fitted to low-mass diffractive data. They obtain adequate agreement with HERA diffractive data in the moderately high-mass regime, find that HERA data prefer a proton shape steeper than a Gaussian, and generalize the initial conditions to nuclear targets via the optical Glauber model. For nuclei at future Electron-Ion Collider kinematics, they predict strong nuclear modifications in diffractive scattering, with Kovchegov–Levin evolution strongly affecting the Q^2 dependence of the diffractive cross section.',
        year: '2023',
        context: 'Physics research project',
        status: 'complete',
        stack: ['Python', 'NumPy', 'SciPy', 'Matplotlib', 'C++'],
        links: [
            {
                label: 'Paper',
                url: 'https://journals.aps.org/prd/abstract/10.1103/PhysRevD.108.114023',
            },
        ],
    },
    {
        slug: 'probabilistic-picture',
        track: 'physics',
        title: "Probabilistic picture for particle number densities in stretched tips of the branching Brownian motion",
        summary:
            String.raw`Using a stochastic picture of one-dimensional branching Brownian motion, the authors compute the probability density for the number of particles near the rightmost particle at a large time T, conditioned on that leading particle arriving at a prescribed position x_T far ahead of its typical position m_T. They recover the previously conjectured result that the typical particle density at distance Δ behind the leader, in the regime where both Δ and x_T − Δ − m_T are large, is suppressed relative to the mean by a factor ∼exp(−ζ Δ^{2/3}), and their expression for the particle-number distribution yields a value for the previously undetermined constant ζ.`,
        year: '2022',
        context: 'Physics research project',
        status: 'complete',
        stack: [],
        links: [
            {
                label: 'Paper',
                url: 'https://iopscience.iop.org/article/10.1209/0295-5075/aca699',
            },
        ],
    },
    {
        slug: 'monte-carlo',
        track: 'physics',
        title: "How to generate the tip of branching random walks evolved to large times",
        summary:
            'We present a Monte-Carlo simulation algorithm for one-dimensional branching random walks that keeps only the particles ending up within a fixed distance of the rightmost particle at a prescribed large time T, avoiding the exponential growth of the full particle population. Its complexity grows only linearly with T, and it can also condition on the rightmost particle arriving arbitrarily far ahead of its typical position; they demonstrate it by computing a tip observable for which no other practical method was known.',
        year: '2020',
        context: 'Physics research project',
        status: 'complete',
        stack: ['C', 'Python', 'NumPy', 'Matplotlib'],
        links: [
            {
                label: 'Paper',
                url: 'https://doi.org/10.1209/0295-5075/131/40002',
            },
        ],
    },
]

/** Track metadata by id */
export const getTrack = (id: Track): TrackMeta => {
    const track = TRACKS.find((item) => item.id === id)
    if (!track) throw new Error(`Unknown track: ${id}`)
    return track
}
/** get projects by track */
export const getProjectsByTrack = (track: Track): Project[] => projects.filter((project) => project.track === track);
