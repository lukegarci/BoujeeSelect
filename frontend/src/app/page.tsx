import Link from "next/link";

type Restaurant = {
  restaurant_id: string;
  name: string;
  slug: string;
};

export default async function Home() {
  const res = await fetch("http://127.0.0.1:4000/restaurants", {
    cache: "no-store",
  });

  const restaurants: Restaurant[] = await res.json();

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      {/* Title */}
      <h1 className="text-4xl font-bold mb-8">
        BoujeeSelect
      </h1>

      {/* Restaurant List */}
      <div className="grid gap-4">
        {restaurants.map((restaurant) => (
          <Link
            key={restaurant.restaurant_id}
            href={`/restaurants/${restaurant.slug}`}
            className="block bg-white p-4 rounded-lg shadow hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold">
              {restaurant.name}
            </h2>
          </Link>
        ))}
      </div>
    </main>
  );
}