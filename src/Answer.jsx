import { useEffect, useState } from "react";

export default function Answer({ ans, totalResult, index, type }) {
  const [heading, SetHeading] = useState(false);
  const [answer, Setanswer] = useState(ans);

  useEffect(() => {
    if (checkHeading(ans)) {
      SetHeading(true);
      Setanswer(repalceHeading(ans));
    }
  }, [ans]);

  function checkHeading(str) {
    return /^(\*)(\*)(.*)\*$/.test(str);
  }
  function repalceHeading(str) {
    // return str.replace(/^(\*)(\*)|(\*)$/g, "");
    // return str
    //   .replace(/^\*{2}/, "")
    //   .replace(/\*$/, "")
    //   .replace(/\*/g, "");
    return str
      .replace(/^\*{2}/, "") // remove start **
      .replace(/\*$/, "") // remove end *
      .replace(/\*(?=\S)/g, ""); // remove extra * in between
  }

  return (
    <>
      {index == 0 && totalResult > 1 ? (
        <span className="pt-2 text-lg text-zinc-100 block">{answer}</span>
      ) : heading ? (
        <span className="pt-2 text-lg text-zinc-100 block">{answer}</span>
      ) : (
        <span className={type == "q" ? "pl-1" : "pl-5"}>{answer}</span>
      )}
    </>
  );
}
