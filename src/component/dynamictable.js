import React, { useEffect, useState} from "react";

export const DynamicTable = ()=> {

    const [users, setUsers]  = useState([]);
    const [loading, setloading]  = useState(true);

    useEffect (() => {

      fetch('https://jsonplaceholder.typicode.com/users')
                    .then((res)=>{
                        res.json().then((data)=>{
                            setUsers(data);
                            setloading(false);
                        })
                    })
    console.log("userdata",users);  


    },[]);


    if(loading) return <p>Loaidng....</p>

    return (
        <>

        <table cellPadding={1} cellSpacing={1} border={1} style={{ borderCollapse: 'collapse', width: '50%', textAlign:"center" }}>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Email</th>
                </tr>
            </thead>

            <tbody>
                {users.map((userd)=>{
                    return (
                        <>
                        <tr>
                        <td>{userd?.id}</td>
                        <td>{userd?.name}</td>
                        <td>{userd?.email}</td>
                        </tr>
                        </>

                    )
                })}
                
            </tbody>
        </table>

        
        
        </>
    )

}