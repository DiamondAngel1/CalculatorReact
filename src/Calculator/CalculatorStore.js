import {EventEmitter} from "events";
import AppDispatcher from "../dispatcher";
import {evaluate} from "mathjs";

let _expression = "";

class CalculatorStore extends EventEmitter {
    getExpression() {
        return _expression;
    }

    emitChange() {
        this.emit("change");
    }

    addChangeListener(callback) {
        this.on("change", callback);
    }

    removeChangeListener(callback) {
        this.removeListener("change", callback);
    }
}

const calculatorStore = new CalculatorStore();
AppDispatcher.register((action) => {
    switch (action.type) {
        case "ADD_CHAR":
            _expression += action.char;
            calculatorStore.emitChange();
            break;
        case "CLEAR":
            _expression = "";
            calculatorStore.emitChange();
            break;
        case "BACKSPACE":
            _expression = _expression.slice(0, -1);
            calculatorStore.emitChange();
            break;
        case "CALCULATE":
            try {
                _expression = evaluate(_expression).toString();
            }
            catch {
                _expression = "Error";
            }
            calculatorStore.emitChange();
            break;
        default:
    }
});

export default calculatorStore;