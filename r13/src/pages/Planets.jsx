import React, { useState } from "react";
import { useParams } from "react-router-dom";
import WikiLink from "../molecules/WikiLink";
import ViewTypeButton from "../molecules/ViewTypeButton";
import BottomFrames from "../molecules/BottomFrames";

function Planets({ Datastore }) {
  const { planet = "Mercury" } = useParams();
  const [activeView, setActiveView] = useState("overview");

  const planetName =
    planet.charAt(0).toUpperCase() + planet.slice(1).toLowerCase();
  const planetData = Datastore.find((v) => v.name === planetName);

  const views = {
    overview: {
      content: planetData.overview.content,
      source: planetData.overview.source,
      image: planetData.images.planet,
    },
    structure: {
      content: planetData.structure.content,
      source: planetData.structure.source,
      image: planetData.images.internal,
    },
    geology: {
      content: planetData.geology.content,
      source: planetData.geology.source,
      image: planetData.images.geology,
    },
  };

  return (
    <>
      <div className="h-[75%] w-full flex justify-between items-center sm:flex-col lg:flex-row">
        <div className="w-[50%] h-full flex justify-center align-center">
          <img
            src={views[activeView].image}
            alt={planetName}
            className="justify-self-center self-center w-fit max-h-[582px]"
          />
        </div>

        <div className="flex flex-col gap-2.5 w-[30%] h-full justify-center sm:flex-row w-auto h-[10%] lg:flex-col">
          <h1 className="font-[Antonio-Bold] text-white text-[80px]">
            {planetName.toUpperCase()}
          </h1>
          <p className="text-white font-[LeagueSpartan-Light] max-w-[350px] text-[14px]">
            {views[activeView].content}
          </p>
          <WikiLink Link={views[activeView].source} />
          <div className="flex gap-2.5 flex-col">
            <ViewTypeButton
              number={1}
              label="OVERVIEW"
              color={planetData.color}
              active={activeView === "overview"}
              onClick={() => setActiveView("overview")}
            />
            <ViewTypeButton
              number={2}
              label="INTERNAL STRUCTURE"
              color={planetData.color}
              active={activeView === "structure"}
              onClick={() => setActiveView("structure")}
            />
            <ViewTypeButton
              number={3}
              label="SURFACE GEOLOGY"
              color={planetData.color}
              active={activeView === "geology"}
              onClick={() => setActiveView("geology")}
            />
          </div>
        </div>
      </div>
      <div className="h-fit flex justify-center items-center gap-2.5">
        <BottomFrames title="ROTATION TIME" value={planetData.rotation} />
        <BottomFrames title="REVOLUTION TIME" value={planetData.revolution} />
        <BottomFrames title="RADIUS" value={planetData.radius} />
        <BottomFrames title="AVERAGE TEMP." value={planetData.temperature} />
      </div>
    </>
  );
}

export default Planets;
