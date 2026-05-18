export type MenuItem = {
  item_id: string;
  name: string;
  price: number;
};

export type MenuCategory = {
  name: string;
  menu_item: MenuItem[];
};

export type Menu = {
  menu_category: MenuCategory[];
};

export type Restaurant = {
  name: string;
  menu: Menu[];
};