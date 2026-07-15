import useBoard from "./hooks/useBoard";
import SearchBar from "./components/SearchBar";
import Board from "./components/Board";

function App() {
  const { state, dispatch, moveCard } = useBoard();

  const filteredCards = state.cards.filter((card) =>
    card.title.toLowerCase().includes(state.search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Kanban Board</h1>

      {state.error && (
        <p style={{ color: "red" }}>{state.error}</p>
      )}

      <SearchBar search={state.search} dispatch={dispatch} />

      <Board
        cards={filteredCards}
        dispatch={dispatch}
        moveCard={moveCard}
      />
    </div>
  );
}

export default App;