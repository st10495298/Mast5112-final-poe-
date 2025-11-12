import { menuItems, MenuItem } from "../data/menuData";

// ✅ Add new item
export function addMenuItem(item: MenuItem) {
  menuItems.push(item);
}

// ✅ Remove item
export function removeMenuItem(name: string) {
  for (let i = 0; i < menuItems.length; i++) {
    if (menuItems[i].name === name) {
      menuItems.splice(i, 1);
      break;
    }
  }
}

// ✅ Filter by course (using while loop)
export function filterByCourse(course: string): MenuItem[] {
  let filtered: MenuItem[] = [];
  let i = 0;
  while (i < menuItems.length) {
    if (menuItems[i].course.toLowerCase() === course.toLowerCase()) {
      filtered.push(menuItems[i]);
    }
    i++;
  }
  return filtered;
}

// ✅ Calculate average price by course (using for loop)
export function calculateAverageByCourse(course: string): number {
  let total = 0;
  let count = 0;
  for (let item of menuItems) {
    if (item.course === course) {
      total += item.price;
      count++;
    }
  }
  return count > 0 ? parseFloat((total / count).toFixed(2)) : 0;
}

// ✅ Count total menu items (using for-in)
export function countMenuItems(): number {
  let count = 0;
  for (let index in menuItems) {
    count++;
  }
  return count;
}
