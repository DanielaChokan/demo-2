const ADD_MESSAGE = 'ADD-MESSAGE';

let initialState = {
    messages: [
        { id: 1, message: 'Hi' },
        { id: 2, message: 'How are you?' },
        { id: 3, message: 'Good' }
    ],
    dialogs: [
        { id: 1, name: 'Daniela' },
        { id: 2, name: 'Yehor' },
        { id: 3, name: 'Marina' },
        { id: 4, name: 'Kate' },
        { id: 5, name: 'Anna' },
        { id: 6, name: 'Olena' }
    ]
};

const dialogsReducer = (state = initialState, action) => {

    switch (action.type) {
        case ADD_MESSAGE: {
            let text = action.newMessageText;
            return {
                ...state,
                messages: [...state.messages, {id: 4, message: text}]
            }
        }
        default:
            return state;
    }
}

export const addMessageActionCreator = (newMessageText) => ({ type: ADD_MESSAGE, newMessageText})

export default dialogsReducer;