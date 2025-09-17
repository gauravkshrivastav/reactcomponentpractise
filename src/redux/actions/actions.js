import { ADD_TODO, DELETE_TODO } from "../constant";

export const addTodo = (data)=> {
    return (dispatch) => {
        if (data) {
            dispatch({
                type: ADD_TODO,
                payload: data,
            });
        }
    };
}

export const deleteTodo  = (data)=> {
    return (dispatch)=>{
        if(data) {
            dispatch( {
                type:DELETE_TODO,
                payload:data
            })
        }
    }
   


}

