# CampusStore (`campusstore-mobile`)

A mobile campus-essentials browsing app built with **Expo**, **Expo Router**, **React Native**, and **TypeScript**. Designed for students at **North Block Campus**, CampusStore provides quick category discovery, controlled search previewing, stack-based category navigation, and a two-column product catalog powered by local typed mock data.

## Tech Stack & Guardrails

- **Framework:** Expo SDK 58 (`expo-router`, `react-native`, `react-native-safe-area-context`, TypeScript strict mode)
- **Navigation:** Root `Stack` + bottom `Tabs` (`Home`, `Explore`) + dynamic `category/[id]` route
- **UI & State:** Core React Native components (`SafeAreaView`, `View`, `Text`, `TextInput`, `ScrollView`, `FlatList`, `Pressable`, `Image`, `Alert`), `StyleSheet.create`, and local `useState`
- **Data:** Strictly local typed mock arrays (`Category[]`, `Product[]`) — no external UI libraries, backend, auth, or advanced hooks

---

## Navigation Flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs) [headerShown: false]  ──▶ Tabs Navigator (src/app/(tabs)/_layout.tsx)
│   ├── Home tab (src/app/(tabs)/index.tsx)
│   └── Explore tab (src/app/(tabs)/explore.tsx)
└── category/[id] (src/app/category/[id].tsx) [Stack header + Back button]
```

- **Home (`/`):** Renders the `CampusStore` header, controlled search bar (`Clear` button and live `Searching for:` status), 2-column `CategoryCard` grid, and campus pickup details. Tapping a category navigates to `/category/[id]` on the root `Stack`.
- **Category (`/category/[id]`):** Opens outside the bottom tab bar with a dynamic header title (`category.name` or fallback `Category`). Uses an early return for unknown IDs (`Category not found`) and a 2-column `FlatList` (`ListHeaderComponent`, `ListEmptyComponent`) for valid categories.
- **Explore (`/explore`):** Clean CampusStore Explore screen accessible via the bottom tab bar.

---

## Project Structure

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

---

## TypeScript Models

Defined in [`src/data/categories.ts`](src/data/categories.ts) and [`src/data/products.ts`](src/data/products.ts):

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

---

## Milestone Showcase & Visual Evidence

### Assignment 1 — Static CampusStore Home & Explore (`assignment-1`)

- Scaffolded `campusstore-mobile` with Expo Router `(tabs)` layout and removed template demo boilerplate.
- Built the static Home screen in `SafeAreaView` with the horizontal header (`CampusStore`, `Ready for your next class`, `North Block Campus`), uncontrolled `TextInput`, scrollable campus info cards, and a clean `Explore CampusStore` tab.
- **Demo Video:** [Watch Assignment 1 Demo](docs/Demo/Assignment_1.mp4)

| Home Screen (`assign1_1.png`) | Explore Tab (`assign1_2.png`) |
| :---: | :---: |
| <img src="docs/Screenshots/assign1_1.png" width="220" alt="Assignment 1 Home Screen" /> | <img src="docs/Screenshots/assign1_2.png" width="220" alt="Assignment 1 Explore Screen" /> |

---

### Assignment 2 — Controlled Search & 2-Column Category Grid (`assignment-2`)

- Added controlled `searchQuery` state, conditional `Clear` button, and live `Searching for: <trimmed query>` feedback (without filtering items).
- Created `src/data/categories.ts` and reusable `CategoryCard` components arranged in a 2-column `flexWrap: 'wrap'` grid with `Alert.alert` feedback on tap.
- **Demo Video:** [Watch Assignment 2 Demo](docs/Demo/Assignment-2.mp4)

| 2-Column Category Grid (`assign2_1.png`) | Controlled Search & Clear (`assign2_2.png`) | Category Tap Alert (`assign2_3.png`) |
| :---: | :---: | :---: |
| <img src="docs/Screenshots/assign2_1.png" width="210" alt="Assignment 2 Category Grid" /> | <img src="docs/Screenshots/assign2_2.png" width="210" alt="Assignment 2 Controlled Search" /> | <img src="docs/Screenshots/assign2_3.png" width="210" alt="Assignment 2 Alert" /> |

---

### Assignment 3 — Dynamic Category Navigation (`assignment-3`)

- Configured the root `Stack` in `src/app/_layout.tsx` and added the dynamic `src/app/category/[id].tsx` route using `useRouter()` and `useLocalSearchParams<{ id: string }>()`.
- Dynamic Stack header updates to `category?.name ?? 'Category'`, bottom tabs remain visible only on tab screens, and invalid routes like `/category/999` safely render **Category not found**.
- **Demo Video:** [Watch Assignment 3 Demo](docs/Demo/Assignment-3.mp4)

| Stationery Route (`assign3_1.png`) | Snacks Route (`assign3_3.png`) | Invalid ID `/category/999` (`assign3_2.png`) |
| :---: | :---: | :---: |
| <img src="docs/Screenshots/assign3_1.png" width="210" alt="Assignment 3 Stationery Screen" /> | <img src="docs/Screenshots/assign3_3.png" width="210" alt="Assignment 3 Snacks Screen" /> | <img src="docs/Screenshots/assign3_2.png" width="380" alt="Assignment 3 Category Not Found" /> |

---

### Assignment 4 — Typed Products & `ProductCard` (`assignment-4`)

- Created `src/data/products.ts` with 12 original campus products (2 per category) including long product names to test 2-line truncation.
- Built `src/components/ProductCard.tsx` (`numberOfLines={2}`, quantity, `₹price`, accessible `ADD` button) and wired category filtering + `Alert.alert(product.name, 'Cart is coming soon')`.
- **Demo Video:** [Watch Assignment 4 Demo](docs/Demo/Assignment-4.mp4)

| Category Product List (`assign4_1.png`) | Product-Specific ADD Alert (`assign4_2.png`) |
| :---: | :---: |
| <img src="docs/Screenshots/assign4_1.png" width="220" alt="Assignment 4 Product List" /> | <img src="docs/Screenshots/assign4_2.png" width="220" alt="Assignment 4 ADD Alert" /> |

---

### Assignment 5 — 2-Column `FlatList` Catalog & Final Polish (`assignment-5`)

- Replaced `ScrollView` + `.map` in `src/app/category/[id].tsx` with a 2-column `FlatList` featuring `ListHeaderComponent` (banner + product count), `ListEmptyComponent` (tested via `Lab Essentials`, `id: '7'`), and an early-return `Category not found` view for invalid IDs.
- Redesigned `ProductCard` for crisp 2-column mobile alignment with consistent image heights, balanced footers, and refined small-screen header spacing.
- **Demo Video:** [Watch Assignment 5 Demo](docs/Demo/Assignment-5.mp4)

| 2-Column `FlatList` Catalog (`assign5_1.png`) | Empty Category State (`assign5_2.png`) |
| :---: | :---: |
| <img src="docs/Screenshots/assign5_1.png" width="220" alt="Assignment 5 Two-Column FlatList" /> | <img src="docs/Screenshots/assign5_2.png" width="220" alt="Assignment 5 Empty Lab Essentials Category" /> |

---

## Test Scenarios

| Scenario | Steps | Expected Result |
| --- | --- | --- |
| Valid categories | Tap `Stationery` (`1`), `Snacks` (`2`), `Study Gear` (`3`), `Bottles` (`4`), `Room Essentials` (`5`), or `Varsity Apparel` (`6`) on Home. | Opens `/category/[id]` in the root `Stack` (tabs hidden), sets header title to the category name, displays `2 products` in `ListHeaderComponent`, and renders 2-column `ProductCard` items with `numberOfLines={2}` and uniform image height. |
| Empty category | Tap `Lab Essentials` (`7`) on Home. | Opens `/category/7`, header shows `Lab Essentials`, `ListHeaderComponent` shows `0 products`, and `ListEmptyComponent` renders the friendly `No products right now` card. |
| Invalid ID | Open `/category/999` via web URL or deep link. | Early return triggers before `FlatList`; header falls back to `Category`; renders the distinct `Unknown Category` / `Category not found` card with **Back to Home** without crashing. |
| `ADD` alert | Tap `ADD` on any `ProductCard`. | Opens `Alert.alert` showing the exact `product.name` and `'Cart is coming soon'`; no cart state is created. |
| Search preview | Type `  snack  ` in the Home search bar, then tap `Clear`. | Displays `Clear` while nonempty, shows `Searching for: snack` for trimmed input without filtering categories, and resets cleanly when `Clear` is pressed. |
| Back & tab navigation | Tap **Back** from `/category/[id]`, or switch between **Home** and **Explore**. | **Back** returns to **Home** with bottom tabs restored; tab switching works cleanly across `Home` and `Explore`. |

---

## Run Locally

```bash
npm install
npx tsc --noEmit
npx expo start
```
