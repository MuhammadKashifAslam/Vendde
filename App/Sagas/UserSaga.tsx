import {call, put} from 'redux-saga/effects';
import {
  AuthActions,
  CategoryActions,
  FunnelActions,
  UserActions,
  VehicleActions,
} from '../Constants/ActionNames';
import ASYNC_VAR from '../Constants/AsyncVariables';
import MuverRedux from '../Redux/MuverRedux';
import Api from '../Services/Api';

import {
  navigation,
  newdateFormatTemp,
  Toast_Types,
  UserRole,
} from '../Constants';
import {ROUTE} from '../Navigation/RouteNames';
import {
  catchError,
  clearDataOnLogout,
  cloneDeep,
  getFromAsyncStorage,
  getImageNameFromUri,
  handleInterNetError,
  makeUserObject,
  saveInAsyncStorage,
  setAuthorizationToken,
} from '../Utilities';
import {UserData} from '../Models/UserData';

const api = Api.create();

function* sendTwoWayRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.sendTwoWayRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(UserActions.sendTwoWaySuccess(data?.result));
    } else {
      catchError(response?.data?.message);
      yield put(UserActions.sendTwoWayFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.sendTwoWayFailure());
  }
}

function* verifyTwoFactorRequest(api, action) {
  try {
    const {payload, show2FAModal, onBecomeVenddor} = action;
    const response = yield call(api.verifyTwoFactorRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      if (payload?.from === 'Auth') {
        // let payloadFore2FA = {password: payload?.password, alter2way: false};
        // yield put(UserActions.twoFAEnableRequest(payloadFore2FA));
        yield put(UserActions.verifyTwoFactorSuccess(data?.result));

        if (payload?.loginResponse?.data?.code === 601) {
          //sending true it will directly change state to open modal

          onBecomeVenddor?.(true);
          yield put(AuthActions.loginSuccess());
        } else {
          api.setAuthToken(payload?.user?.token);
          setAuthorizationToken(payload?.user?.token, payload?.user);
          yield put(AuthActions.loginSuccess(payload?.loginResponse?.data));
          if (payload?.user) {
            let user = payload?.user;
            if (
              user?.roleId === UserRole?.venddor &&
              !user?.isSchoolCompleted
            ) {
              yield put(UserActions.restrictVenddor(true));
            }
          }
          yield put(AuthActions.toggleLoggedInStatus());
        }
        show2FAModal ? show2FAModal() : null;
      } else {
        let payloadFore2FA = {password: payload?.password, alter2way: true};
        yield put(UserActions.twoFAEnableRequest(payloadFore2FA));
        yield put(UserActions.verifyTwoFactorSuccess(data?.result));
      }
    } else {
      catchError('The code you’ve input is incorrect', Toast_Types.error);
      yield put(UserActions.verifyTwoFactorFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.verifyTwoFactorFailure());
  }
}
function* twoFAEnableRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.twoFAEnableRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      if (payload?.alter2way) {
        yield put(UserActions.twoFAStepRequest(3));
        yield put(UserActions.twoFAEnableSuccess(data?.result));
        yield put(UserActions.userdetailRequest());
      } else {
        yield put(UserActions.twoFAStepRequest(1));
        yield put(UserActions.twoFAEnableSuccess(data?.result));
      }
    } else {
      catchError('The password you’ve entered is incorrect');
      yield put(UserActions.twoFAEnableFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.twoFAEnableFailure());
  }
}
function* deActivateAccountRequest(api, action) {
  try {
    const {onSuccess, onFailure} = action;
    const response = yield call(api.deActivateAccountRequest);
    const {data} = response;

    if (data?.isSuccess) {
      onSuccess && onSuccess();

      yield put(UserActions.deActivateAccountSuccess(data?.result));
    } else {
      onFailure && onFailure();

      yield put(UserActions.deActivateAccountFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.deActivateAccountFailure());
  }
}

function* confirmUserPasswordRequest(api, action) {
  try {
    const {payload, onSuccess} = action;
    const response = yield call(api.confirmUserPasswordRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(UserActions.confirmUserPasswordSuccess(data?.result));
      onSuccess && onSuccess(data?.result);
    } else {
      catchError(response?.data?.message);
      yield put(UserActions.confirmUserPasswordFailure(payload));
    }
  } catch (err) {
    catchError();
    yield put(UserActions.confirmUserPasswordFailure());
  }
}

function* removeConnectedVenderRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.removeConnectedVenderRequest);
    let data1 = response.data;
    if (data1?.isSuccess) {
      const response = yield call(api.getOneReviewOfMuverById, payload?.userId);

      let data2 = response.data;
      if (data2?.isSuccess) {
        const response = yield call(api.getuserDetail);
        // const {data} = response;
        let data3 = response.data;

        if (data3?.isSuccess) {
          yield put(UserActions.userdetailSuccess(data3?.result));
          yield put(UserActions.setUser(data3?.result));
          yield put(MuverRedux.getOneReviewByMuverIdSuccess(data2?.result));
          yield put(UserActions.removeConnectedVenderSuccess(data1?.result));
        } else {
          yield put(UserActions.userdetailFailure());
        }
      } else {
        yield put(MuverRedux.getOneReviewByMuverIdFailure());
      }
    } else {
      // handleInterNetError(response);
      catchError(data1?.message);
      yield put(UserActions.removeConnectedVenderFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.removeConnectedVenderFailure());
  }
}
function* uploadImage(api, action) {
  try {
    const {payload, updateEveryTimeProfile} = action;
    let image = getImageNameFromUri(payload.image);
    const body = new FormData();
    const newFile: any = {
      uri: payload.image,
      name: `${image.name}.${image.type}`,
      type: `image/${image.type}`,
    };
    body.append('files', newFile);

    let data = {
      image: body,
      type: payload.type,
    };

    const response = yield call(api.uploadImage, data);

    if (response?.data?.isSuccess) {
      const {data} = response;

      let userData: any = {};
      if (data && data?.result?.ProfileImage_1) {
        let newImage = data && data?.result && data?.result?.ProfileImage_1;

        userData.imageUrl = newImage;
      } else if (data && data?.result?.LicenceImage_1) {
        let newImage = data?.result?.LicenceImage_1;

        userData.licenseImageFront = newImage;
      } else if (data && data?.result?.LicenseImageBack_1) {
        let newImage = data?.result?.LicenseImageBack_1;

        userData.licenseImageBack = newImage;
      }

      yield put(UserActions.uploadProfilePictureSuccess(userData));
      updateEveryTimeProfile && updateEveryTimeProfile();
    } else {
      yield put(UserActions.uploadProfilePictureFailure());
    }
  } catch (err) {
    catchError();

    yield put(UserActions.uploadProfilePictureFailure());
  }
}

function* addAlerts(api, action) {
  try {
    const {payload} = action;

    const response = yield call(api.addAlerts, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(UserActions.addAlertsSuccess(data.result));
      catchError(
        'Your filters have been successfully saved',
        Toast_Types.success
      );
    } else {
      yield put(UserActions.addAlertsFailure());
    }
  } catch (err) {
    catchError();

    yield put(UserActions.addAlertsFailure());
  }
}

function* getuserdetailRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getuserDetail);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(UserActions.userdetailSuccess(response.data.result));
    } else {
      if (data?.message === 'Unauthorized') {
        clearDataOnLogout(yield put, true);
      } else {
        handleInterNetError(response);
      }
      yield put(UserActions.userdetailFailure());
    }
    // } else {
    //   handleInterNetError(response);

    //   yield put(UserActions.userdetailFailure());
    // }
  } catch (err) {
    catchError();

    yield put(UserActions.userdetailFailure());
  }
}
function* uploaduserdetailRequest(api, action) {
  try {
    const {payload} = action;

    let newPayload: UserData = cloneDeep(payload);

    if (newPayload?.dateOfBirth && newPayload?.dateOfBirth?.includes('T')) {
      newPayload.dateOfBirth = newdateFormatTemp(newPayload.dateOfBirth);
    }

    const response = yield call(api.adduserDetails, payload);
    const {data} = response;

    if (data) {
      if (data.isSuccess) {
        const response = yield call(
          api.getPrivateProfileInfoRequest,
          payload?.userId
        );

        const data2 = response.data;

        if (data2?.isSuccess) {
          yield put(UserActions.getPrivateProfileInfoSuccess(data2?.result));
        } else {
          yield put(UserActions.getPrivateProfileInfoFailure());
        }

        catchError(
          'Your changes have been successfully saved!',
          Toast_Types.success
        );

        let user = makeUserObject(payload);

        yield put(UserActions.adduserdetailSuccess());
        yield put(UserActions.userdetailSuccess(user));

        //saveInAsyncStorage(ASYNC_VAR.USER, payload);
      } else {
        catchError();

        yield put(UserActions.adduserdetailFailure());
      }
    } else {
      catchError();

      yield put(UserActions.adduserdetailFailure());
    }
  } catch (err) {
    catchError(err);

    yield put(UserActions.adduserdetailFailure());
  }
}

function* addupdateuseraddress(api, action) {
  try {
    const {payload, closeModal} = action;
    const response = yield call(api.addPersonaAddress, payload);
    const {data} = response;

    if (data) {
      if (data.isSuccess) {
        yield put(UserActions.userdetailRequest());
        yield put(UserActions.adduseraddressSuccess());
        catchError(
          'Your changes have been successfully saved!',
          Toast_Types.success
        );
        closeModal && closeModal();
      } else {
        catchError;
        yield put(UserActions.adduseraddressFailure());
      }
    } else {
      catchError();
      yield put(UserActions.adduseraddressFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.adduseraddressFailure());
  }
}

function* addupdateNotifications(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.addupdatenotifications, payload);

    const {data} = response;
    if (data) {
      if (data.isSuccess) {
        yield put(UserActions.addupdatenotificationsSuccess());
      } else {
        catchError();

        yield put(UserActions.addupdatenotificationsFailure());
      }
    } else {
      catchError();

      yield put(UserActions.addupdatenotificationsFailure());
    }
  } catch (err) {
    catchError();

    yield put(UserActions.addupdatenotificationsFailure());
  }
}

function* removeuserinfo(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.removeuserinfo, payload);
    const {data} = response;

    if (data) {
      if (data.isSuccess) {
        yield put(UserActions.removeuserinfoSuccess(response.data.result));
      } else {
        catchError();
        yield put(UserActions.removeuserinfoFailure());
      }
    } else {
      catchError();
      yield put(UserActions.removeuserinfoFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.removeuserinfoFailure());
  }
}

function* removevehiclefromgarage(api, action) {
  try {
    const {payload} = action;
    // yield put(CategoryActions.removeGarageVehicleRequest(payload));

    const response = yield call(api.removevehiclefromgarage, payload);

    const {data} = response;
    if (data.isSuccess) {
      yield put(CategoryActions.removeGarageVehicleRequest(payload));

      yield put(
        UserActions.removevehiclefromgarageSuccess(response.data.result)
      );
      yield put(VehicleActions.reloadGarage());
    } else {
      // catchError();
      catchError(
        'You can not remove this vehicle or data associated with it as it is currently involved in an ongoing transaction',
        Toast_Types.info
      );
      yield put(UserActions.removevehiclefromgarageFailure());
    }
  } catch (err) {
    // catchError();
    catchError(
      'You can not remove this vehicle or data associated with it as it is currently involved in an ongoing transaction',
      Toast_Types.info
    );
    yield put(UserActions.removevehiclefromgarageFailure());
  }
}

function* getconnectedsocialaccounts(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getsocialaccounts, payload);
    const {data} = response;
    if (data) {
      if (data.isSuccess) {
        yield put(
          UserActions.getconnectedsocialaccountsSuccess(response.data.result)
        );
      } else {
        catchError();
        yield put(UserActions.getconnectedsocialaccountsFailure());
      }
    } else {
      catchError();
      yield put(UserActions.getconnectedsocialaccountsFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getconnectedsocialaccountsFailure());
  }
}

function* removeallphotosfromgarage(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.removeallphotosfromgarage, payload);
    const {data} = response;
    if (data.isSuccess) {
      yield put(
        UserActions.removeallphotosfromgarageSuccess(response.data.result)
      );
      yield put(VehicleActions.reloadGarage());
    } else {
      catchError();
      yield put(UserActions.removeallphotosfromgarageFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.removeallphotosfromgarageFailure());
  }
}

function* changepassword(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.changepassword, payload);

    if (response?.data?.isSuccess) {
      const {data} = response;

      yield put(UserActions.changeuserpasswordSuccess(response.data.result));
      catchError('Your password has been updated', Toast_Types.success);
    } else {
      catchError('Old password does not match our records, please try again');
      yield put(UserActions.changeuserpasswordFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.changeuserpasswordFailure());
  }
}

function* uploadusersignature(api, action) {
  try {
    const {payload} = action;

    let image = getImageNameFromUri(payload.image);
    const body = new FormData();
    const newFile: any = {
      uri: payload.image,
      name: `${image.name}.${image.type}`,
      type: `image/${image.type}`,
    };

    body.append('files', newFile);
    let data = {
      image: body,
      type: payload.type,
    };

    const response = yield call(api.uploadImage, data);
    const data2 = response.data;
    if (data2?.isSuccess) {
      yield put(UserActions.uploadusersignatureSuccess(data2?.result));

      catchError(
        'Your changes have been successfully saved!',
        Toast_Types.success
      );
      yield put(UserActions.userdetailRequest());
    } else {
      catchError();

      yield put(UserActions.uploadusersignatureFailure());
    }
  } catch (err) {
    catchError();

    yield put(UserActions.uploadusersignatureFailure());
  }
}

function* removesignature(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.removesignature, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(UserActions.removeUserSignatureSuccess(response.data.result));
    } else {
      catchError();
      yield put(UserActions.removeUserSignatureFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.removeUserSignatureFailure());
  }
}

function* addPreQualification(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.addPreQualification, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(UserActions.addPreQualificationSuccess(response.data.result));
    } else {
      yield put(UserActions.addPreQualificationFailure());
    }
  } catch (err) {
    yield put(UserActions.addPreQualificationFailure());
  }
}

function* getMemberSpecificAlertsByMuver(api, action) {
  try {
    const {payload} = action;

    const response = yield call(api.getMemberSpecificAlertsByMuver, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(
        UserActions.getMemberSpecificAlertsByMuverSuccess(response.data.result)
      );
    } else {
      yield put(UserActions.getMemberSpecificAlertsByMuverFailure());
    }
  } catch (err) {
    yield put(UserActions.getMemberSpecificAlertsByMuverFailure());
  }
}

function* findMuversRequest(api, action) {
  try {
    const {payload} = action;

    const response = yield call(api.findMuversRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(UserActions.findMuversSuccess(response.data.result));
    } else {
      yield put(UserActions.findMuversFailure());
    }
  } catch (err) {
    yield put(UserActions.findMuversFailure());
  }
}

function* connectMuverRequest(api, action) {
  try {
    const {payload} = action;

    const response = yield call(api.connectMuverRequest, payload);
    const {data} = response;
    let data1 = response.data;

    if (data1?.isSuccess) {
      // let user = {
      //   connectedMuver: payload,
      // };

      const response = yield call(api.getOneReviewOfMuverById, payload?.userId);
      const {data} = response;
      let data2 = response.data;

      if (data2?.isSuccess) {
        const response = yield call(api.getuserDetail);
        // const {data} = response;
        let data3 = response.data;

        if (data3?.isSuccess) {
          let newData = {
            IGT: false,
          };
          yield put(FunnelActions.setIGotThisRedux(newData));
          yield put(UserActions.userdetailSuccess(data3?.result));
          yield put(UserActions.setUser(data3?.result));
          yield put(MuverRedux.getOneReviewByMuverIdSuccess(data2?.result));

          yield put(UserActions.connectMuverSuccess(data1?.result));
        }
        // else
        // {
        //   yield put(UserActions.userdetailFailure());
        // }
      } else {
        //  catchError("went wrong on get one review")
        yield put(MuverRedux.getOneReviewByMuverIdFailure());
      }
    } else {
      //   catchError("went wrong onconnect muver")
      yield put(UserActions.connectMuverFailure());
    }
  } catch (err) {
    yield put(UserActions.connectMuverFailure());
  }
}

const onScanCard = async (payload) => {
  // const token = (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;
  const token = await (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;
  try {
    const response = await api.onLicenseScan(payload, token);

    return response.data;
  } catch (error) {
    catchError(error);
  }
};

function* getmembersofmuverRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.searchMembersFromMuverAlerts, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(UserActions.getMembersOfConnectedMuverSuccess(data?.result));
    } else {
      yield put(UserActions.getMembersOfConnectedMuverFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getMembersOfConnectedMuverFailure());
  }
}

function* deleteAlertRequest(api, action) {
  try {
    const {payload, onSuccess} = action;
    const response = yield call(api.deleteAlertRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(UserActions.deleteAlertSuccess(data?.result));
      onSuccess ? onSuccess(data?.result) : null;
      // yield put(UserActions.userdetailRequest());
      // yield put(UserActions.getMembersOfConnectedMuverRequest(text));
    } else {
      yield put(UserActions.deleteAlertFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.deleteAlertFailure());
  }
}

const simpleImageUpload = async (payload) => {
  //  const token = (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;
  const token = await (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;
  try {
    const response = await api.simpleImageUpload(payload, token);
    return response.data;
  } catch (error) {
    catchError(error);
  }
};

const simpleGarageImageUpload = async (payload) => {
  //  const token = (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;
  const token = await (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;
  try {
    const response = await api.simpleGarageImageUpload(payload, token);
    return response.data;
  } catch (error) {
    catchError(error);
  }
};

function* getMembersToWhomeAlertsAssigned(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getMembersToWhomeAlertsAssigned, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(
        UserActions.getMembersToWhomeAlertsAssignedSuccess(data?.result)
      );
    } else {
      catchError();
      yield put(UserActions.getMembersToWhomeAlertsAssignedFailure());
    }
  } catch (err) {
    // catchError(err);

    yield put(UserActions.getMembersToWhomeAlertsAssignedFailure());
  }
}

function* getMuverConnectedMemberRequest(api, action) {
  try {
    const {payload, isPagination} = action;
    const response = yield call(api.getMuverConnectedMemberRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(
        UserActions.getMuverConnectedMemberSuccess(data?.result, isPagination)
      );
    } else {
      yield put(UserActions.getMuverConnectedMemberFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getMuverConnectedMemberFailure());
  }
}

function* getIntrestedMemberRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getIntrestedMemberRequest, payload);

    const {data} = response;
    if (data?.isSuccess) {
      yield put(UserActions.getIntrestedMemberSuccess(data?.result));
    } else {
      yield put(UserActions.getIntrestedMemberFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getIntrestedMemberFailure());
  }
}

function* removeLicenseImagesRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.RemoveLicenseImages, payload);
    const {data} = response;
    if (data?.isSuccess) {
      let userData: any = {};
      if (payload === 1) {
        userData.licenseImageFront = '';
      } else {
        userData.licenseImageBack = '';
      }
      yield put(UserActions.removeLicenseImagesSuccess(userData));
    } else {
      yield put(UserActions.removeLicenseImagesFailure());
    }
  } catch (err) {
    catchError(err);
    yield put(UserActions.removeLicenseImagesFailure());
  }
}

function* addFlinksCredentialsRequest(api, action) {
  try {
    const {payload, onSuccess} = action;
    const response = yield call(api.addFlinksCredentialsRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(UserActions.addFlinksCredentialsSuccess(data?.result));

      onSuccess?.();
    } else {
      yield put(UserActions.addFlinksCredentialsFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.addFlinksCredentialsFailure());
  }
}

function* getConnectedAccountDetailsRequest(api, action) {
  try {
    const {payload, flinksOnSuccess} = action;
    const response = yield call(api.getConnectedAccountDetailsRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      if (flinksOnSuccess) {
        flinksOnSuccess(data?.result);
        return;
      } else {
        yield put(UserActions.getConnectedAccountDetailsSuccess(data?.result));
      }
    } else {
      yield put(UserActions.getConnectedAccountDetailsFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getConnectedAccountDetailsFailure());
  }
}

function* removeFlinksAccountRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.removeFlinksAccountRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(UserActions.removeFlinksAccountSuccess(data?.result));
      catchError('Your account details have been removed', Toast_Types.success);
    } else {
      yield put(UserActions.removeFlinksAccountFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.removeFlinksAccountFailure());
  }
}

function* getOnfidoSDKTokenRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getOnfidoSDKTokenRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(UserActions.getOnfidoSDKTokenSuccess(data?.result));
    } else {
      yield put(UserActions.getOnfidoSDKTokenFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getOnfidoSDKTokenFailure());
  }
}

function* checkOnfidoResultRequest(api, action) {
  try {
    const {payload, onBackCallOnfidoStatus} = action;
    let response;
    let count = 0;
    catchError(
      'We are verifying your documents and it will take three to four minutes.',
      Toast_Types?.info
    );
    while (!response?.data?.result && count < 5) {
      count++;
      response = yield call(api.CheckOnfidoResult, payload);
    }
    const {data} = response;
    if (data?.isSuccess) {
      setTimeout(() => {
        onBackCallOnfidoStatus(data?.result);
      }, 10000 * 6);
    } else {
      yield put(UserActions.checkOnfidoResultFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.checkOnfidoResultFailure());
  }
}

function* getOnfidoStatusRequest(api, action) {
  try {
    const {payload, setOnfidoResultstatically} = action;
    const response = yield call(api.getOnfidoStatusRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      if (setOnfidoResultstatically) {
        setOnfidoResultstatically(data);
        return;
      }
      yield put(UserActions.getOnfidoStatusSuccess(data?.result));
    } else {
      yield put(UserActions.getOnfidoStatusFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getOnfidoStatusFailure());
  }
}

function* becomeAVenddorRequest(api, action) {
  try {
    const {payload} = action;

    const response = yield call(api.becomeAVenddorRequest, payload);

    const {data} = response;

    if (data?.isSuccess) {
      catchError(
        data?.result
          ? 'Your appointment request has been submitted'
          : "You've already submitted an appointment request",
        data?.result ? Toast_Types.success : Toast_Types.info
      );

      yield put(UserActions.becomeAVenddorSuccess(data?.result));
    } else {
      catchError();
      //TODO:  remove from here

      yield put(UserActions.becomeAVenddorFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.becomeAVenddorFailure());
  }
}

function* getEquiFaxQuestionsRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getEquiFaxQuestionsRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      navigation.navigate(ROUTE.CHECKVERIFICATION, {data: payload});

      yield put(UserActions.getEquiFaxQuestionsSuccess(data?.result));
    } else {
      yield put(UserActions.getEquiFaxQuestionsFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getEquiFaxQuestionsFailure());
  }
}

// function* saveEquiFaxAnswersRequest(api, action) {
//   try {
//     const {payload, onSuccess} = action;
//     const response = yield call(api.saveEquiFaxAnswersRequest, payload);
//     const {data} = response;
//     if (data?.isSuccess) {
//       onSuccess();
//       yield put(UserActions.saveEquiFaxAnswersSuccess(data?.result));
//     } else {
//       yield put(UserActions.saveEquiFaxAnswersFailure());
//     }
//   } catch (err) {
//     catchError();
//     yield put(UserActions.saveEquiFaxAnswersFailure());
//   }
// }

// function* savePreQualificationRequest(api, action) {
//   try {
//     const {payload, onSuccess} = action;
//     const response = yield call(api.savePreQualificationRequest, payload);
//     const {data} = response;
//     if (data?.isSuccess) {
//       onSuccess();
//       yield put(UserActions.savePreQualificationSuccess(data?.result));
//     } else {
//       yield put(UserActions.savePreQualificationFailure());
//     }
//   } catch (err) {
//     catchError();
//     yield put(UserActions.savePreQualificationFailure());
//   }
// }

// function* getPreQualificationRequest(api, action) {
//   try {
//     const {payload} = action;
//     const response = yield call(api.getPreQualificationRequest, payload);
//     const {data} = response;

//     if (data?.isSuccess) {
//       yield put(UserActions.getPreQualificationSuccess(data?.result));
//     } else {
//       yield put(UserActions.getPreQualificationFailure());
//     }
//   } catch (err) {
//     catchError();
//     yield put(UserActions.getPreQualificationFailure());
//   }
// }

// function* getScoreRequest(api, action) {
//   try {
//     const {payload} = action;
//     const response = yield call(api.getScoreRequest, payload);
//     const {data} = response;

//     if (data?.isSuccess) {
//       yield put(UserActions.getScoreSuccess(data?.result));
//     } else {
//       yield put(UserActions.getScoreFailure());
//     }
//   } catch (err) {
//     catchError();
//     yield put(UserActions.getScoreFailure());
//   }
// }

const getPreQualificationFromVenddorProfile = async (payload) => {
  const token = (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;
  try {
    const response = await api.getPreQualificationRequest(payload, token);

    return response.data;
  } catch (error) {
    catchError(error);
  }
};

function* closeMyAccountRequest(api, action) {
  try {
    const {onSuccess, onFailed} = action;

    const response = yield call(api.closeMyAccountRequest);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(UserActions.closeMyAccountSuccess(data?.result));
      onSuccess && onSuccess();
    } else {
      onFailed && onFailed();
      yield put(UserActions.closeMyAccountFailure());

      // catchError(data?.message);
    }
  } catch (err) {
    catchError();
    yield put(UserActions.closeMyAccountFailure());
  }
}

const ResendActivationLinkRequest = async (payload) => {
  const token = (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;

  try {
    const response = await api.ResendActivationLinkRequest(payload, token);
    return response.data;
  } catch (error) {
    catchError(error);
  }
};

function* getSpecialEventsRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getSpecialEventsRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(UserActions.getSpecialEventsSuccess(data?.result?.items));
    } else {
      yield put(UserActions.getSpecialEventsFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getSpecialEventsFailure());
  }
}

function* subscribeEventRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.subscribeEventRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(UserActions.subscribeEventSuccess(data?.result));
    } else {
      yield put(UserActions.subscribeEventFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.subscribeEventFailure());
  }
}

function* getAssociatedUserRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getAssociatedUserRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(UserActions.getAssociatedUserSuccess(data?.result));
    } else {
      yield put(UserActions.getAssociatedUserFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getAssociatedUserFailure());
  }
}

function* getUserAttributeRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getUserAttributeRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(UserActions.getUserAttributeSuccess(data?.result));
    } else {
      yield put(UserActions.getUserAttributeFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getUserAttributeFailure());
  }
}

function* getVenddorsDetailRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getVenddorsDetail, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(UserActions.getVenddorsDetailSuccess(data?.result));
    } else {
      yield put(UserActions.getVenddorsDetailFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getVenddorsDetailFailure());
  }
}

function* getVenddorListingVehicleRequest(api, action) {
  try {
    const {payload, isPagination} = action;
    const response = yield call(api.getVenddorListingVehicleRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(
        UserActions.getVenddorListingVehicleSuccess(data?.result, isPagination)
      );
    } else {
      yield put(UserActions.getVenddorListingVehicleFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getVenddorListingVehicleFailure());
  }
}

function* getPrivateProfileInfoRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getPrivateProfileInfoRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(UserActions.getPrivateProfileInfoSuccess(data?.result));
    } else {
      yield put(UserActions.getPrivateProfileInfoFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getPrivateProfileInfoFailure());
  }
}

function* getAssociatedMemberRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getAssociatedMemberRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(UserActions.getAssociatedMemberSuccess(data?.result));
    } else {
      yield put(UserActions.getAssociatedMemberFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getAssociatedMemberFailure());
  }
}

function* getAssociatedMemberDetailRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getAssociatedMemberDetailRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(UserActions.getAssociatedMemberDetailSuccess(data?.result));
    } else {
      yield put(UserActions.getAssociatedMemberDetailFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getAssociatedMemberDetailFailure());
  }
}

const getMemberProfileFromVenddorProfile = async (payload) => {
  const token = (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;
  try {
    const response = await api.getPrivateProfileInfoRequest(payload, token);
    return response.data;
  } catch (error) {
    catchError(error);
  }
};
const getUserAttributeForMemberRequest = async (payload) => {
  const token = (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;
  try {
    const response = await api.getUserAttributeRequest(payload, token);
    return response.data;
  } catch (error) {
    catchError(error);
  }
};

function* getWebinarEventDetailRequest(api, action) {
  try {
    const response = yield call(api.getWebinarEventDetailRequest);
    let {data} = response;
    if (data?.isSuccess) {
      let alteredData = data?.result;

      if (alteredData?.startDate) {
        alteredData.remainingTime =
          alteredData?.startDate?.split('T')[0] + 'T' + alteredData?.startTime;
        data.result = alteredData;
      }

      yield put(UserActions.getWebinarEventDetailSuccess(data?.result));
    } else {
      yield put(UserActions.getWebinarEventDetailFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.getWebinarEventDetailFailure());
  }
}

function* registerForWebinarRequest(api, action) {
  try {
    const {payload, openVideo} = action;
    const response = yield call(api.registerForWebinarRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      openVideo && openVideo(data?.result);

      yield put(UserActions.registerForWebinarSuccess(data?.result));
    } else {
      yield put(UserActions.registerForWebinarFailure());
    }
  } catch (err) {
    catchError();
    yield put(UserActions.registerForWebinarFailure());
  }
}

export {
  getUserAttributeForMemberRequest,
  getPreQualificationFromVenddorProfile,
  getMemberProfileFromVenddorProfile,
  getAssociatedMemberDetailRequest,
  getAssociatedMemberRequest,
  getPrivateProfileInfoRequest,
  getVenddorListingVehicleRequest,
  getVenddorsDetailRequest,
  getAssociatedUserRequest,
  subscribeEventRequest,
  getSpecialEventsRequest,
  ResendActivationLinkRequest,
  closeMyAccountRequest,
  verifyTwoFactorRequest,
  //getPreQualificationRequest,
  checkOnfidoResultRequest,
  getOnfidoSDKTokenRequest,
  uploadImage,
  getUserAttributeRequest,
  twoFAEnableRequest,
  removeFlinksAccountRequest,
  getIntrestedMemberRequest,
  addAlerts,
  simpleImageUpload,
  simpleGarageImageUpload,
  getuserdetailRequest,
  uploaduserdetailRequest,
  addupdateuseraddress,
  onScanCard,
  addupdateNotifications,
  //getScoreRequest,
  removeuserinfo,
  removevehiclefromgarage,
  getconnectedsocialaccounts,
  removeallphotosfromgarage,
  changepassword,
  uploadusersignature,
  removesignature,
  addPreQualification,
  getMemberSpecificAlertsByMuver,
  findMuversRequest,
  connectMuverRequest,
  getmembersofmuverRequest,
  deleteAlertRequest,
  getMembersToWhomeAlertsAssigned,
  getMuverConnectedMemberRequest,
  removeConnectedVenderRequest,
  confirmUserPasswordRequest,
  removeLicenseImagesRequest,
  addFlinksCredentialsRequest,
  getConnectedAccountDetailsRequest,
  deActivateAccountRequest,
  getOnfidoStatusRequest,
  sendTwoWayRequest,
  becomeAVenddorRequest,
  getEquiFaxQuestionsRequest,
  getWebinarEventDetailRequest,
  registerForWebinarRequest,
};
