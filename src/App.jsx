import React from 'react';
import MainRoutes from "./Routes/MainRoutes"
import Navbar from './components/Navbar';

const App = () => {
  return (
    <div className='bg-gray-800 text-white font-thin w-full h-full py-20 px-[8%]'>
      <Navbar/>
     <MainRoutes/>
    </div>
  );
};

export default App;