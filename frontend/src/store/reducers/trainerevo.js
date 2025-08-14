
const initialState = {
    visibility: false,
    data: {},  
};

export const trainerEvaluationReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'SET_VISIBILITY':
            return {
                ...state,
                visibility: action.payload,
            };
        case 'NEW_ROOM':
            console.log('Room data received:', action.payload);  
            return {
                ...state,
                data: action.payload, 
            };
        case 'TRAINER_EVALUATION_RESET':
            return {
                ...state,
                data: {},
            };
        default:
            return state;
    }
};



