import AppDispatcher from "./dispatcher";

const ToDoActions = {
    addToDo(text){
        AppDispatcher.dispatch({
            actionType: "ADD_TO_DO",
            text
        });
    },
    removeToDo(id){
        AppDispatcher.dispatch({
            actionType: "REMOVE_TO_DO",
            id
        })
    }
};

export default ToDoActions;