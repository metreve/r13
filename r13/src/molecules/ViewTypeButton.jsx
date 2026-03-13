// ViewTypeButton.jsx

function ViewTypeButton({ label, number, color, active, onClick }) {
  return (
    <div
      onClick={onClick}
      className="w-[90%] h-12 border border-white/20 flex items-center gap-[10%] pl-[10px] cursor-pointer hover:bg-[rgba(216,216,216,0.2)]"
      style={{ backgroundColor: active ? color : "" }}
    >
      <p className="text-white font-[LeagueSpartan-SemiBold] opacity-50 tracking-widest">
        0{number}
      </p>
      <p className="text-white font-[LeagueSpartan-SemiBold] tracking-widest">
        {label}
      </p>
    </div>
  );
}

export default ViewTypeButton;
