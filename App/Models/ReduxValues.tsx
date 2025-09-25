export interface ReduxValues {
  code: any;
  firstName: any;
  data: any;
  error: any;
  payload: any;
  loading: boolean;
}
export interface ReduxValues<T = any> {
  data: any;
  error: any;
  payload: any;
  loading: boolean;
}
