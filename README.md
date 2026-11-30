# CampusStore (`campusstore-mobile`)

CampusStore is a mobile campus-essentials browsing app built with Expo, Expo Router, React Native, and TypeScript. It helps students find everyday study supplies, lab gear, snacks, and campus essentials stocked on campus.

## Assignment 1 changes

- Scaffolded the `campusstore-mobile` Expo + TypeScript project using the default Expo Router `src/app/` structure.
- Configured `src/app/_layout.tsx` with a root `Stack` and `src/app/(tabs)/_layout.tsx` with `Home` and `Explore` tabs.
- Built the static CampusStore Home screen in `src/app/(tabs)/index.tsx` using `SafeAreaView`, a flex row header (`CampusStore`, tagline, and `North Block Campus` badge), an uncontrolled search `TextInput`, and a scrollable `ScrollView` containing the `Shop by Category` section and introductory store info.
- Updated `src/app/(tabs)/explore.tsx` to a clean CampusStore Explore screen.
- Removed unused template demo screens, components, hooks, CSS files, and demo images.

## Run locally

```bash
npm install
npx tsc --noEmit
npx expo start
```
