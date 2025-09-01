import './App.css'
import Title from './Title.jsx';
import Product from './Product.jsx';
import MsgBox from './msgBox.jsx';
import Activity  from './Activity.jsx';
import ActivityTab from './ActivityTab.jsx';
import Button from './Button.jsx';
import Form from './Form.jsx';
import Hooks from "./MyComponent.jsx";
import MyComponent from './MyComponent.jsx';

function Description() {
  return (
    <h3>This is a descriptor</h3>
  );
}

// Our First React Component
function App() {
  let option1 = ["hi-tech", "durable", "fast"];
  // let option2 = {a:"hi-tech", b:"durable", c:"fast"};
  return (
 <>
  {/* <MsgBox username="Aniket" textColor="yellow" />
  <Product title="phone" price={30000} features={option1}  />
  <Product title="laptop" price={40000}  />
  <Product title="pen" Price={10} /> */}
  <h2>Blockbuster deals | shop now</h2>
  {/* <ActivityTab />
  
  <Button />
  
  <Form /> */}

<MyComponent />
 </>
);
}

export default App;
