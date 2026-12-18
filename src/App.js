
import Register from './Register'
import MongoData from './MongoData'
import ProductOrder from './Admin'
import OrderTracking from './OrderTracking'
import Datasharing from './Datasharing'
import Expense from './Expense'
import { Route,Routes } from 'react-router'



function App() {
  return (
    <div>
      {/* <Register/> */}
      {/* <Web/> */}
     {/* <Datasharing/>
     <Expense/> */}
     <Routes>
      <Route path="/" element={<Expense/>} />
      <Route path="/myexpense" element={< Datasharing/>} />
    </Routes>
      {/* <MongoData/> */}
       {/* <ProductOrder/>
       <OrderTracking/> */}
      {/* <OrderTracking/> */}
    
      
    </div>
  )
}

export default App
