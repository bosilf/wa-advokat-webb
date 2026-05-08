import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import { PortableText } from "next-sanity";
import Image from "next/image";

export default async function EmployeePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const query = `*[_type == "employee" && slug.current == $slug][0]`;
  const data = await client.fetch(query, { slug });

  if (!data) return <div>Hittades inte...</div>;

  return (
    <main className="p-8">
      {data.image && (
        <Image
          src={urlFor(data.image).width(600).url()}
          alt={data.name || "Medarbetare"}
          width={600}
          height={400}
          className="rounded-lg mb-4 object-cover"
        />
      )}
      <h1 className="text-4xl font-bold">{data.name}</h1>
      <p className="text-xl text-gray-600">{data.role}</p>
      <div className="prose mt-6">
        <PortableText value={data.bio} />
      </div>
    </main>
  );
}