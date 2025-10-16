import {EventEmitter} from 'events';
import AppDispatcher from "./dispatcher";

let _todos = [];

class ToDoStore extends EventEmitter {
    getAll(){
        return _todos;
    }
    emitChange(){
        this.emit('change');
    }
    addChangeListener(callback){
        this.on('change', callback);
    }
    removeChangeListener(callback){
        this.removeListener('change', callback);
    }
}

const todoStore = new ToDoStore();
AppDispatcher.register((action)=>{
    switch (action.actionType) {
        case 'ADD_TO_DO':
            console.log('ADD_TO_DO');
            _todos.push({id:Date.now(), text:action.text});
            todoStore.emitChange();
            break;
        case 'REMOVE_TO_DO':
            _todos = _todos.filter(todo => todo.id !== action.id);
            todoStore.emitChange();
            break;
        default:
    }
})

export default todoStore;