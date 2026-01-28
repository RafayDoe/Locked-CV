import { useState } from "react";
import "./App.css";
import Controls from "./components/Controls";

function App() {
  const [show, setShow] = useState(false);
  const password = "123456789";
  const checker = (val) => {
    if (val === password) {
      setShow(true);
    } else {
      console.log("incorrect");
      setShow(false);
    }
  };

  return (
    <>
      <Controls pass={password} checker={checker} />
      {show && (
        <a
          href="https://www.mediafire.com/file/fur5mrjlehejbvz/rafayCV.pdf/file"
          target="_blank"
        >
          CV
        </a>
      )}
    </>
  );
}

export default App;
