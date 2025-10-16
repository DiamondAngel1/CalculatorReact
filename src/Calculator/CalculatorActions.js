import AppDispatcher from "../dispatcher";

const CalculatorActions = {
    addChar(char) {
        AppDispatcher.dispatch({
            type: "ADD_CHAR",
            char
        });
    },
    clear() {
        AppDispatcher.dispatch({
            type: "CLEAR"
        });
    },
    backspace() {
        AppDispatcher.dispatch({
            type: "BACKSPACE"
        });
    },
    calculate() {
        AppDispatcher.dispatch({
            type: "CALCULATE"
        });
    },
};

export default CalculatorActions;