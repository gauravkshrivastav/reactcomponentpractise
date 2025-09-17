import { ADD_TODO, DELETE_TODO } from "../constant";

const InitialState = {
    todos:[]
};



export function CardItems(state = InitialState,action){

    switch (action.type) {
        case ADD_TODO: 
        return {
            ...state,
            todos:[...state.todos,action.payload]
        }
        case DELETE_TODO:
            return {
                ...state,
                todos:state.todos.filter((_, index) => index !== action.payload)
            }
            default:
                return state;

    } 


    

}

