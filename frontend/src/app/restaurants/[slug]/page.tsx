import RestaurantA from "@/restaurants/RestaurantA/RestaurantA";
import RestaurantB from "@/restaurants/RestaurantB/RestaurantB";

const restaurantMap = {
  "test-restaurant-a": RestaurantA,
  "test-restaurant-b": RestaurantB,
};

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function RestaurantPage({ params }: Props) {
  const { slug } = await params;

  const res = await fetch(
    `http://127.0.0.1:4000/restaurant/${slug}`,
    { cache: "no-store" }
  );

  const data = await res.json();

  if (!data) {
    return <div className="p-8">Restaurant not found</div>;
  }

  const Component =
    restaurantMap[slug as keyof typeof restaurantMap];

  if (!Component) {
    return <div className="p-8">Restaurant not implemented</div>;
  }

  return <Component data={data} />;
}