

import Datasharing from './Datasharing'
import Expense from './Expense'
import { Route,Routes } from 'react-router'



function App() {
  return (
    <div>
     
     <Routes>
      <Route path="/" element={<Expense/>} />
      <Route path="/myexpense" element={< Datasharing/>} />
    </Routes>
      
    
      
    </div>
  )
}

export default App
