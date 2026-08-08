import React, { useState } from "react";

function ContentTile(props) {
  const [isHovering, setIsHovering] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleMouseOver = () => {
    setIsHovering(true);
  };

  const handleMouseOut = () => {
    setIsHovering(false);
  };

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <li
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseOut}
      style={{
        marginRight: 24,
        listStyle: "none",
      }}
    >
      <article>
        <section style={{ zIndex: 2 }}>
          <div>
            <img
              style={{
                height: 140,
                width: 248,
                borderRadius: 8,
                objectFit: "cover",
              }}
              src={props.poster}
              alt="poster"
            />

            <button
              onClick={handleFavorite}
              style={{
                marginTop: 8,
                padding: "7px 14px",
                borderRadius: 5,
                border: "none",
                cursor: "pointer",
                backgroundColor: isFavorite ? "#00a8e1" : "#333",
                color: "white",
                fontSize: 14,
              }}
            >
              {isFavorite ? "♥ Added to Favorites" : "＋ Add to Favorites"}
            </button>
          </div>
        </section>
      </article>
    </li>
  );
}

export default ContentTile;