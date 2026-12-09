
import { projects } from "@/lib/projects";
import ProjectSearch from "./projects-search";

export default function ProjectsPage() {
  return (
    <main>
      <h1>My Projects</h1>

      <p>Here are some of my projects:</p>

      <ProjectSearch projects={projects} />
    </main>
  );
}
