// Write your code here
export const addTransaction = transaction => {
  return {
    type: 'ADD_TRANSACTION',
    payload: {transaction: transaction},
  }
}

export const deleteTransaction = id => {
  return {
    type: 'DELETE_TRANSACTION',
    payload: {id: id},
  }
}

export const setFilter = filter => {
  return {
    type: 'SET_FILTER',
    payload: {filter: filter},
  }
}
