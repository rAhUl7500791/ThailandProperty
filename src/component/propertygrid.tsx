import PropertyCard from "./propertycard";

interface Property {
  id: number;
  title: string;
  city: string;
  price: string;
  img: string;
}

interface Props {
  list: Property[];
}

export default function PropertiesGrid({ list }: Props) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {list.map((property) => (
        <PropertyCard key={property.id} p={property} />
      ))}
    </section>
  );
}
