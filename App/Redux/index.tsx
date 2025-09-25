import {combineReducers} from 'redux';
import {IState} from '../Models';
import rootSaga from '../Sagas/';
import {reducer as AuthReduxReducer} from './AuthRedux';
import {
  INITIAL_STATE as CategoryReduxInitialState,
  reducer as CategoryReduxReducer,
} from './CategoryRedux';
import {
  INITIAL_STATE as ChatReduxInitialState,
  reducer as ChatReduxReducer,
} from './ChatRedux';
import configureStore from './CreateStore';
import {
  INITIAL_STATE as FunnelReduxInitialState,
  reducer as FunnelReduxReducer,
} from './FunnelRedux';
import {
  INITIAL_STATE as LifeStyleQuizReduxInitialState,
  reducer as LifeStyleQuizReduxReducer,
} from './LifeStyleQuizRedux';
import {
  INITIAL_STATE as MuverReduxInitialState,
  reducer as MuverReduxReducer,
} from './MuverRedux';
import {
  INITIAL_STATE as NotificationReduxInitialState,
  reducer as NotificationReduxReducer,
} from './NotificationRedux';
import {
  INITIAL_STATE as PipeLineReduxInitialState,
  reducer as PipeLineReduxReducer,
} from './PipeLineRedux';
import {
  INITIAL_STATE as ProtectionPlanReduxInitialState,
  reducer as ProtectionPlanReduxReducer,
} from './ProtectionPlanRedux';
import {
  INITIAL_STATE as EquifaxReduxInitialState,
  reducer as EquifaxReduxReducer,
} from './EquiFaxRedux';
import {
  INITIAL_STATE as UserReduxInitialState,
  reducer as UserReduxReducer,
} from './UserRedux';
import {
  INITIAL_STATE as VehicleReduxInitialState,
  reducer as VehicleReduxReducer,
} from './VehicleRedux';
import {
  INITIAL_STATE as VenddeUniversityInitialState,
  reducer as VenddeUniversityReducer,
} from './VenddeUniversity';

const getInitialStates = (state: IState) => {
  let vehicleData = VehicleReduxInitialState;
  //metaData doesNot depend on user that is why no need to clear it
  vehicleData.vehicleMetaData = state.vehicle.vehicleMetaData;

  return {
    auth: state.auth,
    category: CategoryReduxInitialState,
    vehicle: vehicleData,
    user: UserReduxInitialState,
    funnel: FunnelReduxInitialState,
    pipeline: PipeLineReduxInitialState,
    MuverReview: MuverReduxInitialState,
    notifications: NotificationReduxInitialState,
    Quiz: LifeStyleQuizReduxInitialState,
    chat: ChatReduxInitialState,
    VenddeUniversity: VenddeUniversityInitialState,
    plans: ProtectionPlanReduxInitialState,
    equiFax: EquifaxReduxInitialState,
  };
};

/* ------------- Assemble The Reducers ------------- */
export const reducers = combineReducers({
  auth: AuthReduxReducer,
  category: CategoryReduxReducer,
  vehicle: VehicleReduxReducer,
  user: UserReduxReducer,
  funnel: FunnelReduxReducer,
  pipeline: PipeLineReduxReducer,
  MuverReview: MuverReduxReducer,
  notifications: NotificationReduxReducer,
  Quiz: LifeStyleQuizReduxReducer,
  chat: ChatReduxReducer,
  VenddeUniversity: VenddeUniversityReducer,
  plans: ProtectionPlanReduxReducer,
  equifax: EquifaxReduxReducer,
  //Note if you add any line here add in getInitialState() as well so that we can clear state when we logout
});

const rootReducer = (state, action) => {
  switch (action.type) {
    case 'Clear_Redux':
      return getInitialStates(state);
    default:
      return reducers(state, action);
  }
};

export default () => {
  let {store, sagasManager, sagaMiddleware} = configureStore(
    rootReducer,
    rootSaga
  );

  if (module.hot) {
    module.hot.accept(() => {
      const nextRootReducer = require('./').rootReducer;
      store.replaceReducer(nextRootReducer);
      const newYieldedSagas = require('../Sagas').default;
      sagasManager.cancel();
      sagasManager.done.then(() => {
        sagasManager = sagaMiddleware(newYieldedSagas);
      });
    });
  }

  return store;
};
