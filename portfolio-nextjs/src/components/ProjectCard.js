import Image from "next/image";

export default function ProjectCard({ title, image, description }) {
  return (
    <div className="border p-4 rounded-lg shadow-md">
      <Image
        src={image}
        alt={title}
        width={400}
        height={200}
      />

      <h2 className="text-2xl font-bold mt-4">{title}</h2>

      <p className="mt-2">{description}</p>
    </div>
  );
}