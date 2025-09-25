import {call, put} from 'redux-saga/effects';
import {navigation, Toast_Types, UserRole} from '../Constants';
import {ROUTE} from '../Navigation/RouteNames';
import {UserActions, AuthActions} from '../Constants/ActionNames';
import {catchError, setAuthorizationToken} from '../Utilities';

export function* loginRequest(api, action) {
  try {
    const {payload, showForgotpassword, onBecomeVenddor, show2FAModal} = action;

    const {count} = payload;
    delete payload.count;
    if (payload?.isCalledFromDrawer) {
      yield put(AuthActions.switchLoader());
    }
    const response = yield call(api.loginRequest, payload);

    const {data} = response;

    if (data?.isSuccess) {
      if (data?.code === 404) {
        catchError(
          "There doesn't appear to be an account associated with this email"
        );
        yield put(AuthActions.loginFailure());

        return;
      } else {
        yield put(AuthActions.setLoginResponseRequest(data));

        if (data?.result?.is2FARequired && !payload?.loginRole) {
          yield put(UserActions.setUser(data?.result));
          show2FAModal();
        } else {
          if (data?.code === 601) {
            //sending true it will directly change state to open modal
            onBecomeVenddor?.(true);
            yield put(AuthActions.loginSuccess());
          } else {
            if (!payload?.isCalledFromDrawer) {
              yield put(AuthActions.toggleLoggedInStatus());
            }

            let user = data?.result;
            user.RP = payload?.password;
            api.setAuthToken(user?.token);
            setAuthorizationToken(user?.token, user);

            yield put(AuthActions.loginSuccess(response?.data));
            yield put(UserActions.setUser(user));
            if (user) {
              if (
                user?.roleId === UserRole?.venddor &&
                !user?.isSchoolCompleted
              ) {
                yield put(UserActions.restrictVenddor(true));
              } else {
                yield put(UserActions.restrictVenddor(false));
              }
            }
          }
        }
      }
    } else {
      if (data?.code === 401) {
        // catchError('Please verify your account first');
        navigation.navigate(ROUTE.ACCOUNTVERIFY, {from: ROUTE.SIGNUPSCREEN});

        yield put(AuthActions.loginFailure());

        return;
      }

      if (count > 3) {
        navigation.navigate(ROUTE.FORGOTPASSWORDSCREEN);
        yield put(AuthActions.loginFailure());
      } else {
        yield put(AuthActions.loginFailure(true));
        showForgotpassword?.();
        catchError(
          'The login credentials you’ve entered are incorrect',
          Toast_Types.error
        );
      }
    }
  } catch (err) {
    catchError(
      'The login credentials you’ve entered are incorrect',
      Toast_Types.error
    );
    yield put(AuthActions.loginFailure(false));
  }
}

export function* setTokenRequest(api, action) {
  const {payload} = action;
  api.setAuthToken(payload.token);
  setAuthorizationToken(payload.token, payload.user);
}

export function* registerRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.registerRequest, payload);

    const {data} = response;

    if (data.isSuccess) {
      yield put(AuthActions.registerSuccess(data));
      catchError(
        'We have sent an email with a confirmation link to your email address. In order to complete the sign-up process, please click the confirmation link.',
        Toast_Types.success
      );
      navigation.navigate(ROUTE.SIGNINSCREEN);
    } else {
      catchError(data.message);
      yield put(AuthActions.registerFailure());
    }
  } catch (err) {
    yield put(AuthActions.registerFailure());
  }
}

export function* forgotRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.forgotRequest, payload);
    const {data} = response;
    if (data.isSuccess) {
      yield put(AuthActions.forgotSuccess(response.data));

      catchError(
        'We’ve sent an email link to reset your password',
        Toast_Types.success
      );
      navigation.navigate(ROUTE.SIGNINSCREEN);
    } else {
      yield put(AuthActions.forgotFailure());
      catchError(data.message);
    }
  } catch (err) {
    yield put(AuthActions.forgotFailure());
  }
}

export function* completeRegistrationRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.completeRegistrationRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(AuthActions.completeRegistrationSuccess(data?.result));
    } else {
      catchError(data?.message);
      yield put(AuthActions.completeRegistrationFailure());
    }
  } catch (err) {
    catchError();
    yield put(AuthActions.completeRegistrationFailure());
  }
}
