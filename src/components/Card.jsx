function Card({ title, color }) {
  return (
    <div className="border-2 border-white-500 p-4 bg-black text-white">

      <div
        className="w-full h-48 flex items-center justify-center"
        style={{ backgroundColor: color }}
      >
        <span className="text-gray-500 text-xl">
          600 × 600
        </span>
      </div>

      <h2 className="mt-4 text-center text-lg">
        {title}
      </h2>

    </div>
  );
}

export default Card;