
export const siteConfig = {
    name: "Anh Dung Le",
    firstName: "Anh Dung",
    lastName: "Le",
    firstRole: "Software Engineering",
    secondRole: "Machine Learning/AI",
    thirdRole: "Data Science",
    description: "I build software, models and analyses that turn open questions into clear answers.",
    email: "anh.d.le@outlook.com",
    location: "Finland",
    availability: "Open to projects & conversations - Open to work",
    url: "https://adl.example",
    socials: [
        {label: "GitHub", url: "https://github.com/dungphys"},
        {label: "LinkedIn", url: "https://www.linkedin.com/in/anh-d-le/"},
    ],
} as const;

export const primaryNav = [ 
    {label: "Home", to: "/"},
    {label: "SWE", to: "/swe"},
    {label: "Data & ML", to: "/ds-ml"},
    {label: "Physics", to: "/phys"},
    {label: "Favorites Corner", to: "/fav-corner"},
    {label: "About", to: "/about"},
] as const;
