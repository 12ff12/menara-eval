import { combineReducers } from 'redux';
// Import other reducers here
import {trainerEvaluationReducer} from './reducers/trainerevo';

const rootReducer = combineReducers({
  trainerEvaluation: trainerEvaluationReducer
});

export default rootReducer;
