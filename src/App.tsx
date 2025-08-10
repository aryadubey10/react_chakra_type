// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <div className="App">
//       <div>
//         <a href="https://vitejs.dev" target="_blank">
//           <img src="/vite.svg" className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://reactjs.org" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </div>
//   )
// }

// export default App

// import ListGroup from './Components/ListGroups'

// function App(){
//   let items = [
//     'Delhi',
//     'mumbai',
//     'chennai',
//     'hydrabad',
//     'banglore',
// ];

// const handleEvent = (item:string) =>{
//   console.log(item);
// }
  // const name = 'Arya';
//   return <div><ListGroup items = {items} heading = "cities" onSelectItem={handleEvent}/></div>;
// }

// export default App;

// src/App.tsx
// src/App.tsx
import React from "react";
import { ChakraProvider, Box, Container, SimpleGrid } from "@chakra-ui/react";
import Navbar from "./Components/Navbar";
import FeatureCard from "./Components/FeatureCard";

function App() {
  return (
    <ChakraProvider>
      <Box bg="gray.50" minH="100vh">
        <Navbar />
        <Container maxW="container.lg" py={10}>
          <SimpleGrid columns={[1, 2, 3]} spacing={8}>
            <FeatureCard
              title="Fast Performance"
              desc="Experience lightning fast load times and smooth interactions."
            />
            <FeatureCard
              title="Responsive Design"
              desc="Looks great on all devices, big or small."
            />
            <FeatureCard
              title="Easy Customization"
              desc="Quickly adapt components to match your brand."
            />
          </SimpleGrid>
        </Container>
        <Container maxW="container.lg" py={10}>
          <SimpleGrid columns={[1, 2, 3]} spacing={8}>
            <FeatureCard
              title="Fast Performance"
              desc="Experience lightning fast load times and smooth interactions."
            />
            <FeatureCard
              title="Responsive Design"
              desc="Looks great on all devices, big or small."
            />
            <FeatureCard
              title="Easy Customization"
              desc="Quickly adapt components to match your brand."
            />
          </SimpleGrid>
        </Container>
        <Container maxW="container.lg" py={10}>
          <SimpleGrid columns={[1, 2, 3]} spacing={8}>
            <FeatureCard
              title="Fast Performance"
              desc="Experience lightning fast load times and smooth interactions."
            />
            <FeatureCard
              title="Responsive Design"
              desc="Looks great on all devices, big or small."
            />
            <FeatureCard
              title="Easy Customization"
              desc="Quickly adapt components to match your brand."
            />
          </SimpleGrid>
        </Container>
        <Container maxW="container.lg" py={10}>
          <SimpleGrid columns={[1, 2, 3]} spacing={8}>
            <FeatureCard
              title="Fast Performance"
              desc="Experience lightning fast load times and smooth interactions."
            />
            <FeatureCard
              title="Responsive Design"
              desc="Looks great on all devices, big or small."
            />
            <FeatureCard
              title="Easy Customization"
              desc="Quickly adapt components to match your brand."
            />
          </SimpleGrid>
        </Container>
      </Box>
    </ChakraProvider>
  );
}

export default App;

