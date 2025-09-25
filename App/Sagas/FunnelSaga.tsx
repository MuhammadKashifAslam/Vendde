import {all, call, put} from 'redux-saga/effects';
import {ASYNC_VAR, FunnelTypes, navigation, Toast_Types} from '../Constants';
import {ROUTE} from '../Navigation/RouteNames';
import {
  VehicleActions,
  FunnelActions,
  CategoryActions,
  ProtectionPlanActions,
} from '../Constants/ActionNames';
import {
  catchError,
  checkUserData,
  getFromAsyncStorage,
  isEmptyObject,
} from '../Utilities';
import API from '../Services/Api';

const api = API.create();
function* getPDFRequest(api, action) {
  try {
    const {payload, downloadFile} = action;

    const response = yield call(api.getPDFRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(FunnelActions.getPDFSuccess(data?.result));
      downloadFile ? downloadFile(data?.result) : null;
    } else {
      catchError();
      yield put(FunnelActions.getPDFFailure());
    }
  } catch (err) {
    catchError();
    yield put(FunnelActions.getPDFFailure());
  }
}

function* cancelOrderFunnelRequest(api, action) {
  try {
    const {payload, garageId, onSuccess} = action;
    // onSuccess ? onSuccess() : null;
    const response = yield call(api.cancelOrderFunnelRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(VehicleActions.reloadGarage());
      yield put(VehicleActions.onToggleFavorite());
      yield put(FunnelActions.cancelOrderFunnelSuccess(data?.result));
      let newData = {
        IGT: false,
      };
      yield put(FunnelActions.setIGotThisRedux(newData));
      yield put(ProtectionPlanActions.clearFixedDamagedData(true));
      // yield put(CategoryActions.getItemByGarageIdRequest(garageId?.garageId));
      onSuccess ? onSuccess() : null;
    } else {
      yield put(FunnelActions.cancelOrderFunnelFailure());
    }
  } catch (err) {
    catchError();
    yield put(FunnelActions.cancelOrderFunnelFailure());
  }
}

function* uploadDocuments(api, action) {
  try {
    const {payload, screen} = action;
    let body;
    let response = yield all(
      payload.map((item, index) => {
        let image = {
          name: item.image.name,
          type: item.image.type,
        };

        body = new FormData();
        ``;
        const newFile = {
          uri: payload.image,
          name: `${image.name}`,
          type: `image/${image.type}`,
        };
        body.append('files', JSON.stringify(newFile));

        let data = {
          image: body,
          type: item.imageType,
        };

        let response = call(api.uploadImage, data);

        return response;
      })
    );

    yield put(FunnelActions.uploadDocumentsSuccess(true));
    navigation.navigate(ROUTE.FunnelsStack, {
      screen: screen,
    });
  } catch (err) {
    catchError();

    yield put(FunnelActions.uploadDocumentsFailure());
  }
}
function* saveorderFunnelRequest(api, action) {
  try {
    const {payload} = action;

    const response = yield call(
      api.saveOrderFunnel,
      payload.dataForSaveOrderFunnel
    );
    const {data} = response;
    if (data?.code === 602) {
      yield put(FunnelActions.saveOrderFunnelFailure());

      // yield put(FunnelActions.setMyVehicleForTrade(null));
      checkUserData();
    } else if (data?.code === 603) {
      yield put(FunnelActions.saveOrderFunnelFailure());
      yield put(VehicleActions.onToggleFavorite());

      catchError('We’re sorry, this vehicle is locked', Toast_Types.error);
      navigation.goBack();
    } else {
      if (data.isSuccess) {
        if (
          payload?.dataForSaveOrderFunnel?.stepNumber === 3 &&
          !payload?.dataForSaveOrderFunnel?.orderFunnelId &&
          response?.data?.result?.orderFunnelId
        ) {
          yield call(
            triggerTPFunnelEmail,
            response?.data?.result?.orderFunnelId
          );
        }
        if (payload?.getGarageData) {
          let tradeGarageData = {
            //response.data?.result?.orderFunnelTypeId
            garageId:
              response.data?.result?.orderFunnelTypeId === FunnelTypes.Purchase
                ? response.data?.result?.garageId
                  ? response.data?.result?.garageId
                  : 0
                : response.data?.result?.tradeInGarageId
                ? response.data?.result?.tradeInGarageId
                : 0,
            Status: 'vehicleForTrade',
          };

          response.data?.result?.stepNumber === 4
            ? //Passing true to clear protection plan as well in clearFixedDamageData
              yield put(ProtectionPlanActions.clearFixedDamagedData(true))
            : null;
          response.data?.result?.stepNumber === 6
            ? yield put(FunnelActions.getGarageItemByIdRequest(tradeGarageData))
            : yield put(
                FunnelActions.getGarageItemByIdRequest(payload.getGarageData)
              );
        }

        yield put(FunnelActions.saveOrderFunnelSuccess(response.data));
        yield put(VehicleActions.reloadGarage());
        yield put(VehicleActions.onToggleFavorite());
        // yield put(
        //   CategoryActions.getItemByGarageIdRequest(
        //     response?.data?.result?.garageId
        //   )
        // );

        response.data?.result?.stepNumber === 2
          ? yield put(FunnelActions.setTradeStep('shop'))
          : response.data?.result?.stepNumber === 3
          ? yield put(
              FunnelActions.setTradeStep('Pick your payment & protection')
            )
          : response.data?.result?.stepNumber === 4
          ? [yield put(FunnelActions.setTradeStep('Upload Documents'))]
          : response.data?.result?.stepNumber === 5
          ? [yield put(FunnelActions.setTradeStep('Delivery preference'))]
          : response.data?.result?.stepNumber === 6
          ? response.data?.result?.isCompleted === false
            ? yield put(FunnelActions.setTradeStep('Bill of Sale'))
            : yield put(FunnelActions.setTradeStep('final'))
          : null;
        navigation.navigate(ROUTE.FunnelsStack, {
          screen: ROUTE.TRADEPURCHASE,
        });
      } else {
        catchError();
        yield put(FunnelActions.saveOrderFunnelFailure());
      }
    }
  } catch (err) {
    console.log(err);
    catchError();
    yield put(FunnelActions.saveOrderFunnelFailure());
  }
}

const triggerTPFunnelEmail = async (funnelId: number) => {
  const token = await (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;
  try {
    const response = await api.triggerTPFunnelEmail(funnelId, token);
    return response.data;
  } catch (error) {
    catchError(error);
  }
};

function* getDocumentByGarageId(api, action) {
  try {
    const {payload} = action;

    const response = yield call(api.getDocumentByGarageId, payload);
    const {data} = response;
    if (data.isSuccess) {
      yield put(FunnelActions.getDocumentByGarageIdSuccess(response.data));
    } else {
      catchError();
      yield put(FunnelActions.getDocumentByGarageIdFailure());
    }
  } catch (err) {
    catchError();
    yield put(FunnelActions.getDocumentByGarageIdFailure());
  }
}
function* getGarageItemByGarageId(api, action) {
  try {
    const {payload} = action;

    const response = yield call(api.getGarageItemById, payload.garageId);

    const {data} = response;
    if (data.isSuccess) {
      if (action?.payload?.Type === 'ValuationScreen') {
        yield put(VehicleActions.addVehicleField(data.result));
      }
      yield put(
        FunnelActions.getGarageItemByIdSuccess(
          response.data.result,
          payload.Status
        )
      );
    } else {
      catchError();

      yield put(FunnelActions.getGarageItemByIdFailure());
    }
  } catch (err) {
    catchError();
    yield put(FunnelActions.getGarageItemByIdFailure());
  }
}

function* addFunnelRequest(api, action) {
  try {
    const {payload, screen, valuationData, from} = action;

    if (valuationData && !isEmptyObject(valuationData)) {
      const response = yield call(api.updateValuationRequest, valuationData);
      const {data} = response;

      if (data?.isSuccess) {
        const responseSaveOrderFunnel = yield call(
          api.saveOrderFunnel,
          payload
        );
        const {data: orderFunnelData} = responseSaveOrderFunnel;
        if (data?.code === 602) {
          yield put(FunnelActions.addFunnelFailure());
          checkUserData();
          // catchError('Please complete your profile to proceed');
          // navigation.navigate(ROUTE.PERSONALDETAILSCREEN, {
          //   screen: ROUTE.PERSONALDETAILSCREEN,
          // });
        } else if (data?.code === 603) {
          yield put(FunnelActions.addFunnelFailure());
          yield put(VehicleActions.onToggleFavorite());

          catchError('We’re sorry, this vehicle is locked', Toast_Types.error);
          navigation.goBack();
        } else {
          if (orderFunnelData?.isSuccess) {
            yield put(FunnelActions.addFunnelSuccess(orderFunnelData?.result));
            yield put(
              CategoryActions.getItemByGarageIdRequest(
                orderFunnelData?.result?.garageId
              )
            );
            yield put(VehicleActions.reloadGarage());
            yield put(VehicleActions.onToggleFavorite());

            navigation.navigate(ROUTE.FunnelsStack, {
              screen: screen,
              params: {...(from ? {from: from} : null)},
            });

            yield put(CategoryActions.fetchCategoryListRequest());

            let orderFunnel = {
              orderFunnel: orderFunnelData?.result,
            };

            yield put(VehicleActions.addVehicleField(orderFunnel));
          } else {
            yield put(FunnelActions.addFunnelFailure());
          }
        }
      } else {
        yield put(FunnelActions.addFunnelFailure());
      }
    } else {
      const response = yield call(api.saveOrderFunnel, payload);
      const {data} = response;

      if (data?.code === 602) {
        yield put(FunnelActions.addFunnelFailure());
        // catchError('Please complete your profile to proceed');
        // navigation.navigate(ROUTE.PERSONALDETAILSCREEN, {
        //   screen: ROUTE.PERSONALDETAILSCREEN,
        // });
        checkUserData();
      } else if (data?.code === 603) {
        yield put(FunnelActions.addFunnelFailure());
        catchError('We’re sorry, this vehicle is locked', Toast_Types.error);
        yield put(VehicleActions.onToggleFavorite());
        navigation.goBack();
      } else {
        if (data?.isSuccess) {
          yield put(FunnelActions.addFunnelSuccess(data?.result));
          yield put(
            CategoryActions.getItemByGarageIdRequest(data?.result?.garageId)
          );
          navigation.navigate(ROUTE.FunnelsStack, {
            screen: screen,
            params: {...(from ? {from: from} : null)},
          });

          let orderFunnel = {
            orderFunnel: data?.result,
          };

          yield put(VehicleActions.addVehicleField(orderFunnel));
        } else {
          yield put(FunnelActions.addFunnelFailure());
        }
      }
    }
  } catch (err) {
    catchError();
    yield put(FunnelActions.addFunnelFailure());
  }
}
function* signAgreementRequest(api, action) {
  try {
    const {
      agreementData,
      payload,
      goToScreen,
      pipeLineStatusUpload,
      notification,
    } = action;
    const response = yield call(api.signAgreementRequest, agreementData);
    const {data} = response;
    if (data?.isSuccess) {
      if (Object.keys(payload).length) {
        const agreementResponse = yield call(api.saveOrderFunnel, payload);
        const {data: data2} = agreementResponse;
        // ``;

        if (data2?.isSuccess) {
          yield put(VehicleActions.onToggleFavorite());
          yield put(VehicleActions.reloadGarage());
          //TODO:remove garage api after discussing with me
          if (pipeLineStatusUpload) {
            const responseDeal = yield call(
              api.updateDealStatus,
              pipeLineStatusUpload
            );
          }

          notification && sendNotification(notification.notification1);
          // if (data2?.result?.garageId) {
          //   yield put(
          //     CategoryActions.getItemByGarageIdRequest(data2?.result?.garageId)
          //   );
          // }
          navigation.navigate(goToScreen);
          yield put(FunnelActions.signAgreementSuccess(data?.result));
        } else {
          yield put(FunnelActions.signAgreementFailure());
        }
      } else {
        yield put(FunnelActions.signAgreementSuccess(data?.result));
        // yield put(VehicleActions.onToggleFavorite());
        // yield put(VehicleActions.reloadGarage());
        goToScreen && goToScreen();
      }
    } else {
      yield put(VehicleActions.reloadGarage());
      yield put(VehicleActions.onToggleFavorite());

      yield put(FunnelActions.signAgreementFailure());
    }
  } catch (err) {
    catchError(err);
    yield put(FunnelActions.signAgreementFailure());
  }
}
const sendNotification = async (payload) => {
  const token = (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;
  try {
    const response = await api.sendNotification(payload, token);
    const {data} = response;
    return data?.result;
  } catch (err) {
    catchError();
  }
};
////BackUP for testing

// function* signAgreementRequest(api, action) {
//   try {
//     const {payload, agreementData, goToScreen} = action;
//     // yield put(FunnelActions.signAgreementFailure());
//     const response = yield call(api.signAgreementRequest, agreementData);
//     const {data} = response;
//     if (data?.isSuccess) {
//       const agreementResponse = yield call(api.saveOrderFunnel, payload);

//       const {data: data2} = agreementResponse;
//       ``;

//       if (data2?.isSuccess) {
//         yield put(FunnelActions.signAgreementSuccess(data?.result));
//         navigation.navigate(goToScreen);
//         yield put(
//           CategoryActions.getItemByGarageIdRequest(data2?.result?.garageId)
//         );
//       } else {
//         yield put(FunnelActions.signAgreementFailure());
//       }

//       // yield put(
//       //   FunnelActions.saveOrderFunnelRequest({
//       //     payload,
//       //     // getGarageData,
//       //   }),
//       // );
//     } else {
//       yield put(FunnelActions.signAgreementFailure());
//     }
//   } catch (err) {
//     catchError(err);
//     yield put(FunnelActions.signAgreementFailure());
//   }
// }

function* reSubmitAgreementRequest(api, action) {
  try {
    const {payload, agreementData} = action;
    const response = yield call(api.signAgreementRequest, agreementData);
    const {data} = response;
    if (data?.isSuccess) {
      if (payload) {
        const responseDeal = yield call(api.updateDealStatus, payload);

        const {data: data2} = responseDeal;

        if (data2?.isSuccess) {
          yield put(VehicleActions.reloadGarage());
          yield put(VehicleActions.onToggleFavorite());

          yield put(CategoryActions.fetchCategoryListRequest());
          yield put(FunnelActions.reSubmitAgreementSuccess(data?.result));
          navigation.navigate(ROUTE.MYCARS);
        } else {
          yield put(FunnelActions.reSubmitAgreementFailure());
        }
      } else {
        // yield put(CategoryActions.fetchCategoryListRequest());
        yield put(VehicleActions.reloadGarage());
        yield put(VehicleActions.onToggleFavorite());

        yield put(FunnelActions.reSubmitAgreementSuccess(data?.result));
        yield put(
          CategoryActions.getItemByGarageIdRequest(data?.result?.garageId)
        );
        navigation.navigate(ROUTE.MYCARS);
      }
    } else {
      yield put(FunnelActions.reSubmitAgreementFailure());
    }
  } catch (err) {
    catchError();
    yield put(FunnelActions.reSubmitAgreementFailure());
  }
}

function* orderRequiredDetailRequest(api, action) {
  try {
    const {payload, update} = action;
    const response = yield call(api.orderRequiredDetailRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(FunnelActions.orderRequiredDetailSuccess(data?.result));
    } else {
      yield put(FunnelActions.orderRequiredDetailFailure());
    }
  } catch (err) {
    catchError();
    yield put(FunnelActions.orderRequiredDetailFailure());
  }
}

export {
  saveorderFunnelRequest,
  uploadDocuments,
  getDocumentByGarageId,
  getGarageItemByGarageId,
  addFunnelRequest,
  signAgreementRequest,
  reSubmitAgreementRequest,
  orderRequiredDetailRequest,
  cancelOrderFunnelRequest,
  getPDFRequest,
};
