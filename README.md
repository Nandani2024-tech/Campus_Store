# CampusStore (`campusstore-mobile`)

CampusStore is a mobile campus-essentials browsing app built with Expo, Expo Router, React Native, and TypeScript. It helps students at North Block Campus browse study supplies, snacks, study gear, bottles, room essentials, varsity apparel, and lab essentials using local typed mock data.

## Navigation Flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs) [headerShown: false]  ──▶ Tabs Navigator (src/app/(tabs)/_layout.tsx)
│   ├── Home tab (src/app/(tabs)/index.tsx)
│   └── Explore tab (src/app/(tabs)/explore.tsx)
└── category/[id] (src/app/category/[id].tsx) [Stack header + Back button]
```

- **Home tab (`/`):** Displays the CampusStore header, controlled search bar (`Clear` button and `Searching for: <query>` preview), 2-column category grid (`CategoryCard`), and campus pickup info. Tapping any category pushes `/category/[id]` onto the root `Stack`.
- **Category screen (`/category/[id]`):** Opens inside the root `Stack` (hiding the bottom tab bar and showing a native Stack header with **Back**). Uses an early return for unknown IDs (`Category not found`) and renders a 2-column `FlatList` of `ProductCard` items with `ListHeaderComponent` and `ListEmptyComponent` for valid categories.
- **Explore tab (`/explore`):** Clean CampusStore Explore screen accessible from the bottom tab bar.

## Source Folder Structure

```text
src/
├── app/
│   ├── _layout.tsx
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   └── explore.tsx
│   └── category/
│       └── [id].tsx
├── components/
│   ├── CategoryCard.tsx
│   └── ProductCard.tsx
└── data/
    ├── categories.ts
    └── products.ts
```

## TypeScript Models

Defined in `src/data/categories.ts` and `src/data/products.ts`:

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Test Scenarios

| Scenario | Steps | Expected Result |
| --- | --- | --- |
| Valid categories | Tap `Stationery` (`1`), `Snacks` (`2`), `Study Gear` (`3`), `Bottles` (`4`), `Room Essentials` (`5`), or `Varsity Apparel` (`6`) on Home. | Opens `/category/[id]` in the root `Stack` (tabs hidden), sets header title to the category name, shows `2 products` in `ListHeaderComponent`, and renders 2-column `ProductCard` items with `numberOfLines={2}` and consistent image heights. |
| Empty category | Tap `Lab Essentials` (`7`) on Home. | Opens `/category/7`, header title shows `Lab Essentials`, `ListHeaderComponent` displays `0 products`, and `ListEmptyComponent` renders the friendly `No products right now` card. |
| Invalid ID | Open `/category/999` via web URL or deep link. | Early return triggers before `FlatList`; header title falls back to `Category`; renders the distinct `Unknown Category` / `Category not found` view with a **Back to Home** button without crashing. |
| ADD alert | Tap `ADD` on any `ProductCard`. | Opens `Alert.alert` with the exact `product.name` as the title and `'Cart is coming soon'` as the message; no cart state is modified. |
| Search preview | Type `  notebooks  ` in the Home search bar, then tap `Clear`. | Shows `Clear` button while nonempty, displays `Searching for: notebooks` for trimmed nonempty input (without filtering categories), and resets input + hides both when `Clear` is tapped. |
| Back navigation | Tap the header **Back** button from `/category/[id]`, or switch between **Home** and **Explore** tabs. | **Back** pops to the **Home** tab with the bottom tab bar visible; switching tabs navigates cleanly between `Home` and `Explore`. |

## Screenshots

Place app screenshots at the paths below:

- `images/screenshot-1.png` — Home screen with search and 2-column category grid
- `images/screenshot-2.png` — Category screen showing 2-column `FlatList` products

```markdown
![CampusStore Home](images/screenshot-1.png)
![CampusStore Category FlatList](images/screenshot-2.png)
```

## Milestones Completed

- **Assignment 1:** Static CampusStore Home (`SafeAreaView`, header row, uncontrolled `TextInput`, `ScrollView`) and Explore tab.
- **Assignment 2:** Controlled search state (`Clear` + `Searching for:`), `Category` mock data, and 2-column `CategoryCard` grid with `Alert`.
- **Assignment 3:** Root `Stack` + `(tabs)` navigation and dynamic `src/app/category/[id].tsx` route with invalid-ID fallback.
- **Assignment 4:** `Product` mock dataset (12 items across 6 categories), `ProductCard`, and filtered category product list.
- **Assignment 5:** Two-column `FlatList` (`ListHeaderComponent`, `ListEmptyComponent`), empty `Lab Essentials` category (`id: '7'`), early-return unknown ID view, two-column `ProductCard` sizing, small-screen polish, and updated documentation.

## Run Locally

```bash
npm install
npx tsc --noEmit
npx expo start
```
