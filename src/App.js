import React, { useState, useEffect, useRef } from "react";
import './App.css';
import { useDownloadExcel } from 'react-export-table-to-excel';
import AddTask from './crudoperation/add';
import { Practise1 } from "./practise/Practise1";
import { UsecallbackApi } from "./practise/usecallbackapi";
import { Testing } from "./component/testing";
import Dropdown from "./component/dropdownsearch";
import Parent from "./practise/usecallbackwithoutapi";
import { Parentdata } from "./component/parent";
import { IterateRemove } from "./component/arrayiterateremove";
import SignUpForm from "./testingfolder/signupform";
import { InputaddArray } from "./component/inputaddarray";
import { AppProvider } from "./component/usecontext";
import DebouncedSearch from "./component/debounce";
import { UseMemo } from "./component/usememo";
import { DynamicTable } from "./component/dynamictable";
import { Customhook, UserList } from "./component/customhookuse";
import { DropdownSelect } from "./component/dropdown";
import { DebounceSearch } from "./component/debouncesearchapi";
import TodoList from "./component/todolist";
import TodoApp from "./redux/button";
import Showlist from "./reduxtookitquery/showlist";
import ChartData from "./component/chart";
import Timelinestepper from "./component/steppercheck";
import { Changebutton } from "./component/changecolorbutton";
import Toogle from "./component/toggle";
import { ClearInterval } from "./component/clearinterval";


function App() {
  const tableRef = useRef(null);

    const { onDownload } = useDownloadExcel({
        currentTableRef: tableRef.current,
        filename: 'Users table1',
        sheet: 'Users1'
    }) 

  const [time, setTime] = useState(new Date().toLocaleTimeString());



  useEffect(() => {
    // // Set up an interval to update the time every second
    // const timerId = setInterval(() => {
    //   setTime(new Date().toLocaleTimeString());
    // }, 1000);

    // // Clean up the interval when the component is unmounted
    // return () => clearInterval(timerId);
  }, []); // Empty array ensures the effect runs once when the component mounts





  return (

    <>

 ////////////////////////ClearInterval//////////////////////////////// 

    <br/><ClearInterval/><br/>

 ////////////////////////ChartData//////////////////////////////// 

<ChartData/>
 ////////////////////////Showlist//////////////////////////////// 

<Showlist/>
 ////////////////////////DebounceSearch//////////////////////////////// 

<DebounceSearch/>
 ////////////////////////Customhook//////////////////////////////// 

<Customhook/>
 ////////////////////////UserList//////////////////////////////// 

<UserList/>
 ////////////////////////DynamicTable//////////////////////////////// 

<DynamicTable/>
 ////////////////////////TodoApp List//////////////////////////////// 

<TodoApp/>
 ////////////////////////Todo List//////////////////////////////// 

<TodoList/><br/>

 ////////////////////////DebouncedSearch//////////////////////////////// 

<DebouncedSearch/><br/>
 ////////////////////////InputaddArray//////////////////////////////// 

<InputaddArray/><br/>
 ////////////////////////Dropdown//////////////////////////////// 

<Dropdown/><br/>
 ////////////////////////DropdownSelect//////////////////////////////// 

<DropdownSelect/><br/>
 ////////////////////////Changebutton//////////////////////////////// 

<Changebutton/><br/>

<UseMemo/>

<Parentdata/>

<Parent/>

<UsecallbackApi/>
<Testing/>
okkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk
<Practise1/>

<AppProvider>
 //////////////////////////////Toogle////////////////////////////////////// 
<Toogle/>
</AppProvider>

<IterateRemove/>
<SignUpForm/>
<div>
      <h1>Current Time:</h1>
      <p>{time}</p>
    </div>
    
<AddTask/>

    <div className="App">
    <div>
    <button onClick={onDownload}> Export excel </button>

<table  ref={tableRef}>
 <tbody>
   <tr>
       <th>Firstname</th>
       <th>Lastname</th>
       <th>Age</th>
   </tr>
   <tr>
       <td>Edison</td>
       <td>Padilla</td>
       <td>20</td>
   </tr>
   <tr>
       <td>Alberto</td>
       <td>Lopez</td>
       <td>94</td>
   </tr>
 </tbody>
</table>

</div>
    </div>
   
    </>
  );
}

export default App;
