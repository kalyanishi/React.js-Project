import React from 'react'
import Card from './02 - components/Card'
// import Navbar from './02 - components/Navbar';

const App = () => {
  return (
    <div>
      <Card user = "kalyani" age = {22} img = "https://images.unsplash.com/photo-1767866414304-5824b1263e58?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2MHx8fGVufDB8fHx8fA%3D%3D"  />
      <Card user = "somnath" age = {52} img = "https://images.unsplash.com/photo-1767818375174-0e3dede087c9?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyNHx8fGVufDB8fHx8fA%3D%3D"/>

      <Card user = "shindalkar" age = {98} img = "https://images.unsplash.com/photo-1767819564991-8c416dea3154?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzN3x8fGVufDB8fHx8fA%3D%3D"/>
    
    </div>

  );
};

export default App
