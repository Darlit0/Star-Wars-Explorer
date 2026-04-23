import { memo } from "react";

interface CardProps {
  title: string;
  subtitle?: string;
  image?: string;
  onClick?: () => void;
}

function Card({ title, subtitle, image, onClick }: CardProps) {
  return (
    <div className="window" style={{ height: "100%" }} onClick={onClick} role="button" tabIndex={0}>
      <div className="title-bar">
        <div className="title-bar-content">
          <span className="title-bar-text">{title}</span>
        </div>
      </div>
      <div className="window-body" style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        {image && (
          <img
            src={image}
            alt={title}
            style={{ width: "100%", height: "120px", objectFit: "cover", marginBottom: "4px" }}
          />
        )}
        {subtitle && (
          <p style={{ fontSize: "12px", margin: "0", color: "#000080", fontWeight: "bold" }}>
            {subtitle}
          </p>
        )}
        <p style={{ fontSize: "14px", margin: "0", color: "#000000", flex: 1 }}>
          {title}
        </p>
        <button className="btn" style={{ width: "100%", marginTop: "8px" }}>
          Voir détails
        </button>
      </div>
    </div>
  );
}

export default memo(Card);