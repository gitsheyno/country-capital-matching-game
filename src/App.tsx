import "./App.css";
import Game from "./Game";
const dataA = { Germany: "Berlin", France: "Paris" };
function App() {
  return (
    <>
      <Game data={dataA} />
    </>
  );
}

export default App;
