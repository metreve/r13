import React from "react";

function BottomFrames({ title, value }) {
  return (
    <div className="w-[90%] h-[120px] border border-white/20 flex gap-[10%] p-[20px] cursor-pointer flex-col">
      <p className="text-white font-[LeagueSpartan-SemiBold] opacity-50 tracking-widest">
        {title}
      </p>

      <p className="text-white font-[LeagueSpartan-SemiBold] tracking-widest text-4xl">
        {value}
      </p>
    </div>
  );
}

export default BottomFrames;
