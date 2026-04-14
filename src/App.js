import React from "react";
import AdvancedForm from "./components/AdvancedForm";
import Signin from "./components/Signin";
import Signup from "./components/Signup";

function App() {
  return (
    <div className="app">
      <h1>Advanced Registration</h1>
      <AdvancedForm />
      <Signup />
      <Signin />
    </div>
  );
}

export default App;