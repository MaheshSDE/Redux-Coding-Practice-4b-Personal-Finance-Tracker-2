const initialState = {
  transactionList: [],
}

const financeReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactionList: [...state.transactionList, action.payload.transaction],
      }
    case 'DELETE_TRANSACTION': {
      const updatedList = state.transactionList.filter(
        each => each.id !== action.payload.id,
      )
      return {
        ...state,
        transactionList: updatedList,
      }
    }
    default:
      return state
  }
}

export default financeReducer
