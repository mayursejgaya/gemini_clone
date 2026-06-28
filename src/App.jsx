import deleteIcon from "./assets/deletewhite.svg";
import "./App.css";
import { useState } from "react";
import Answer from "./Answer";
import Recent from "./Recent";
import { URL } from "./constant";

function App() {
  const [result, setResult] = useState([]);
  const [question, setQuestion] = useState("");

  const playload = {
    contents: [
      {
        parts: [{ text: question }],
      },
    ],
  };

  const askQuestion = async () => {
    try {
      const res = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(playload),
      });

      const data = await res.json();
      console.log(data);
      let datastirng = data.candidates[0].content.parts[0].text;
      console.log(datastirng);
      datastirng = datastirng.split("* ");
      datastirng = datastirng.map((item) => item.trim());
      console.log(datastirng);
      setResult([
        ...result,
        { type: "q", text: question },
        { type: "a", text: datastirng },
      ]);
      //console.log(data.candidates?.[0]?.content?.parts?.[0]?.text);
    } catch (error) {
      console.error(error);
    }
    setQuestion("");
  };

  return (
    <div className="grid grid-cols-5 text-center">
      <div className="col-span-1 bg-zinc-600 h-screen">
        <div className="grid grid-rows-7 h-screen">
          <div className="row-span-6 pt-3">
            <h1 className="flex justify-center align-center gap-2 text-3xl text-zinc-100 font-semibold pb-5 mb-3">
              Recent search
              <img
                src={deleteIcon}
                className="w-7 h-7 relative top-[6px] cursor-pointer"
              />
            </h1>
            {result
              .filter((item) => item.type == "q")
              .slice()
              .reverse()
              .map((item, index) => (
                <Recent
                  ans={item.text}
                  index={index}
                  key={index + Math.random()}
                />
              ))}
          </div>
          <div className="row-span-1">
            <h1>hello</h1>
          </div>
        </div>
      </div>
      <div className="col-span-4 p-10 bg-black">
        <div className="container h-120 overflow-scroll scrollbar-hide">
          <div className="text-zinc-300">
            <ul>
              {result.map((item, index) => (
                <div
                  key={index}
                  className={item.type == "q" ? "flex justify-end" : ""}
                >
                  {item.type == "q" ? (
                    <li
                      key={index}
                      className="text-right p-1 border-8 border-zinc-700 bg-zinc-700 rounded-tl-3xl rounded-br-3xl rounded-bl-3xl  w-fit"
                    >
                      <Answer
                        ans={item.text}
                        totalResult={1}
                        type={item.type}
                        index={index}
                      />
                    </li>
                  ) : (
                    item.text.map((ansItem, ansIndex) => (
                      <li
                        key={ansIndex + Math.random()}
                        className="text-left p-1"
                      >
                        <Answer
                          ans={ansItem}
                          totalResult={item.length}
                          type={item.type}
                          index={ansIndex}
                        />
                      </li>
                    ))
                  )}
                </div>
              ))}
            </ul>
          </div>
        </div>
        <div className="bg-zinc-600 w-1/2 text-white p-1 pt-2 pr-5 m-auto rounded-4xl border border-zinc-600 flex h-16">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full h-full p-3 outline-none"
            placeholder="Ask me anything"
          />
          <button onClick={() => askQuestion()} className="cursor-pointer">
            Ask
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
