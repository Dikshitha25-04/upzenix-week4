export default function Dashboard() {
  const cards = [
    { title: "Users", value: 1200 },
    { title: "Tickets Sold", value: 540 },
    { title: "Revenue", value: "₹85,000" },
  ];

  return (
    <>
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 p-6 rounded shadow"
          >
            <h3>{card.title}</h3>
            <p className="text-2xl font-bold mt-2">{card.value}</p>
          </div>
        ))}
      </div>
    </>
  );
}


