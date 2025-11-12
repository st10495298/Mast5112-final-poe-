export interface MenuItem {
  name: string;
  description: string;
  price: number;
  course: string;
}

export let menuItems: MenuItem[] = [
  // ⭐ Starters
  { name: "Soup", description: "Creamy vegetable soup with croutons", price: 35, course: "Starters" },
  { name: "Garlic Bread", description: "Toasted baguette with garlic butter", price: 40, course: "Starters" },
  { name: "Chicken Wings", description: "Crispy fried wings with peri-peri sauce", price: 55, course: "Starters" },

  // 🍛 Mains
  { name: "Pap & Braai Meat", description: "Traditional South African meal with chakalaka", price: 90, course: "Mains" },
  { name: "Beef Stew", description: "Slow-cooked beef with vegetables and gravy", price: 110, course: "Mains" },
  { name: "Grilled Fish", description: "Lemon butter fish fillet served with rice", price: 100, course: "Mains" },

  // 🍰 Desserts
  { name: "Chocolate Cake", description: "Moist chocolate sponge with fudge icing", price: 45, course: "Desserts" },
  { name: "Ice Cream Sundae", description: "Vanilla ice cream topped with chocolate sauce", price: 38, course: "Desserts" },

  // ☕ Beverages
  { name: "Iced Tea", description: "Refreshing lemon-flavoured iced tea", price: 25, course: "Beverages" },
  { name: "Mango Smoothie", description: "Fresh mango blended with yogurt and honey", price: 35, course: "Beverages" },
  { name: "Coffee", description: "Freshly brewed hot coffee", price: 20, course: "Beverages" },
];
