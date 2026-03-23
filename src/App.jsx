import { BrowserRouter, Route, Routes } from 'react-router-dom';
import About from './component/pages/About';
import AllJobs from './component/pages/AllJobs';
import Navbar from './component/pages/Navbar';
import FavoriteJobs from './component/pages/FavoriteJobs';

export default function App() {

//   let name = "Pankaj Kapoor"
//   let data = {
//     age: 40,
//     location:"Noida"
//   }

//     const htmlcode = (
//   <ul>
//     <li>HTML5</li>
//     <li>Css3</li>
//     <li>JavaScript</li>
//     <li>MongoDB</li>
//     <li>ReactJS</li>
//   </ul>
// );

// let CountryNames = [" INDIA" , "USA" , "UAE" , "UK","RUSSIA" ]

  return (
    <div>
      
    <BrowserRouter>
    <Navbar/>
    <Routes>
        <Route path="/" element={<AllJobs />} />
        <Route path="/favorites" element={<FavoriteJobs />} />
        <Route path="/about" element={<About />} />
    </Routes>
    </BrowserRouter>


    </div>
  )
}