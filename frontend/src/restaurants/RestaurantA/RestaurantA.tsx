import { Restaurant } from "@/types/restaurant";

type Props = {
  data: Restaurant;
};

export default function RestaurantA({ data }: Props) {
  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-6">{data.name}</h1>

      {data.menu.map((menu, i) =>
        menu.menu_category.map((category, j) => (
          <div key={`${i}-${j}`} className="mb-8">
            <h2 className="text-2xl mb-3">{category.name}</h2>

            <div className="border border-gray-700 rounded-lg">
              {category.menu_item.map((item) => (
                <div
                  key={item.item_id}
                  className="flex justify-between px-4 py-3 border-b last:border-none border-gray-700"
                >
                  <span>{item.name}</span>
                  <span>${Number(item.price).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </main>
  );
}