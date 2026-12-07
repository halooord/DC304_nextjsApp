export type Projects = { 
    slug: string;
    name: string;
    description: string;

};

export const projects: Projects[] = [
    {slug: "portfolio", name: "Portfolio", description: "My personal site built with Next.js." },
    {slug: "rentright", name: "RentRight", description: "A property rental management app" },
    {slug: "poultrystock", name:"Poultrystock", description: "A poultry inventory management app"},
];

export function getProjects(slug:string){
    return projects.find((p) => p.slug === slug);
}