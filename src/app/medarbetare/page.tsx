import Link from "next/link";
import { type SanityDocument } from "next-sanity";
import { client } from "@/sanity/client";
import Image from "next/image";
import { urlFor } from "@/sanity/image";


// Vi hämtar alla dokument av typen "employee"
// Vi plockar ut namn, roll och slug
const EMPLOYEES_QUERY = `*[
  _type == "employee"
  && defined(slug.current)
]|order(name asc){_id, name, role, slug, image, bio, educationList}`;

export default async function MedarbetarePage() {
  // Hämta datan från Sanity
  const employees = await client.fetch<SanityDocument[]>(EMPLOYEES_QUERY);

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">Våra medarbetare</h1>
      
      {/* Vi skapar ett rutnät (grid) för att visa medarbetarna */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {employees.map((employee) => (
          <Link 
            key={employee._id} 
            href={`/medarbetare/${employee.slug.current}`}
            className="group block border p-6 rounded-xl hover:border-blue-500 hover:shadow-md transition-all"
          >
            {employee.image && (
              <Image
                src={urlFor(employee.image).width(600).url()}
                alt={employee.name || "Medarbetare"}
                width={600}
                height={400}
                className="rounded-lg mb-4 object-cover"
              />
            )}
            {/* <Image
              src={urlFor(employee.image).url()}
              alt={employee.title}
              width={1600}
              height={900}
              priority
            /> */}
            <h2 className="text-2xl font-bold group-hover:text-blue-600 transition-colors">
              {employee.name}
            </h2>
            <p className="text-gray-600 mt-2">{employee.role}</p>
            <span className="text-blue-500 mt-4 inline-block font-medium">
              Läs mer →
            </span>
          </Link>
        ))}
      </div>

      {employees.length === 0 && (
        <p className="text-gray-500">Inga medarbetare hittades.</p>
      )}
    </main>
  );
}
