// /c:/Users/hp/Desktop/projet de stage/front end/menara-eva/src/store/actions/trainertevaluationtest.js



// Action Creators
export const setVisibility = (isVisible) => ({
    type: 'SET_VISIBILITY',
    payload: isVisible,
});

export const newroom = (room) => ({
    type: "NEW_ROOM",
    payload: room,
});

export const resetSearchRoom = () => ({
    type: 'TRAINER_EVALUATION_RESET',
});

export const loadRoom = () => ({
    type: 'LOAD_ROOM',
});