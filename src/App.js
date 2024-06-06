// import logo from './logo.svg';
import './App.css';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Error from './pages/Error';
import SingleRoom from './pages/SingleRoom';
import NavBar from './components/NavBar';
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
    <>
    <NavBar/>
    <Routes>
    <Route path="/" element={<Home/>}/>
    <Route  path="/rooms" element={<Rooms/>}/>
    <Route path="/rooms/:slug" element={<SingleRoom/>}/>
    <Route path="*" element={<Error/>}/>
    </Routes>
    </>
  );
}

export default App;
