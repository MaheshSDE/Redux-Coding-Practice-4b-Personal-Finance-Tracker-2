// Write your code here
import './index.css'
import TransactionList from '../TransactionList'
import {v4 as uuidv4} from 'uuid'
import {useDispatch, useSelector} from 'react-redux'
import {useState} from 'react'
import {addTransaction, setFilter} from '../../actions/financeActions'

const FinanceTracker = () => {
  const [desc, setDesc] = useState('')
  const [amount, setAmount] = useState('')

  const financeList = useSelector(state => state.finance.transactionList)
  const currentFilter = useSelector(state => state.filters.filter)

  const dispatch = useDispatch()

  const onchangedesc = event => {
    setDesc(event.target.value)
  }

  const onchangeAmount = event => {
    setAmount(event.target.value)
  }

  const addNewTransaction = () => {
    const newTransaction = {
      id: uuidv4(),
      desc,
      amount,
    }
    setDesc('')
    setAmount('')
    dispatch(addTransaction(newTransaction))
  }

  const getFilteredList = () => {
    switch (currentFilter) {
      case 'Above':
        return financeList.filter(each => parseInt(each.amount) >= 10000)
      case 'Below':
        return financeList.filter(each => parseInt(each.amount) < 10000)
      default:
        return financeList
    }
  }

  const filteredTransaction = getFilteredList()

  const handleFilterChange = filter => {
    dispatch(setFilter(filter))
  }

  return (
    <div className="trackerContainer">
      <img
        src="https://res.cloudinary.com/dpvbaiyus/image/upload/v1718276541/finance_hxg4lq.jpg"
        alt="Finance Background"
        className="trackerImage"
      />
      <div className="textConatiner">
        <h1 className="heading">Personal Finance Tracker</h1>
        <input
          value={desc}
          type="text"
          className="inputStyle"
          placeholder="Description"
          onChange={onchangedesc}
        />
        <input
          value={amount}
          type="text"
          className="inputStyle"
          placeholder="Amount"
          onChange={onchangeAmount}
        />
        <button className="button" onClick={addNewTransaction}>
          Add Transaction
        </button>
        <div className="filterTabContainer">
          <button
            className="filterButton"
            onClick={() => {
              handleFilterChange('All')
            }}
          >
            All
          </button>
          <button
            className="filterButton"
            onClick={() => {
              handleFilterChange('Above')
            }}
          >
            Above 10,000
          </button>
          <button
            className="filterButton"
            onClick={() => {
              handleFilterChange('Below')
            }}
          >
            Below 10,000
          </button>
        </div>

        <ul className="listConatiner">
          {filteredTransaction.map(each => (
            <TransactionList transactionDetails={each} key={each.id} />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default FinanceTracker
