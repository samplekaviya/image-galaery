# Landscape Gallery

A small React app demonstrating a reusable `ImageCard` component, driven
entirely by a data array.

## Project structure

```
image-gallery-app/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   └── images/              ← image files live here
│   │       ├── whitehaven-sands.jpg
│   │       ├── granite-spires.jpg
│   │       ├── lakeside-pines.jpg
│   │       ├── desert-switchback.jpg
│   │       ├── open-plains.jpg
│   │       └── coastal-cliffline.jpg
│   ├── components/
│   │   ├── ImageCard.js         ← reusable child component
│   │   ├── ImageCard.css
│   │   ├── Gallery.js           ← parent: owns data, maps to cards
│   │   └── Gallery.css
│   ├── App.js
│   ├── App.css
│   └── index.js
└── package.json
```

## Run it

```bash
cd image-gallery-app
npm install
npm start
```

Opens at http://localhost:3000.

## Adding a new image

1. Drop the image file into `src/assets/images/`.
2. In `src/components/Gallery.js`, import it at the top:
   ```js
   import myNewPhoto from "../assets/images/my-new-photo.jpg";
   ```
3. Add an object to the `imageData` array:
   ```js
   {
     id: "img-07",
     url: myNewPhoto,
     title: "My New Photo",
     description: "A short description of the scene.",
   },
   ```

That's it — no other file needs to change. `Gallery.js` maps over the
array and renders a new `<ImageCard />` automatically.

## Notes

- The bundled images are original generated illustrations (not stock
  photos), so there are no licensing concerns — swap them for your own
  photos at any time using the steps above.
- `ImageCard` is purely presentational — it only renders the `url`,
  `title`, and `description` props it receives, so it can be reused
  anywhere you have that shape of data.
