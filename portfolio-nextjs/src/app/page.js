import Image from "next/image";

export default function Home() {
  return (
    <main className="p-10 text-center">
      <Image
        src="/profile.jpg"
        alt="Photo profil"
        width={200}
        height={200}
        className="rounded-full mx-auto"
      />

      <h1 className="text-4xl font-bold mt-4">
        GUEI AMOS CARLOS
      </h1>

      <p className="mt-4 text-lg">
        Développeur Fullstack passionné par le web et les technologies modernes.
      </p>
    </main>
  );
}