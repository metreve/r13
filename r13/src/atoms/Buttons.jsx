import { Link } from "react-router-dom";
import Data from "../data.json";
import { useState } from "react";

function Buttons() {
  const [hovered, setHovered] = useState(null);

  return (
    <>
      {Data.map((planet) => (
        <Link
          key={planet.name}
          to={`/${planet.name}`}
          className="font-[LeagueSpartan-Regular] text-white no-underline w-fit text-[18px] opacity-75 h-[50%] items-center hover:opacity-100 justify-center"
          onMouseEnter={() => setHovered(planet.name)}
          onMouseLeave={() => setHovered(null)}
          style={{
            paddingTop: "15px",
            borderTop:
              hovered === planet.name
                ? `4px solid ${planet.color}`
                : "4px solid transparent",
          }}
        >
          {planet.name.toUpperCase()}
        </Link>
      ))}
    </>
  );
}

export default Buttons;
