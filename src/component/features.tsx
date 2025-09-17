export default function Features() {
  const items = [
    { title: "List for free", desc: "Owners can list without paying brokerage." },
    { title: "Verified listings", desc: "Listings verified by our team." },
    { title: "Schedule visits", desc: "Book visits directly with owners." },
    { title: "Rental agreements", desc: "Download legal agreements." }
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((it, i) => (
          <div key={i} className="p-4 bg-white rounded-lg shadow-sm text-center">
            <div className="text-xl font-semibold mb-2">{it.title}</div>
            <div className="text-sm text-gray-600">{it.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
