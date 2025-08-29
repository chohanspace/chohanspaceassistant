import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/lib/data';

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-12 animate-fadeIn">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">Our Projects</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          From Earth's orbit to the outer reaches of the solar system, our work defines the next frontier.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </div>
    </div>
  );
}
