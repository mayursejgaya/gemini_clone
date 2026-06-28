import deleteIcon from "./assets/deletewhite.svg";

export default function Recent({ ans }) {
  return (
    <div>
      <div className="text-left pl-5 flex justify-between items-center text-xl text-zinc-100 m-2.5">
        {/* <div className="flex items-center justify-between overflow-ellipsis overflow-hidden w-full">
          {ans}
        </div> */}
        <span className="truncate flex-1 mr-2">{ans}</span>
        <img
          src={deleteIcon}
          className="w-5 h-5 cursor-pointer flex-shrink-0"
        />
      </div>
    </div>
  );
}
