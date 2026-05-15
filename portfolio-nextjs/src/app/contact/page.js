export default function Contact() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-4">
        Contact
      </h1>

      <form className="flex flex-col gap-4 max-w-md">

        <input
          type="text"
          placeholder="Nom"
          className="border p-2"
        />

        <input
          type="email"
          placeholder="Email"
          className="border p-2"
        />

        <textarea
          placeholder="Message"
          className="border p-2"
        />

        <button className="bg-black text-white p-2 rounded">
          Envoyer
        </button>

      </form>
    </div>
  );
}