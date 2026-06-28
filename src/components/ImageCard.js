import React, { Fragment } from "react";
import "./ImageCard.css";

/**
 * ImageCard — reusable, presentational component.
 * Receives all data via props and renders nothing it wasn't given.
 * Drop it into any parent that supplies { url, title, description }.
 */
function ImageCard({ url, title, description }) {
  return (
    <Fragment>
      <article className="card">
        <div className="card-image-wrap">
          <img src={url} alt={title} className="card-image" loading="lazy" />
        </div>
        <div className="card-body">
          <h3 className="card-title">{title}</h3>
          <p className="card-description">{description}</p>
        </div>
      </article>
    </Fragment>
  );
}

export default ImageCard;
