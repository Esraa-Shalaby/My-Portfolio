
import Footer from './components/Footer';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
 
 


function App() {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
  

      <Routes>
        <Route path="/" element={<Home />} />
    
      </Routes>

      <Footer />
    </div>
  );
}

export default App;