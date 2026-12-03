// The price bands of the site, written once. The main menu ("By Budget") and the home page
// "Shop by budget" section both read this list, so they always show the same bands and links.
//
// - menuLabel: the label used in the menu and as the large row in the home section
// - href: the catalogue page with the price filter applied (the products page reads these)
// - range: the same range as numbers (rupees, null = open) for fetching that band's products
export const BUDGET_BANDS = [
  {
    menuLabel: "Under ₹1,000",
    href: "/products?max_price=1000",
    range: { min: null, max: 1000 },
  },
  {
    menuLabel: "₹1,000 to ₹2,500",
    href: "/products?min_price=1000&max_price=2500",
    range: { min: 1000, max: 2500 },
  },
  {
    menuLabel: "₹2,500 to ₹5,000",
    href: "/products?min_price=2500&max_price=5000",
    range: { min: 2500, max: 5000 },
  },
  {
    menuLabel: "₹5,000 to ₹10,000+",
    href: "/products?min_price=5000",
    range: { min: 5000, max: null },
  },
];
