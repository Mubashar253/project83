import Image from "next/image";

export default function HomePage() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-8">
      <div className="space-y-4 max-w-xl">
        <h1 className="text-4xl font-extrabold text-green-600">
          Power Your Future with Solar Energy ☀️
        </h1>
        <p className="text-gray-700 text-lg leading-relaxed">
          Welcome to our Solar Energy platform. We provide professional
          installation, maintenance, and consultancy services to bring
          sustainable energy to your home and business.
        </p>
      </div>

      <div className="w-full md:w-1/2">
        <Image
          src="/Hassan.jpg"
          alt="Mubashar Hassan"
          width={500}
          height={400}
          className="rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
}
