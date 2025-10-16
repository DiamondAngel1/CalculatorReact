import "bootstrap/dist/js/bootstrap.bundle.min"
import "bootstrap/dist/css/bootstrap.min.css"
import './App.css';
import todoStore from "./ToDoStore";
import {useState, useEffect} from "react";
import ToDoActions from "./ToDoActions";
import ToDoStore from "./ToDoStore";
import CalculatorActions from "./Calculator/CalculatorActions";
import CalculatorStore from "./Calculator/CalculatorStore";


//
// const getToDoState = () => {
//     return{
//         todos: todoStore.getAll()
//     }
// }
// function App() {
//     const [list, setList] = useState(getToDoState().todos);
//     const [newName, setNewName] =  useState('');
//     useEffect(() => {
//         const onChange = () => setList(getToDoState().todos);
//         ToDoStore.addChangeListener(onChange);
//         return () => ToDoStore.removeChangeListener(onChange);
//     },[]);
//     const handleAddName = () => {
//         if (newName.trim()) {
//             ToDoActions.addToDo(newName);
//             setNewName('');
//         }
//     }
//     const handleRemoveName = (id) => {
//         ToDoActions.removeToDo(id)
//     }
const getCalculatorState = () => ({
    expression: CalculatorStore.getExpression(),
});

function App() {
    const [state, setState] = useState(getCalculatorState());

    useEffect(() => {
        const onChange = () => setState(getCalculatorState());
        CalculatorStore.addChangeListener(onChange);
        return () => CalculatorStore.removeChangeListener(onChange);
    }, []);

    const buttons = [
        "1", "2", "3", "/",
        "4", "5", "6", "*",
        "7", "8", "9", "-",
        "0", ".", "=", "+",
    ];

    const handleClick = (char) => {
        if (char === "=") {
            CalculatorActions.calculate();
        }
        else {
            CalculatorActions.addChar(char);
        }
    };

  return (
    // <>
    //     <h1>Hello</h1>
    //     <input
    //         type="text"
    //         value={newName}
    //         onChange={(e) => setNewName(e.target.value)}
    //         placeholder="Вкажіть ім'я"
    //     />
    //     <button onClick={handleAddName}>Додати ім'я</button>
    //
    //     <ul>
    //         {list.map((item) => (
    //             <li key={item.id}>
    //                 {item.text}
    //                 <button onClick={()=>handleRemoveName(item.id)}>
    //                     видалити
    //                 </button>
    //             </li>
    //
    //         ))}
    //     </ul>
    // </>
      <>
          <div className="calculator">
              <input className={"input-group border-primary border-4"} type="text" value={state.expression} readOnly />
              <div className="controls">
                  <button className={"btn btn-danger"} onClick={() => CalculatorActions.clear()}>C</button>
                  <button className={"btn btn-danger"} onClick={() => CalculatorActions.backspace()}>←</button>
              </div>
              <div className="buttons">
                  {buttons.map((char) => (
                      <button className={"btn btn-primary"} key={char} onClick={() => handleClick(char)}>
                          {char}
                      </button>
                  ))}
              </div>
          </div>

      </>
  );
}

export default App;
