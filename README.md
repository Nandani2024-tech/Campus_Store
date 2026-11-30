# CampusStore (`campusstore-mobile`)

CampusStore is a mobile campus-essentials browsing app built with Expo, Expo Router, React Native, and TypeScript. It helps students find everyday study supplies, lab gear, snacks, and campus essentials stocked on campus.

## Assignment 1 changes

- Scaffolded the `campusstore-mobile` Expo + TypeScript project using the default Expo Router `src/app/` structure.
- Configured `src/app/_layout.tsx` with a root `Stack` and `src/app/(tabs)/_layout.tsx` with `Home` and `Explore` tabs.
- Built the static CampusStore Home screen in `src/app/(tabs)/index.tsx` using `SafeAreaView`, a flex row header (`CampusStore`, tagline, and `North Block Campus` badge), an uncontrolled search `TextInput`, and a scrollable `ScrollView` containing the `Shop by Category` section and introductory store info.
- Updated `src/app/(tabs)/explore.tsx` to a clean CampusStore Explore screen.
- Removed unused template demo screens, components, hooks, CSS files, and demo images.

## Assignment 2 changes

- Added `src/data/categories.ts` exporting the `Category` type and 6 campus-themed categories (`Stationery`, `Snacks`, `Study Gear`, `Bottles`, `Room Essentials`, and `Varsity Apparel`) with remote image URLs.
- Created `src/components/CategoryCard.tsx` using `Pressable`, `Image`, `Text`, typed props, and accessibility attributes (`accessibilityRole="button"` and `accessibilityLabel`).
- Extended `src/app/(tabs)/index.tsx` with controlled `searchQuery` state, a conditional `Clear` button, a conditional `Searching for: <trimmed query>` status line (without filtering data), and a 2-column `flexWrap: 'wrap'` grid rendering `CategoryCard` items that trigger `Alert.alert` on press.

## Assignment 3 changes

- Updated `src/app/_layout.tsx` so the root `Stack` wraps `(tabs)` (`headerShown: false`) and registers `category/[id]` with a Stack header.
- Kept `src/app/(tabs)/_layout.tsx` unchanged with the **Home** and **Explore** tabs visible only on tab screens.
- Created `src/app/category/[id].tsx` using `useLocalSearchParams<{ id: string }>()`, `categories.find(...)`, `<Stack.Screen options={{ title: category?.name ?? 'Category' }} />`, `SafeAreaView`, a category view ("Products Coming Next"), and a safe "Category not found" fallback screen for unknown IDs such as `/category/999`.
- Updated `src/app/(tabs)/index.tsx` to navigate via `useRouter()` (`router.push({ pathname: '/category/[id]', params: { id: category.id } })`) instead of `Alert.alert`.
- **Navigation flow:** Root `Stack` (`src/app/_layout.tsx`) -> `(tabs)` (`Home` / `Explore` tabs) -> tapping a `CategoryCard` on `Home` pushes `/category/[id]` onto the root `Stack` (hiding the bottom tab bar and showing the Stack header with Back) -> tapping Back pops back to `Home`.

## Assignment 4 changes

- Added `src/data/products.ts` exporting the `Product` type and 12 original campus products (2 per category across all 6 categories in `src/data/categories.ts`), including long product titles to exercise `numberOfLines={2}`.
- Created `src/components/ProductCard.tsx` displaying each product's `Image`, 2-line truncated `Text` name, `quantity`, `₹${product.price}`, and an accessible `ADD` `Pressable`.
- Extended `src/app/category/[id].tsx` to filter `products` by `categoryId === id`, display the category name and product count, render `ProductCard` items in a `ScrollView` with `categoryProducts.map`, trigger `Alert.alert(product.name, 'Cart is coming soon')` on `ADD`, and preserve the **Category not found** fallback for unknown IDs.

## Run locally

```bash
npm install
npx tsc --noEmit
npx expo start
```
