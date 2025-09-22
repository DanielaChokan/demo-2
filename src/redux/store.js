import profileReducer from './profile-reducer';
import dialogsReducer from './dialogs-reducer';
import sidebarReducer from './sidebar-reducer';

let store = {
    _state: {
        profilePage: {
            posts: [
                { id: 1, message: 'Hi, how are you?', like_counts: 45 },
                { id: 2, message: 'It is my first post', like_counts: 3 }
            ],
            newPostText: 'Hello'
        },
        dialogsPage: { 
            messages: [
                { id: 1, message: 'Hi' },
                { id: 2, message: 'How are you?' },
                { id: 3, message: 'Good' }
            ],
            newMessageText: 'Hello',
            dialogs: [
                { id: 1, name: 'Daniela' },
                { id: 2, name: 'Yehor' },
                { id: 3, name: 'Marina' },
                { id: 4, name: 'Kate' },
                { id: 5, name: 'Anna' },
                { id: 6, name: 'Olena' }
            ]
        },
        sidebar: {}
    },
    _callSubscriber() {
        console.log("State changed");
    },

    getState() {
        return this._state;
    },
    subscribe(observer) {
        this._callSubscriber = observer;
    },

    dispatch(action) {

        this._state.profilePage = profileReducer(this._state.profilePage, action);
        this._state.dialogsPage = dialogsReducer(this._state.dialogsPage, action);
        this._state.sidebar = sidebarReducer(this._state.sidebar, action);

        this._callSubscriber(this._state);
        
    }
}

export default store;