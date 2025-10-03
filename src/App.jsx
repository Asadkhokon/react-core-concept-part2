
import './App.css'
import Counter from './counter';
import Batsman from './batsman';

function App() {

  function handleClick() {
    alert('I am clicked')
  }

  const handleClick2=()=> {
    alert('I am clicked 2')
  }

  const handleAdd5=(num)=> {
    const newNum=num+5;
    alert(newNum);
  }

  return (
    <>

      <h3>Vite + React</h3>
      <Batsman></Batsman>
      <Counter> </Counter>
      <button onClick="handleClick()">Click me</button>
      <button onClick={handleClick}>Click me</button>
      <button onClick={handleClick2}>Click me 3</button>
      <button onClick={()=>alert('Click 4')}>Click me 4</button>
      <button onClick={()=>handleAdd5(7)}>click for sum</button>

    </>
  )
}

export default App
