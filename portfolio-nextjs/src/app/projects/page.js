import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Mes Projets
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        <ProjectCard
          title="Application Todo"
          image="/project1.png"
          description="Une application de gestion de tâches."
        />

        <ProjectCard
          title="Site E-commerce"
          image="/project2.png"
          description="Un mini site de vente en ligne."
        />

      </div>
    </div>
  );
}