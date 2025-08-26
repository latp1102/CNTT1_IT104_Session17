import { use, useState } from "react"
import Clean from "./components/Demo/Clean"
import DemoUse from "./components/Demo/DemoUse"
import Function from "./components/Demo/Function"
import UseRef from "./components/Demo/UseRef";
import FullName from "./components/b1/FullName";
import Product from "./components/b2/Product";
import Theme from "./components/b3/Theme";
import Toggle from "./components/b4/Toggle";
import Form from "./components/b5/Form";
import Checkbox from "./components/b8/Checkbox";
import TodoList from "./components/b9/TodoList";
import Select from "./components/b7/Select";
import UseForm from "./components/b6/UseForm";

function App() {
  // const [isShow, setIsShow] = useState<boolean>(false);
  return (
    <>
      {/* <Function></Function> */}
      {/* <DemoUse/> */}
      {/* <button onClick={() => setisShow(!isShow)} style={{margin: 20}}>Toggle</button>

      {isShow && <Clean/>} */}
      {/* <Clean/> */}
      {/* <UseRef/> */}
      <TodoList/>
      {/* <FullName/> */}
      {/* <Product/> */}
      {/* <Theme/> */}
      {/* <Toggle/> */}
      {/* <Form/> */}
      {/* <UseForm/> */}
      {/* <Select/> */}
      {/* <Checkbox/> */}
    </>
  )
}

export default App
