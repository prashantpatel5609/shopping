import React, { useState } from "react";
import Card from "./Component/Card";
import Nav from "./Component/Nav";
import Routing from "./Component/Routing";

import axios from "axios";
const App = () => {

  return (
    <>
      <div className="h-screen flex w-screen">

       
        <Nav />
        <div className="w-[85%] h-full bg-zinc-200 p-8 flex gap-7 flex-wrap overflow-x-hidden overflow-y-auto space-y-4">
        <Routing />
        </div>
        
      </div>
    </>
  );
};

export default App;
