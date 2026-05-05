import React from "react";

const shuffle = (array) => {
  const res = [...array];
  for (let index = res.length - 1; index > 0; index--) {
    const rnd = Math.floor(Math.random() * (index + 1));
    const temp = res[index];
    res[index] = res[rnd];
    res[rnd] = temp;
  }
  return res;
};

const Game = ({ data }) => {
  const [items, setItems] = React.useState<{ [key: string]: string }[]>(() => {
    const dataPairs = Object.entries(data);
    const parisFlatMap = dataPairs.flatMap(([country, capital], index) => {
      return [
        { id: `${index}-country`, label: country, pairID: index },
        { id: `${index}-capital`, label: capital, pairID: index },
      ];
    });
    return shuffle(parisFlatMap);
  });

  const [wrongPair, setWrongPair] = React.useState([]);
  const [selectedId, setSelectedId] = React.useState(null);
  const [solvedCount, setSolvedCount] = React.useState(0);
  const totalPairs = Object.keys(data).length;

  const handleClick = (item) => {
    if (wrongPair.length > 0) {
      setWrongPair([]);
      setSelectedId(null);
    }

    if (selectedId === null) {
      setSelectedId(item.id);
      return;
    }

    if (selectedId === item.id) return;

    const firstItem = items.find((i) => i.id === selectedId);
    const correctItem = firstItem.pairID === item.pairID;

    if (correctItem) {
      setItems((prevItems) =>
        prevItems.filter((i) => i.id !== firstItem.id && i.id !== item.id)
      );
      setSolvedCount((c) => c + 1);
      setSelectedId(null);
    } else {
      setWrongPair([firstItem.id, item.id]);
      setSelectedId(null);
    }
  };

  const getButtonClass = (item) => {
    const base =
      "relative px-4 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer select-none border-2 shadow-sm active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2";

    if (wrongPair.includes(item.id)) {
      return `${base} bg-red-50 border-red-400 text-red-600 shadow-red-100 animate-shake focus:ring-red-300`;
    }
    if (selectedId === item.id) {
      return `${base} bg-indigo-500 border-indigo-600 text-white shadow-indigo-200 scale-105 focus:ring-indigo-400`;
    }
    return `${base} bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 hover:scale-105 focus:ring-indigo-300`;
  };

  const isComplete = items.length === 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight mb-1">
            Match the Pairs
          </h1>
          <p className="text-slate-500 text-sm">
            Select two cards that belong together
          </p>
        </div>

        <div className="mb-6">
          <div className="flex justify-between text-xs text-slate-500 mb-1.5 font-medium">
            <span>Progress</span>
            <span>{solvedCount} / {totalPairs} pairs</span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
              style={{ width: `${(solvedCount / totalPairs) * 100}%` }}
            />
          </div>
        </div>

        {isComplete ? (
          <div className="text-center py-16 bg-white rounded-2xl border-2 border-indigo-100 shadow-sm">
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">
              All matched!
            </h2>
            <p className="text-slate-500 text-sm">
              Great job — you found every pair.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {items.map((item) => (
              <button
                key={item.id}
                className={getButtonClass(item)}
                onClick={() => handleClick(item)}
              >
                {item.label as string}
              </button>
            ))}
          </div>
        )}

        {!isComplete && (
          <p className="text-center text-xs text-slate-400 mt-6">
            {selectedId
              ? "Now pick its match ✨"
              : wrongPair.length > 0
              ? "Not a match — try again"
              : "Tap a card to start"}
          </p>
        )}
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-4px); }
          40% { transform: translateX(4px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
        .animate-shake { animation: shake 0.35s ease; }
      `}</style>
    </div>
  );
};

export default Game;