# Amőba – Expo Android app

Magyar nyelvű, kétjátékos amőba alkalmazás React Native és Expo használatával.

## Funkciók
- 3×3-as játéktábla, két játékos egy készüléken
- X és O jelek, győzelem és döntetlen felismerése
- Játékosonkénti pontszámok
- Új játék és pontszámok törlése
- Sötét megjelenés

## Fejlesztői indítás

```bash
npm install
npx expo start
```

## Android APK készítése

```bash
npx eas-cli@latest build --platform android --profile preview
```

Az APK-fájl az EAS Build befejezése után tölthető le az Expo build oldaláról.
