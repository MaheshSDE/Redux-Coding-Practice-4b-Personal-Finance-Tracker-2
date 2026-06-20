import React from 'react'
import ReactDOM from 'react-dom/client'
import {Provider} from 'react-redux'
import {configureStore} from '@reduxjs/toolkit'
import financeReducer from './reducers/financeReducer'
import filterReducer from './reducers/filterReducer'

const store = configureStore({
  reducer: {
    finance: financeReducer,
    filters: filterReducer,
  },
})

import App from './App'

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
)
