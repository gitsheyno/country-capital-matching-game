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
    const shuffledArray = shuffle(parisFlatMap);

    return shuffledArray;
  });

  const [wrongPair, setWrongPair] = React.useState([]);
  const [selectedId, setSelectedId] = React.useState(null);

  const handleClick = (item) => {
    if (wrongPair.length > 0) {
      setWrongPair([]);
      setSelectedId(null);
    }

    if (selectedId === null) {
      setSelectedId(item.id);
      return;
    }

    if (selectedId === item.id) {
      return;
    }

    const firstItem = items.find((item) => item.id === selectedId);
    const correctItem = firstItem.pairID === item.pairID;

    if (correctItem) {
      console.log(firstItem, item, items);
      setItems((prevItems) =>
        prevItems.filter((i) => i.id !== firstItem.id && i.id !== item.id)
      );
      setSelectedId(null);
    } else {
      setWrongPair([firstItem.id, item.id]);
      setSelectedId(null);
    }
  };

  return (
    <div>
      {selectedId}
      {items.map((item) => {
        return (
          <button
            style={{
              backgroundColor: wrongPair.includes(item.id)
                ? "red"
                : selectedId === item.id
                ? "blue"
                : "white",
            }}
            onClick={() => handleClick(item)}
            key={item.id}
          >
            {item.label as string}
          </button>
        );
      })}
    </div>
  );
};

export default Game;
