// Write your code here
import './index.css'
import {useDispatch} from 'react-redux'
import {deleteTransaction} from '../../actions/financeActions'

const TransactionList = props => {
  const {transactionDetails} = props
  const {id, desc, amount} = transactionDetails

  const dispatch = useDispatch()

  const removeTransaction = () => {
    dispatch(deleteTransaction(id))
  }

  return (
    <li className="listItem">
      <p className="text">{desc}</p>
      <p className="price">{amount}</p>
      <button
        className="removeButton"
        type="button"
        onClick={removeTransaction}
      >
        Remove
      </button>
    </li>
  )
}

export default TransactionList
