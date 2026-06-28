import React from "react";
import ImageCard from "./ImageCard";
import "./Gallery.css";

// Local images bundled into the project. Importing them this way lets
// the build tool (Webpack/Vite) fingerprint and optimize each file.
import whitehavenSands from "../assets/images/whitehaven-sands.jpg";
import graniteSpires from "../assets/images/granite-spires.jpg";
import lakesidePines from "../assets/images/lakeside-pines.jpg";
import desertSwitchback from "../assets/images/desert-switchback.jpg";
import openPlains from "../assets/images/open-plains.jpg";
import coastalCliffline from "../assets/images/coastal-cliffline.jpg";

/**
 * Single source of truth for the gallery. Add, remove, or edit an
 * object here and the UI updates automatically — no JSX changes
 * needed anywhere else in the app.
 */
const imageData = [
  {
    id: "img-01",
    url: whitehavenSands,
    title: "Whitehaven Sands",
    description: "Pure silica sand meeting the turquoise edge of the sea.",
  },
  {
    id: "img-02",
    url: graniteSpires,
    title: "Granite Spires",
    description: "Early light catches the ridgeline above a quiet alpine valley.",
  },
  {
    id: "img-03",
    url: lakesidePines,
    title: "Lakeside Pines",
    description: "Still water doubling a stand of conifers at first light.",
  },
  {
    id: "img-04",
    url: desertSwitchback,
    title: "Desert Switchback",
    description: "A single road cutting through layered red rock terrain.",
  },
  {
    id: "img-05",
    url: openPlains,
    title: "Open Plains",
    description: "Wild grass rolling toward a horizon with no fences in sight.",
  },
  {
    id: "img-06",
    url: coastalCliffline,
    title: "Coastal Cliffline",
    description: "Waves working slowly against centuries of layered stone.",
  },
];

function Gallery() {
  return (
    <section className="gallery-section">
      <header className="gallery-header">
        <span className="gallery-eyebrow">Field Notes</span>
        <h1 className="gallery-title">Landscape Gallery</h1>
        <p className="gallery-subtitle">
          {imageData.length} places worth a longer look.
        </p>
      </header>

      <div className="gallery-grid">
        {imageData.map((image) => (
          <ImageCard
            key={image.id}
            url={image.url}
            title={image.title}
            description={image.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Gallery;
