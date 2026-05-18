import { Restaurant } from "@/types/restaurant";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function RestaurantPage({ params }: Props) {
  const { slug } = await params;

  const res = await fetch(
    `http://127.0.0.1:4000/restaurant/${slug}`,
    { cache: "no-store" }
  );

  const data: Restaurant | null = await res.json();

  if (!data) {
    return <div className="p-8">Restaurant not found</div>;
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6">{data.name}</h1>

      {data.menu.map((menu, i) =>
        menu.menu_category.map((category, j) => (
          <div key={`${i}-${j}`} className="mb-8">
            <h2 className="text-xl font-semibold mb-3">
              {category.name}
            </h2>

            <div className="bg-white rounded-lg shadow-sm">
              {category.menu_item.map((item) => (
                <div
                  key={item.item_id}
                  className="flex justify-between border-b last:border-none px-4 py-3"
                >
                  <span>{item.name}</span>
                  <span className="font-medium">
                    ${Number(item.price).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </main>
  );
}