import { Child } from "./child"



export const Parentdata = ()=> {

    const datalist = [{name:"gaurav",designation:"Developer"},{name:"anannd",designation:"Developer"},{name:"yd",designation:"Developer"}]


//  var datalist = [{}]

const handleSelectedItem = (data)=>{
    console.log(">>>>>parent",data);

}

    return (
        <>

    <ul>
        {datalist && datalist.map((data,index)=>{
      
            <li key={index}>{data?.name}ok</li>
           
        })}
    </ul>
        
        <Child datatransfer = {datalist} onItemSelect={handleSelectedItem}  />
        
        
        </>
    )
}