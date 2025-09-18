import Image from "next/image";

export default function HomePage() {
  return (
    <div className="space-y-6 text-center">
      <h2 className="text-3xl font-bold">Welcome to Delicious Restaurant</h2>
      <p className="text-lg text-gray-700">
        Taste the best food in town, cooked with love and fresh ingredients.
      </p>

      <div className="flex justify-center">
        <Image
          src="/food.jpg"
          alt="Delicious Food"
          width={600}
          height={400}
          className="rounded-2xl shadow-lg object-cover"
          priority
        />
      </div>

      <button className="mt-6 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700">
        View Menu
      </button>
    </div>
  );
}
