// Write your code here
const intialState = {
  filter: 'All',
}

const filterReducer = (state = intialState, action) => {
  switch (action.type) {
    case 'SET_FILTER':
      return {
        ...state,
        filter: action.payload.filter,
      }
    default:
      return state
  }
}

export default filterReducer
