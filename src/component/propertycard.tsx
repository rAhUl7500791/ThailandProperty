import sampleProperties from "@/data/sampleproperties";
interface Property {
  id: number;
  title: string;
  city: string;
  price: string;
  img: string;
}

export default function PropertyCard({ p }: { p: Property }) {
    console.log(sampleProperties);
    
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm">
      <img src={p.img} alt={p.title} className="w-full h-44 object-cover" />
      <div className="p-3">
        <div className="flex items-center justify-between">
          <div className="font-semibold text-black">{p.title}</div>
          <div className="text-sm text-black">{p.city}</div>
        </div>
        <div className="mt-2 text-black font-semibold">{p.price}</div>
        <div className="mt-3 flex items-center gap-2">
          <button className="px-3 py-1 rounded-md border text-black text-sm">Contact Owner</button>
          <button className="px-3 py-1 rounded-md bg-primary text-white text-sm">Book Visit</button>
        </div>
      </div>
    </div>
  );
}
