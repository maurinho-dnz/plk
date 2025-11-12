import { createStore } from 'redux';

// Define initial state
const initialState = {
  user: null,
  results: [],
};

// Define action types
const SET_USER = 'SET_USER';
const SET_RESULTS = 'SET_RESULTS';

// Define action creators
export const setUser = (user) => ({
  type: SET_USER,
  payload: user,
});

export const setResults = (results) => ({
  type: SET_RESULTS,
  payload: results,
});

// Define the reducer
const reducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_USER:
      return { ...state, user: action.payload };
    case SET_RESULTS:
      return { ...state, results: action.payload };
    default:
      return state;
  }
};

// Create the store
const store = createStore(reducer);

export default store;