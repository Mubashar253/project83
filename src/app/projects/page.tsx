import Link from "next/link";

export default function ProjectsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4 text-green-600">Our Projects</h1>
      <p className="text-gray-700 mb-6">
        Take a look at some of our successful solar installations and energy
        projects:
      </p>
      <ul className="space-y-4">
        <li>
          <Link
            href="https://example.com/project1"
            target="_blank"
            className="text-blue-600 hover:underline"
          >
            🌞 Project 1 - Solar Rooftop for Homes
          </Link>
        </li>
        <li>
          <Link
            href="https://example.com/project2"
            target="_blank"
            className="text-blue-600 hover:underline"
          >
            ⚡ Project 2 - Solar for Industries
          </Link>
        </li>
        <li>
          <Link
            href="https://example.com/project3"
            target="_blank"
            className="text-blue-600 hover:underline"
          >
            🔋 Project 3 - Energy Storage Solutions
          </Link>
        </li>
      </ul>
    </div>
  );
}
