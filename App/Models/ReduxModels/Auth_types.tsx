import {ReduxValues} from '../ReduxValues';

export interface Auth_types {
  login: ReduxValues;
  forgot: ReduxValues;
  isLoggedIn: boolean;
  isLoading: boolean;
  setLoginResponse: ReduxValues;
  merge: any;
  setTokenRequest: ReduxValues;
  register: ReduxValues;
  switchLoader: boolean;
}
