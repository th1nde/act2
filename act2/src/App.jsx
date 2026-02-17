import {useState, useEffect} from "react";
import "./App.css";

const lettres = ["A", "B", "C", "D", "E", "F"];

function melanger(tableau) {
  return [...tableau].sort(() => Math.random() - 0.5);
}

function App() {
  const [cartes, setCartes] = useState([]);
  const [premiereCarte, setPremiereCarte] = useState(null);
  const [secondeCarte, setSecondeCarte] = useState(null);
  const [bloque, setBloque] = useState(false);

  useEffect(() => {
    const doubleCartes = [...lettres, ...lettres].map((lettre, index) => ({
      id: index,
      valeur: lettre,
      retournee: false,
      trouvee: false
    }));

    setCartes(melanger(doubleCartes));
  }, []);

  const handleClick = (carte) => {
    if (bloque) return;
    if (carte.retournee || carte.trouvee) return;

    const nouvellesCartes = cartes.map((c) =>
      c.id === carte.id ? { ...c, retournee: true } : c
    );

    setCartes(nouvellesCartes);

    if (!premiereCarte) {
      setPremiereCarte(carte);
    } else {
      setSecondeCarte(carte);
      setBloque(true);
    }
  };

  useEffect(() => {
    if (premiereCarte && secondeCarte) {
      if (premiereCarte.valeur === secondeCarte.valeur) {
        
        setCartes((prev) =>
          prev.map((c) =>
            c.valeur === premiereCarte.valeur
              ? { ...c, trouvee: true }
              : c
          )
        );
        resetTour();

      } 
      
        else {
        setTimeout(() => {
          setCartes((prev) =>
            prev.map((c) =>
              c.id === premiereCarte.id || c.id === secondeCarte.id
                ? { ...c, retournee: false }
                : c
            )
          );
          resetTour();
        }, 1000);
      }
    }
  }, [secondeCarte]);

  const resetTour = () => {
    setPremiereCarte(null);
    setSecondeCarte(null);
    setBloque(false);
  };

  return (
    <div className="container">
      <h1>Jeu Memory</h1>
      <div className="grille">
        {cartes.map((carte) => (
          <div
            key={carte.id}
            className={`carte ${carte.retournee || carte.trouvee ? "active" : ""}`}
             onClick={() => handleClick(carte)}
>
           <div className="carte-inner">
            <div className="carte-face carte-front">?</div>
          <div className="carte-face carte-back">
          {carte.valeur}
    </div>
  </div>
</div>

        ))}
      </div>
    </div>
  );
}

export default App;
