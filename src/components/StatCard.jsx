function StatCard({ title, value, color }) {
  return (
    <div className={`bg-white rounded-xl shadow-md p-6 border-l-8 ${color}`}>
      <h2 className="text-gray-500 text-lg">{title}</h2>
      <h1 className="text-4xl font-bold mt-2">{value}</h1>
    </div>
  );
}

export default StatCard;