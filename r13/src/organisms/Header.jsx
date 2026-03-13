import "../App.css";
import Buttons from "../atoms/Buttons";

function Header() {
  return (
    <header className="flex justify-between w-full border-b border-white/20 h-16 self-center sm:flex-col h-auto lg:flex-row">
      <h1 className="font-[Antonio-Bold] text-white text-3xl self-center">
        THE PLANETS
      </h1>
      <div className="flex justify-around gap-6 align-center self-center h-[100%]">
        <Buttons />
      </div>
    </header>
  );
}

export default Header;
