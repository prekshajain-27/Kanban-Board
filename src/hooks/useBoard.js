import { useReducer } from "react";
import { boardReducer, initialState } from "../reducers/boardReducer";
import { saveMove } from "../utils/fakeApi";

export default function useBoard() {
  const [state, dispatch] = useReducer(boardReducer, initialState);

  const moveCard = async (id, column) => {
    const previousCards = state.cards;

    dispatch({
      type: "MOVE_CARD",
      payload: { id, column },
    });

    try {
      await saveMove();
    } catch {
      dispatch({
        type: "ROLLBACK",
        payload: previousCards,
      });

      dispatch({
        type: "SET_ERROR",
        payload: "Failed to save move!",
      });

      setTimeout(() => {
        dispatch({
          type: "SET_ERROR",
          payload: "",
        });
      }, 2000);
    }
  };

  return {
    state,
    dispatch,
    moveCard,
  };
}