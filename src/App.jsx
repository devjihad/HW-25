import Category from "./Component/Category"
import Course from "./Component/Course"
import Header from "./Component/header"
import Landing from "./Component/Landing"

const App = () => {
  return (
   
     <div className=" font-serif">
       <Header/>
       <Landing/>
       <div className="relative">
        <Category/>
       </div>
       <Course/>
     </div>
    
  )
}

export default App