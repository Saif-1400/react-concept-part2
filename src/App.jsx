import "./App.css";
import Batsman from "./Batsman";
import Counter from "./Counter";

function App() {
  function handleFClick() {
    alert("I am Click");
  }

  const handleClick3 = () => {
    alert("click3");
  };

  const handleAdd5 = (num) => {
    const newNumber = num + 5;
    alert(newNumber);
  };

  return (
    <>
      <h1>Get started</h1>
      <Batsman></Batsman>
      <Counter></Counter>
    </>
  );
}

export default App;
