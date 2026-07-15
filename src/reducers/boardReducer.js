import { initialCards } from "../utils/seedData";

export const initialState = {
  cards: initialCards,
  search: "",
  error: "",
};

export function boardReducer(state, action) {
  switch (action.type) {
    case "SET_SEARCH":
      return { ...state, search: action.payload };

    case "ADD_CARD":
      return {
        ...state,
        cards: [...state.cards, action.payload],
      };

    case "EDIT_CARD":
      return {
        ...state,
        cards: state.cards.map((card) =>
          card.id === action.payload.id
            ? { ...card, title: action.payload.title }
            : card
        ),
      };

    case "DELETE_CARD":
      return {
        ...state,
        cards: state.cards.filter(
          (card) => card.id !== action.payload
        ),
      };

    case "MOVE_CARD":
      return {
        ...state,
        cards: state.cards.map((card) =>
          card.id === action.payload.id
            ? { ...card, column: action.payload.column }
            : card
        ),
      };

    case "ROLLBACK":
      return {
        ...state,
        cards: action.payload,
      };

    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
      };

    default:
      return state;
  }
}