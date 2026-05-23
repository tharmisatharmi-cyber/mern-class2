import React from 'react';
import themeimg from "./flower.jpg"
function App() {
  const message ='hello JAX!';
  const paragraph='This is aparagraph in JAX .';
  //Embedding expressions in JAX
  const PI =3.14159
  const description ='The value of PI is approximately ${PI}.';
  //using JAX to create elements
  const theme =<img src={themeimg} alt="Them for website"/>; 

  //possing children to JAX elements
  const welcome =(props) =>{
    return<div>{props.children}</div>;
  }
  return (
    <welcome>
      <u1>
        <li><a href="#">Home</a></li>
        <li><a href="#">News</a></li>
        <li><a href="#">Contact</a></li>
        <li><a href="#">About</a></li>



     </u1>
    </welcome>
     
  );
}

export default App;
