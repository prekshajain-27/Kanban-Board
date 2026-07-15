export default function SearchBar({ search, dispatch }) {
    return (
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) =>
          dispatch({
            type: "SET_SEARCH",
            payload: e.target.value,
          })
        }
        style={{
          padding: "10px",
          width: "300px",
          marginBottom: "20px",
        }}
      />
    );
  }