/** three sections of the site, corresponding to the route /swe, /ds-ml, and /phys */
export type Track = "swe" | "ds-ml" | "physics";

/** inline svg scene to draw for a project */
export type ArtworkVariant = 'interface' | 'risk' | 'neural-net' | 'bayes';
/** External link shown on the project (repo/paper)
 */
export interface ProjectLink {
    label: string,
    url: string,
};

/** one cell of the at-a-glance strip under a project title */
export interface ProjectFact {
    label: string,
    value: string,
};

/** one block of project body 
 * paragraphs for argument, bullets for lists
*/
export interface ProjectSection {
    title: string,
    paragraphs?: string[],
    bullets?: string[],
};

/** interface for a single project */
export interface Project {
    slug: string, /** url segment, unique */
    track: Track, /** which track? */
    title: string, /** project title and card headline */
    subtitle: string, /** project subtitle */
    summary: string, /** summary used on cards and metadata (max 2 lines)*/
    year: string, /** published year */
    context: string, /** personal project, thesis, work publication */
    role: string, /** role played */
    status: 'complete' | 'in-progress', /** 'in-progress', 'completed' */
    stack: string[], /** technologies used */
    links: ProjectLink[], /** repo/doi links */
    artwork: ArtworkVariant, /** scene drawn for the card and project banner */
    featured: boolean, /** fill homepage grid ?? */
    facts: ProjectFact[], /** short facts */
    sections: ProjectSection[], /** project */
    takeaways: string[], /** 2-3 lines highlighted */
    dataSources?: string[], /** relied datasets? */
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
        title: "The portfolio you are reading, built from one data file",
        subtitle: "React, TypeScript and CSS -- with every project page driven by typed content",
        summary: "A static single-page portfolio with three track pages, case studies, a light/dark theme and a contact form that works without a backend.",
        year: "2026",
        context: "personal project",
        role: "Design, content, front-end, testing, deployment",
        status: "in-progress",
        stack: [
            "React", "Typescript", "Vite", "CSS",
        ],
        links: [
            {
                label: 'Repository',
                url: 'https://github.com/dungphys/personal-portfolio-page',
            },
        ],
        artwork: "interface",
        featured: true,
        facts: [
            { label: 'Stack', value: 'React · TypeScript · Vite' },
            { label: 'Content', value: 'One typed data file' },
            { label: 'Routes', value: 'Home · 3 tracks · projects' },
            { label: 'Theme', value: 'Light and dark' },
        ],
        sections: [
            {
                title: 'The question',
                paragraphs: [
                    'A portfolio is usually a gallery: finished repos, screenshots, a list of tools. But the things I wanted to show are how a problem gets framed and how a system is structured.',
                    'Most of the work here is invisible: one typed data file drives every page, the theme is applied before first paint, and the contact form works with or without a backend. That is the point — the parts you do not notice are the parts that were designed.',
                ],
            },
            {
                title: 'How it is built',
                bullets: [
                    'Every project, track page, card and next-project link is derived from src/data/projects.ts; adding a project is one typed object, not a new page.',
                    'Three track pages share a single list component, filtered by track. The URL is the state, so a filtered view survives a reload.',
                    'Colour, type, spacing and radii live in CSS custom properties; light and dark themes swap a small set of tokens rather than restyling components.',
                    'A tiny inline script reads the saved theme before React mounts, so there is no flash of the wrong theme.',
                    'The contact form validates on blur and submit, moves focus to the first invalid field, and either posts JSON to an endpoint or opens a prefilled mail app.',
                    'Unit tests cover the data model and form logic; Playwright checks routing, filters, theme persistence and horizontal overflow at phone and desktop widths.',
                ],
            },
            {
                title: 'What was hard',
                paragraphs: [
                    'Choosing a project schema that fits a signal-processing study, a credit model, a speech model and a physics inference pipeline without becoming a bag of optional fields.',
                    'Keeping claims honest when a project is still running. The status field exists because "in progress" is a legitimate state, not a failure.',
                    'The mobile menu: deriving its open state from the route instead of an effect removed a class of bugs where the menu stayed open after navigation.',
                ],
            },
            {
                title: 'What I would do next',
                bullets: [
                    'Finish the remaining case studies and deploy behind SPA rewrites.',
                    'Add a generated PNG social card and verify the Open Graph preview.',
                    'Run Lighthouse and a screen-reader pass on every route.',
                ],
            },
        ],
        takeaways: [
            'A typed content layer is the difference between a portfolio and a pile of pages.',
            'Building the site is itself evidence of how I work.',
        ],
    },
    /** Data & ML */
    {
        slug: 'credit-risk',
        track: 'ds-ml',
        title: 'Flagging loan defaults without crying wolf',
        subtitle:
            'A credit-risk classifier where the interesting result is the precision–recall trade-off, not the accuracy.',
        summary:
            '32,581 borrowers, missingness that is not random, and an XGBoost model tuned to be right when it flags a default.',
        year: '2026',
        context: 'Personal project',
        role: 'Solo - data analysis, modelling, evaluation',
        status: 'complete',
        stack: ['Python', 'pandas', 'scikit-learn', 'XGBoost', 'SHAP', 'SciPy'],
        links: [
        {
            label: 'Repository',
            url: 'https://github.com/dungphys/CodeAlpha_CreditworthinessModelling',
        },
        ],
        artwork: 'risk',
        featured: true,
        facts: [
            { label: 'Dataset', value: '32,581 rows · 28 features' },
            { label: 'Class balance', value: '1 default : 3.58 repaid' },
            { label: 'Test ROC-AUC', value: '0.946' },
            { label: 'Precision / recall', value: '0.982 / 0.730' },
        ],
        sections: [
        {
            title: 'The question',
            paragraphs: [
                'The dataset is simulated — a credit-risk table built to resemble a real lender\'s book — so the question was not "can a model predict defaults" but "can it rank risk in a way a lender could act on". With about 78% of loans repaid, accuracy is a trap: a model that predicts "repaid" every time scores 0.782 and learns nothing.',
                'That reframes the job around the errors: a missed default and a false alarm do not cost the same, so the operating point matters more than the headline metric.',
            ],
        },
        {
            title: 'How it is built',
            bullets: [
                'Feature triage first: dropped city and state (high cardinality, weak signal) and demographic columns whose default rates were nearly identical across categories.',
                'Tested the missingness before imputing: Mann–Whitney U for numeric and chi-squared for categorical columns, with Benjamini–Hochberg correction. loan_int_rate looked MCAR; employment length looked MAR, so kNN imputation was defensible.',
                'Removed one of two ratio features correlated at roughly 1.0 for the logistic model, and engineered other_debt_to_income, high_lti, high_lti_x_rent and log-transformed amounts.',
                'Compared DummyClassifier and a shallow tree against logistic regression and a tuned XGBoost on a stratified 80/20 split, with the decision threshold chosen out-of-fold.',
                'Explained the winner with SHAP, aggregating one-hot columns back to their original features.',
            ],
        },
        {
            title: 'What the numbers say',
            paragraphs: [
                'On the 6,515-row test set, XGBoost reaches ROC-AUC 0.946 and average precision 0.902. At the F1-optimal threshold, precision on defaults is 0.982 and recall 0.730, with macro F1 0.900 and accuracy 0.938. The threshold was chosen out-of-fold (CV F1 0.846) and held on test (0.838), so it was not tuned on the test set.',
                'Against the shallow decision tree, the biggest gain is precision (+15.3 points): when the model raises a flag it is right about 98% of the time instead of 83%. The cost is visible too — about 383 false negatives against 19 false positives, i.e. it misses roughly a quarter of true defaults. That is a deliberate operating point, and the reason a cost-sensitive F-beta would be the next metric to report.',
            ],
        },
        {
            title: 'What I would do next',
            bullets: [
                'Report F-beta at the cost ratio a lender actually faces, instead of defaulting to F1.',
                'Add a calibration curve — precision at a threshold is not the same as a trustworthy probability.',
                'Re-run on a real, time-stamped book and audit performance across demographic groups.',
            ],
        },
        ],
        takeaways: [
            'Test why values are missing before choosing how to fill them.',
            'The right operating point comes from the cost of errors, not from the default 0.5 threshold.',
            'A model that is right 98% of the time it raises a flag can still miss a quarter of defaults — both facts belong in the summary.',
        ],
        dataSources: [
            'Dister, A. (2026). Credit Risk Dataset. Kaggle.',
        ],
    },
    {
        slug: 'speech-emotion',
        track: 'ds-ml',
        title: 'What a CNN buys you over averaged MFCCs',
        subtitle:
            'Speech emotion recognition on Emo-DB, from a hand-built feature pipeline to two CNN shapes.',
        summary:
            'A classical baseline and two convolutional models on the same speaker-independent split — and a clear answer about where the gain comes from.',
        year: '2026',
        context: 'CodeAlpha ML internship',
        role: 'Solo — feature extraction, models, evaluation',
        status: 'complete',
        stack: ['Python', 'NumPy', 'PyTorch', 'scikit-learn'],
        links: [
            {
            label: 'Repository',
            url: 'https://github.com/dungphys/CodeAlpha_EmotionRecognition',
            },
        ],
        artwork: 'neural-net',
        featured: true,
        facts: [
            { label: 'Dataset', value: 'Emo-DB · 10 speakers · 7 emotions' },
            { label: 'Features', value: '16 MFCCs + deltas, hand-built' },
            { label: 'SVC baseline', value: '0.63 balanced accuracy' },
            { label: '1D CNN', value: '0.787 accuracy · 0.779 UAR' },
        ],
        sections: [
        {
            title: 'The question',
            paragraphs: [
                'Emotion recognition from speech is a small-data problem with a large methodological trap: if the same speaker appears in training and test, the model can learn the person rather than the emotion. The comparison I cared about was narrower: does a model gain anything by seeing every frame of an utterance, instead of a mean and standard deviation per coefficient? And if it does, should the convolution run over time only, or over time and coefficient together?',
            ],
        },
        {
            title: 'How it is built',
            bullets: [
                'Loaded Emo-DB through audb and relaxed the dataset\'s confidence/naturalness filters (70% / 50%) to keep more utterances, while recording the trade-off.',
                'Implemented MFCC extraction by hand — pre-emphasis, 25 ms frames with a 10 ms hop, Hamming window, FFT, mel filterbank, log compression, DCT to 16 coefficients — plus delta features.',
                'Baseline: SVC on utterance-level means and standard deviations of MFCCs and deltas, with a grid over C and gamma, with and without PCA.',
                'Speaker-independent split: two held-out test speakers and two validation speakers (one male, one female each), with per-group standardisation and class weights.',
                'Two CNNs on the frame-level MFCC matrix: 1D filters over time (separate weights per coefficient) and 2D filters over time × coefficient; AdamW with cosine warmup, early stopping, time/frequency masking and Gaussian-noise augmentation.',
            ],
        },
        {
            title: 'What the numbers say',
            paragraphs: [
                'The SVC plateaus at about 0.63 balanced accuracy and 0.60 macro F1, and overfits sharply at high gamma; adding age and gender does not help. The 1D CNN reaches 0.787 ± 0.034 accuracy and 0.779 ± 0.038 UAR across five seeds, with 0.776 macro F1. The 2D CNN is lower (0.740 accuracy, 0.746 UAR) and less stable across epochs.',
                'The pattern fits the data: the coefficient axis is not a spatial axis, so shifting a filter along it assumes a symmetry that does not exist. Sadness, disgust and anger are recognised best; neutral is often read as boredom, and fear and happiness are the weakest classes. The test set holds only 123 utterances, so per-class numbers move by a few samples.',
            ],
        },
        {
            title: 'What I would do next',
            bullets: [
                'Nested cross-validation or a speaker-level bootstrap, so the uncertainty reflects speakers rather than five seeds on one split.',
                'Compare against a pretrained speech representation while keeping the hand-built pipeline as the interpretable baseline.',
                'Run an ablation on the augmentation and on the 95%-coverage truncation length.',
            ],
        },
        ],
        takeaways: [
            'Building the features by hand made every preprocessing decision inspectable — and debuggable.',
            '1D beat 2D because the two axes of an MFCC matrix mean different things.',
            'A 0.63 baseline is what makes 0.78 a result rather than a number.',
        ],
        dataSources: [
            'Burkhardt, F. et al. (2005). A database of German emotional speech (Emo-DB).',
        ],
    },
    /** Physics */
    {
        slug: 'proton-hotspot',
        track: 'physics',
        title: "Building a proton-hotspot model and inferring its parameter from cross-sections",
        subtitle:
            'A Gaussian-process emulator and MCMC over a hot-spot model, instead of running the physics code at every step.',
        summary:
            'Bayesian parameter inference for a proton hot-spot model: Latin-hypercube design, PCA + GP emulator, emcee chains and 95% credible intervals.',
        year: '2025',
        context: 'Physics research project',
        role: 'Emulator, MCMC, analysis, writing',
        status: 'complete',
        stack: ['Python', 'NumPy', 'SciPy', 'scikit-learn', 'emcee', 'pyDOE', 'C++'],
        links: [
            {
                label: 'Repository',
                url: 'https://github.com/dungphys/PhysicsEvolutions/tree/main/bayesian-analysis-hotspot-proton-main',
            },
        ],
        artwork: 'bayes',
        featured: true,
        facts: [
            { label: 'Model', value: 'Proton hot-spot parameters' },
            { label: 'Design', value: 'Latin hypercube over priors' },
            { label: 'Emulator', value: 'PCA + Gaussian process' },
            { label: 'Inference', value: 'emcee · 95% credible intervals' },
        ],
        sections: [
        {
            title: 'The question',
            paragraphs: [
                'The physics model is expensive: every parameter set means running compiled code to produce cross-section ratios. A standard MCMC chain needs tens of thousands of evaluations, so the practical question is how to sample a posterior without running the model at every step — and how to keep the emulator honest enough that the posterior still means something.',
            ],
        },
        {
            title: 'How it is built',
            bullets: [
                'The C++ code computes the observables for a scenario: no evolution, Nh evolution or rH evolution, with and without Nh/Qs fluctuations, and relativistic or non-relativistic wavefunctions.',
                'Latin-hypercube sampling (maximin) draws training points across the prior ranges.',
                'Observables are standardised, compressed with PCA, and emulated by a Gaussian process with an RBF kernel plus a white-noise term.',
                'emcee samples the posterior using the emulator; the chain restarts until the mean acceptance ratio clears 0.2.',
                'Outputs are 95% credible intervals, median and MAP parameter sets, and corner plots, with each scenario kept in its own directory for comparison.',
            ],
        },
        {
            title: 'What the pipeline produces',
            paragraphs: [
                'For each scenario the chain returns a posterior over the hot-spot parameters, not a single best fit: credible intervals, correlations between parameters, and a direct comparison of how the scenarios shift the posterior. The emulator is what makes that tractable — and its error is the first thing to check before reading the intervals.',
            ],
        },
        {
            title: 'What was hard',
            bullets: [
                'Scenario bookkeeping: parameter sets, priors and training data differ per scenario, and a mislabelled run is silent.',
                'Choosing how much variance the PCA must retain — too little and the emulator smooths away the signal, too much and the GP has to model noise.',
                'Acceptance tuning: emcee\'s default proposal can stall on correlated parameters, hence the restart loop.',
            ],
        },
        ],
        takeaways: [
            'Emulation is what turns an expensive model into a likelihood you can actually sample.',
            'In a Bayesian result the distribution is the answer; a single best-fit number hides the uncertainty.',
            'Priors and scenario choices are part of the result, not setup.',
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
/** project lookup */
export const getProjectBySlug = (slug: string): Project | undefined => projects.find((project) => project.slug === slug);
/** home page grid */
/** Home-page grid. Keep exactly four featured projects. */
export const getFeaturedProjects = (): Project[] =>
    projects.filter((project) => project.featured);

/** Next project within the same track, wrapping last → first. */
export const getNextProject = (slug: string): Project | undefined => {
    const current = getProjectBySlug(slug);
    if (!current) return undefined;
    const siblings = getProjectsByTrack(current.track);
    if (siblings.length < 2) return undefined;
    const index = siblings.findIndex((project) => project.slug === slug);
    return siblings[(index + 1) % siblings.length];
}
