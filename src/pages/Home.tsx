export default function Home() {
  return (
    <main style={{ padding: "8px" }}>
      <div className="window">
        <div className="title-bar">
          <div className="title-bar-content">
            <span className="title-bar-text">Accueil - Star Wars Explorer</span>
          </div>
        </div>
        <div className="window-body" style={{ padding: "12px" }}>
          <p style={{ fontSize: "14px", color: "#000000", marginBottom: "12px" }}>
            Star Wars Explorer est une application qui vous permet d'explorer le monde de Star Wars.
          </p>
          <fieldset style={{ padding: "8px", marginBottom: "12px" }}>
            <legend style={{ fontWeight: "bold", color: "#000080" }}>Sections disponibles</legend>
            <ul style={{ listStyleType: "disc", marginLeft: "20px", color: "#000000" }}>
              <li>Films - Consultez tous les films Star Wars</li>
              <li>Personnages - Découvrez les héros et villains</li>
              <li>Planètes - Explorez les mondes de l'univers Star Wars</li>
            </ul>
          </fieldset>
          <p style={{ fontSize: "12px", color: "#666666", fontStyle: "italic" }}>
            Utilisez le menu de navigation en haut pour accéder aux différentes sections.
          </p>
        </div>
      </div>
    </main>
  );
}