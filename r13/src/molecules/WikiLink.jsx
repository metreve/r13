import linkIcon from "../assets/images/Link.png";

function WikiLink({ Link }) {
  return (
    <div className="flex flex-row">
      <p className="opacity-50 text-white font-[LeagueSpartan-Light] text-[14px]">
        Source :
        <span>
          <a
            href={Link}
            className="underline inline-flex items-center gap-1 text-white font-[LeagueSpartan-SemiBold] text-[14px]"
          >
            ‎ Wikipedia{" "}
            <img src={linkIcon} alt="link" className="inline w-3 h-3" />
          </a>
        </span>
      </p>
    </div>
  );
}

export default WikiLink;
