import React from 'react'
import Register from './screens/Register';
import Contact from './screens/Contact';
import {createBrowserRouter,RouterProvider,} from "react-router-dom";

//"About me Title ko render kar rahe hain, 
// Title ko props se value de rahe hain, 
// aur woh value browser me dikhti hai."
const router = createBrowserRouter([
  {
    path: "/",
    element: <div>bsdk mere pe nhi koi aur page pe ja</div>
  },
  {
    path: "/register",
    element: <Register/>
  },
  {
    path: "/contact",
    element: <Contact/>
  },
]);

const App = () => {
  return (
    <div>
       <RouterProvider router={router} />
      
    </div>
  );
};

export default App;
