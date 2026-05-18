import { Restaurant } from "@/types/restaurant";

type Props = {
  data: Restaurant;
};

export default function RestaurantB({ data }: Props) {
  return (
    <main className="min-h-screen bg-white text-gray-800">

      {/* ✅ HERO SECTION */}
      <div className="bg-gradient-to-r from-orange-100 to-yellow-100 p-12 text-center">
        <h1 className="text-5xl font-bold mb-4">
          {data.name}
        </h1>

        <p className="text-lg text-gray-600">
          Fresh flavors. Crafted daily.
        </p>
      </div>

      {/* ✅ MENU SECTION */}
      <div className="max-w-3xl mx-auto px-6 py-12">

        {data.menu.map((menu, i) =>
          menu.menu_category.map((category, j) => (
            <div key={`${i}-${j}`} className="mb-12">

              {/* CATEGORY TITLE */}
              <h2 className="text-2xl font-semibold mb-6 border-b pb-2">
                {category.name}
              </h2>

              {/* ITEMS */}
              <div className="space-y-6">
                {category.menu_item.map((item) => (
                  <div
                    key={item.item_id}
                    className="flex justify-between items-start"
                  >
                    <div>
                      <h3 className="font-semibold text-lg">
                        {item.name}
                      </h3>

                    </div>

                    <div className="ml-4 font-medium">
                      ${Number(item.price).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))
        )}

      </div>

    </main>
  );
}