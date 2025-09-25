import {request} from 'react-native-permissions';
import {all, call, put} from 'redux-saga/effects';
import {ASYNC_VAR, currentDate, navigation, Toast_Types} from '../Constants';
import {
  CategoryActions,
  FunnelActions,
  PipeLineActions,
  UserActions,
  VehicleActions,
} from '../Constants/ActionNames';
import {ROUTE} from '../Navigation/RouteNames';
import API from '../Services/Api';
import {
  catchError,
  cloneDeep,
  getConsignEligiblePrice,
  getFromAsyncStorage,
  handleInterNetError,
  saveInAsyncStorage,
} from '../Utilities';
import {simpleGarageImageUpload} from './UserSaga';

const api = API.create();

function* getOrderFunnelDetailByIdRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getOrderFunnelDetailByIdRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(VehicleActions.getOrderFunnelDetailByIdSuccess(data?.result));
    } else {
      yield put(VehicleActions.getOrderFunnelDetailByIdFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.getOrderFunnelDetailByIdFailure());
  }
}

function* damageDeclarationToBeFixedRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.damageDeclarationToBeFixedRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(
        VehicleActions.damageDeclarationToBeFixedSuccess(data?.result || null)
      );
    } else {
      yield put(VehicleActions.damageDeclarationToBeFixedFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.damageDeclarationToBeFixedFailure());
  }
}

function* addVehicleRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.addVehicleRequest, payload);

    const {data} = response;

    if (data?.isSuccess) {
      yield put(VehicleActions.addVehicleSuccess(response.data));
    } else {
      handleInterNetError(response);
      yield put(VehicleActions.addVehicleFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.addVehicleFailure());
  }
}

const uploadImage = async (
  localImage,
  vehicle_Data,
  uploadingProgress,
  totalImages
) =>
  new Promise(async (resolve, reject) => {
    // let image = getImageNameFromUri(localImage);
    const body = new FormData();
    const newFile = {
      uri: localImage?.image?.uri,
      name: `${localImage?.image.name}_${vehicle_Data?.garageId}_${localImage?.angle}`,
      type: `image/${localImage?.image?.type}`,
      angle: localImage?.angle,
      garageId: vehicle_Data?.garageId,
    };
    body.append('files', newFile);

    let response = await simpleGarageImageUpload(body);

    if (response?.isSuccess) {
      uploadingProgress && uploadingProgress(localImage?.angle, totalImages);
      let image = response?.result;

      if (Array.isArray(image)) {
        image = image[0];
      }

      resolve(image);
    } else {
      reject(response);
    }
  });
const uploadMultipleImages = async ({
  garageImages = [],
  vehicle_Data = {},
  uploadingProgress,
  totalImages,
}) => {
  const images = await Promise.all(
    garageImages.map(async (element) => {
      if (element?.image) {
        if (element?.image?.type) {
          const res = await uploadImage(
            element,
            vehicle_Data,
            uploadingProgress,
            totalImages
          );
          return res;
        } else {
          return element;
        }
      }
    })
  );
  let responses = {};

  if (images?.isSuccess === false) {
    responses = {
      data: {
        isSuccess: false,
        result: [],
      },
    };
  } else {
    responses = {
      data: {
        isSuccess: true,
        result: images,
      },
    };
  }

  return responses;
};

function* uploadGarageImagesRequest(api, action) {
  try {
    const {
      garageImages,
      vehicleData,
      screen,
      onSuccess,
      flowType,
      uploadingProgress,
    } = action.payload;

    let vehicle_Data = cloneDeep(vehicleData);

    let edited = false;

    // `${element.image.name}.${element.image.type}` +
    // `_${vehicleData.garageId}`,
    let allImages = [];
    let uploadTheseImage = [];
    garageImages.forEach((element, i) => {
      if (element.image) {
        if (element?.image?.type) {
          uploadTheseImage.push(element);
          edited = true;
        } else {
          allImages.push(element);
        }
      }
    });

    if (edited) {
      let payload = {
        garageImages: uploadTheseImage,
        vehicle_Data,
        uploadingProgress: uploadingProgress,
        totalImages: uploadTheseImage?.length,
      };

      const response = yield call(uploadMultipleImages, payload);
      // const response =  yield call(api.uploadGarageImages, body);

      const {data} = response;

      if (data?.isSuccess) {
        let onlyNewImages = [...data?.result];
        allImages = [...allImages, ...onlyNewImages];

        allImages?.map((item, index) => {
          if (item?.image) {
            item.path = item?.image?.uri;
          }
          return item;
        });

        // data?.result

        vehicle_Data.garageImages = onlyNewImages;

        const res = yield call(api.addVehicleStep, vehicle_Data);

        const data2 = res.data;

        if (data2?.isSuccess) {
          yield put(VehicleActions.uploadGarageImagesSuccess(data2));
          yield put(
            VehicleActions.addVehicleField({
              singleImagePath: onlyNewImages[0].path,
            })
          );
          // yield put(CategoryActions.fetchCategoryListRequest());
          let getGaragePayload = {
            pageSize: 10,
            pageNumber: 1,
            vehicleCategory: 1,
          };

          yield put(
            CategoryActions.garageVehiclesListRequest(getGaragePayload)
          );

          yield put(VehicleActions.addAngleImages(allImages));
          navigation.navigate(ROUTE.VehicleModal, {
            screen: screen ? screen : ROUTE.AddVehicleStep5DamageDeclaration,

            ...(flowType ? {params: {flowType: flowType}} : null),
          });
          onSuccess?.();
        } else {
          yield put(VehicleActions.uploadGarageImagesFailure());
        }
      } else {
        handleInterNetError(response);
        yield put(VehicleActions.uploadGarageImagesFailure());
      }
    } else {
      vehicle_Data.garageImages = garageImages;

      const res = yield call(api.addVehicleStep, vehicle_Data);

      const data2 = res.data;

      if (data2?.isSuccess) {
        yield put(VehicleActions.uploadGarageImagesSuccess(data2));
        yield put(VehicleActions.addAngleImages(garageImages));
        // yield put(CategoryActions.fetchCategoryListRequest());
        let getGaragePayload = {
          pageSize: 10,
          pageNumber: 1,
          vehicleCategory: 1,
        };

        yield put(CategoryActions.garageVehiclesListRequest(getGaragePayload));
        navigation.navigate(ROUTE.VehicleModal, {
          screen: ROUTE.STEP5DOCUMENTS,
        });
      } else {
        yield put(VehicleActions.uploadGarageImagesFailure());
      }
    }
  } catch (err) {
    catchError();

    yield put(VehicleActions.uploadGarageImagesFailure());
  }
}

function* getAllPhotosRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getAllPhotos, payload);

    const {data} = response;
    if (data?.isSuccess) {
      yield put(VehicleActions.getAllPhotosSuccess(data?.result));
    } else {
      handleInterNetError(response);
      yield put(VehicleActions.getAllPhotosFailure());
    }
  } catch (err) {
    catchError();

    yield put(VehicleActions.getAllPhotosFailure());
  }
}

function* getMarketPlaceListing(api, action) {
  try {
    const {payload, isPagination} = action;
    const response = yield call(api.getMarketPlaceListing, payload);
    const {data} = response;
    if (data?.succeeded) {
      yield put(
        VehicleActions.getMarketPlaceListingSuccess(data, isPagination)
      );
    } else {
      handleInterNetError(response);
      //catchError();

      delete response.originalError.stack;
      saveInAsyncStorage(ASYNC_VAR.ERROR, response);

      yield put(VehicleActions.getMarketPlaceListingFailure());
    }
  } catch (err) {
    saveInAsyncStorage(ASYNC_VAR.ERROR, err);
    catchError();

    yield put(VehicleActions.getMarketPlaceListingFailure());
  }
}

function* getMarketPlaceMuvers(api, action) {
  try {
    const {payload, isPagination} = action;

    const response = yield call(api.getMarketPlaceMuvers, payload);
    const {data} = response;

    if (data?.succeeded) {
      yield put(VehicleActions.getMarketPlaceMuversSuccess(data, isPagination));
    } else {
      handleInterNetError(response);
      //catchError();
      delete response.originalError.stack;
      saveInAsyncStorage(ASYNC_VAR.ERROR, response);

      yield put(VehicleActions.getMarketPlaceMuversFailure());
    }
  } catch (err) {
    catchError();
    saveInAsyncStorage(ASYNC_VAR.ERROR, err);

    yield put(VehicleActions.getMarketPlaceMuversFailure());
  }
}

function* getMuversDetailsById(api, action) {
  try {
    const {payload} = action;

    const response = yield call(api.getMuverDetailsById, payload);

    const {data} = response;

    if (data?.isSuccess) {
      const {result} = data;

      yield put(VehicleActions.getMuversDetailsByIdSuccess(result));
    } else {
      handleInterNetError(response);
      yield put(VehicleActions.getMuversDetailsByIdFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.getMuversDetailsByIdFailure());
  }
}

function* getMarketPlaceListingSearch(api, action) {
  try {
    const {payload} = action;

    const response = yield call(api.getMarketPlaceListing, payload);
    const {data} = response;
    if (data?.succeeded) {
      const {result} = data;

      yield put(VehicleActions.getMarketPlaceListingSearchSuccess(result));
    } else {
      handleInterNetError(response);
      yield put(VehicleActions.getMarketPlaceListingSearchFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.getMarketPlaceListingSearchFailure());
  }
}

function* getGarageItemByVin(api, action) {
  try {
    const {payload, navigation} = action;
    const response = yield call(api.getGarageItemByVin, payload);

    const {data} = response;

    if (data?.isSuccess) {
      //

      if (data?.result?.addedById) {
        catchError('This serial number already exists');

        yield put(VehicleActions.getGarageItemByVinSuccess({}));
      } else {
        if (data?.result?.isMetaDataUpdated) {
          const responseMetaData = yield call(api.getVehicleMetaData, null);
          //

          const {data: metaData} = responseMetaData;

          if (metaData?.isSuccess) {
            const {result} = metaData;

            yield put(VehicleActions.getVehicleMetaDataSuccess(result));
          }
        }

        yield put(VehicleActions.getGarageItemByVinSuccess(data?.result));
        navigation.replace(ROUTE?.VehicleModal, {
          screen: ROUTE.AddVehicleStep1Specs,
          params: {props: payload.props},
        });
        return;
      }
    } else {
      handleInterNetError(response, 'Unable to decode VIN');

      yield put(VehicleActions.getGarageItemByVinFailure());
    }
  } catch (err) {
    console.log(err);

    catchError();
    yield put(VehicleActions.getGarageItemByVinFailure());
  }
}

function* getConfigurableValues(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getConfigurableValues, payload);

    const {data} = response;
    if (data?.isSuccess) {
      yield put(VehicleActions.getConfigurableValuesSuccess(data?.result));
    } else {
      handleInterNetError(response);
      yield put(VehicleActions.getConfigurableValuesFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.getConfigurableValuesFailure());
  }
}

function* addVehicleStep(api, action) {
  try {
    const {payload, screen, flowType, onSuccess} = action;
    const response = yield call(api.addVehicleStep, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(VehicleActions.addVehicleStepSuccess(data?.result));

      let getGaragePayload = {
        pageSize: 10,
        pageNumber: 1,
        vehicleCategory: 1,
      };
      yield put(CategoryActions.garageVehiclesListRequest(getGaragePayload));

      screen && navigation.navigate(screen, {flowType});
      onSuccess?.(data?.result);
    } else {
      handleInterNetError(response, data?.message);

      yield put(VehicleActions.addVehicleStepFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.addVehicleStepFailure());
  }
}

function* uploadDocuments(api, action) {
  try {
    const {payload, screen, onSuccess} = action;
    let body;
    let response = yield all(
      payload.map((item, index) => {
        if (item?.image?.type) {
          let image = {
            name: item?.image?.name,
            type: item?.image?.type,
          };
          body = new FormData();
          const newFile = {
            uri: item?.image?.uri,
            name: `${image?.name}.${image?.type}`,
            type: `image/${image?.type}`,
            // garageId: item?.garageId,
          };
          body.append('files', newFile);

          let data = {
            garageId: item?.garageId,
            image: body,
            type: item?.imageType,
          };

          let response = call(api.uploadImage, data);
          return response;
        }
      })
    );
    onSuccess?.();
    yield put(VehicleActions.uploadDocumentsSuccess(response.data));
    if (screen) {
      navigation.navigate(screen);
    }
  } catch (err) {
    catchError();
    console.log(err);
    yield put(VehicleActions.uploadDocumentsFailure());
  }
}

function* getVehicleMetaData(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getVehicleMetaData, payload);
    //

    const {data} = response;

    if (data?.isSuccess) {
      const {result} = data;

      yield put(VehicleActions.getVehicleMetaDataSuccess(result));
    } else {
      handleInterNetError(response);
      yield put(VehicleActions.getVehicleMetaDataFailure());
    }
  } catch (err) {
    yield put(VehicleActions.getVehicleMetaDataFailure());
  }
}
function* addGarageItemRequest(api, action) {
  try {
    const {payload, screen, fromValuation} = action;
    const response = yield call(api.addGarageItemRequest, payload);

    const {data} = response;
    if (data?.isSuccess) {
      yield put(VehicleActions.addGarageItemSuccess(response.data));

      let getGaragePayload = {
        pageSize: 10,
        pageNumber: 1,
        vehicleCategory: 1,
      };

      yield put(CategoryActions.garageVehiclesListRequest(getGaragePayload));
      // yield put(CategoryActions.fetchCategoryListRequest());
      //yield put(VehicleActions.fetchCategoryListRequest());
      screen && navigation.navigate(screen, {fromValuation});
    } else {
      handleInterNetError(response);
      yield put(VehicleActions.addGarageItemFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.addGarageItemFailure());
  }
}
function* getValuationRequest(api, action) {
  try {
    const {payload, FunnelMuverId, onSuccess, vehicle_Data} = action;

    // let newPaylod = {
    //   vin: payload?.vin,
    // };

    const response = yield call(api.getValuationRequest, payload);

    const {data} = response;
    if (data?.isSuccess) {
      let response1;

      if (payload?.isMember) {
        let newPayloadd = {
          estimationCalculatedDate: currentDate(),
          garageAssociatedUserId: FunnelMuverId,
          consignEligiblePrice: getConsignEligiblePrice(
            vehicle_Data,
            data?.result?.consignEstimatedPrice
          ),
          consignListingPrice: data?.result?.calculatedEstimatedPrice,
          garageId: payload?.garageId,
          id: payload?.id,

          tradeInEstimatedPrice: data?.result?.tradeEstimatedPrice,
          sellEstimatedPrice: data?.result?.sellEstimatedPrice,
          consignEstimatedPrice: data?.result?.consignEstimatedPrice,
        };
        response1 = yield call(api.addGarageValuationRequest, newPayloadd);
        const data1 = response1.data;
        if (data1?.isSuccess) {
          yield put(VehicleActions.addGarageValuationSuccess(data1?.result));
          yield put(VehicleActions.reloadGarage());
          if (payload.type !== 'pipeline') {
            if (payload.type !== 'valuationIGotThis') {
              navigation.navigate(ROUTE.VehicleModal, {
                screen: ROUTE.GetValuationsValue,
              });
            }
          }
        } else {
          yield put(VehicleActions.addGarageValuationFailure());
        }
      }

      yield put(VehicleActions.getValuationSuccess(data));
      onSuccess?.();
    } else {
      handleInterNetError(response);
      yield put(VehicleActions.getValuationFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.getValuationFailure());
  }
}
// export function* saveorderFunnelRequest(api, action) {
//   try {
//     const {payload} = action;
//     const response = yield call(api.saveOrderFunnel, payload);
//
//     const {data} = response;
//     if (data?.isSuccess) {
//       // yield put(VehicleActions.getValuationSuccess(response.data));
//       // navigation.navigate(ROUTE.GetValuationsValue);
//     } else {
//       // yield put(VehicleActions.getValuationFailure());
//     }
//   } catch (err) {
//     catchError();
//     // yield put(VehicleActions.getValuationFailure());
//   }
// }
const onFavoriteVehicle = async (payload) => {
  const token = (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;
  try {
    const response = await api.onFavoriteVehicle(payload, token);
    return response.data;
  } catch (error) {
    catchError(error);
  }
};
function* addGaragePaymentRequest(api, action) {
  try {
    const {payload, type} = action;
    const response = yield call(api.addGarageDisclousureRequest, payload);
    const data1 = response.data;

    if (data1?.isSuccess) {
      yield put(VehicleActions.getGarageDisclousureRequest(payload.garageId));
      const data2 = response.data;
      if (data2?.isSuccess) {
        yield put(VehicleActions.getGarageDisclousureSuccess(data2));
        yield put(VehicleActions.addGaragePaymentSuccess(data1));
      } else {
        yield put(VehicleActions.getGarageDisclousureFailure());
      }

      // yield put(CategoryActions.fetchCategoryListRequest());

      let getGaragePayload = {
        pageSize: 10,
        pageNumber: 1,
        vehicleCategory: 1,
      };

      yield put(CategoryActions.garageVehiclesListRequest(getGaragePayload));
      type === ROUTE?.AddVehicleStep7Documents &&
        navigation.navigate(ROUTE.VehicleModal, {
          screen: ROUTE.GetValuationScreen,
        });
    } else {
      handleInterNetError(response);
      yield put(VehicleActions.addGaragePaymentFailure());
    }
  } catch (err) {
    yield put(VehicleActions.addGaragePaymentFailure());
  }
}

function* addGarageDisclousureRequest(api, action) {
  try {
    const {payload, screen} = action;
    let body;
    let response = yield all(
      payload?.documents?.map((item, index) => {
        if (item.image.type) {
          let image = {
            name: item.image.name,
            type: item.image.type,
          };
          body = new FormData();
          const newFile = {
            uri: item.image.uri,
            name: `${image.name}.${image.type}`,
            type: `image/${image.type}`,
            // garageId: item.garageId,
          };
          body.append('files', newFile);

          let data = {
            garageId: item.garageId,
            image: body,
            type: item.imageType,
          };

          let response = call(api.uploadImage, data);
          return response;
        } else {
          return;
        }
      })
    );

    const responseDisclosure = yield call(
      api.addGarageDisclousureRequest,
      payload?.disclosureData
    );

    const {data} = responseDisclosure;

    if (data?.isSuccess) {
      let getGaragePayload = {
        pageSize: 10,
        pageNumber: 1,
        vehicleCategory: 1,
      };

      // yield put(VehicleActions.uploadDocumentsSuccess(response));
      yield put(CategoryActions.garageVehiclesListRequest(getGaragePayload));

      yield put(
        VehicleActions.addGarageDisclousureSuccess(responseDisclosure.data)
      );
      navigation.navigate(ROUTE.VehicleModal, {
        screen: screen ? screen : ROUTE.GetValuationScreen,
      });
    } else {
      yield put(VehicleActions.addGarageDisclousureFailure());
    }
  } catch (err) {
    catchError();
    console.log(err);
    yield put(VehicleActions.addGarageDisclousureFailure());
  }
}
function* getGarageDisclousureRequest(api, action) {
  try {
    const {payload, fromVehicleModal} = action;
    const response = yield call(api.getGarageDisclousureRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(
        VehicleActions.getGarageDisclousureSuccess(
          response.data,
          fromVehicleModal
        )
      );
    } else {
      handleInterNetError(response);
      yield put(VehicleActions.getGarageDisclousureFailure());
    }
  } catch (err) {
    yield put(VehicleActions.getGarageDisclousureFailure());
  }
}

function* addGarageValuationRequest(api, action) {
  try {
    const {payload, screen, from, garageData} = action;
    yield put(CategoryActions.getItemByGarageIdRequest(payload?.garageId));

    let getGaragePayload = {
      pageSize: 10,
      pageNumber: 1,
      vehicleCategory: 1,
    };
    if (screen === ROUTE.MYCARS) {
      yield put(CategoryActions.garageVehiclesListRequest(getGaragePayload));
    } else if (screen === ROUTE.TRADEPURCHASE) {
      yield put(FunnelActions.getGarageItemByIdRequest(garageData));
      if (from === ROUTE.TRADEPURCHASE) {
        yield put(CategoryActions.garageVehiclesListRequest(getGaragePayload));
        yield put(FunnelActions.setTradeStep('trade-In'));
      } else {
        yield put(FunnelActions.setVehicleForTrade(null));

        yield put(FunnelActions.setTradeStep('shop'));
      } //trade-In
    }
    if (screen === ROUTE.MYCARS) {
      navigation.navigate(ROUTE.MYCARS);
    } else {
      navigation.navigate(ROUTE.MYCARS);
      navigation.navigate(ROUTE.FunnelsStack, {
        screen: screen,
        params: {...(from ? {from: from} : null)},
      });
    }
    yield put(VehicleActions.addGarageValuationSuccess());
  } catch (err) {
    catchError();
    yield put(VehicleActions.addGarageValuationFailure());
  }
}

function* letsRollMuverRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getLetsRollMuver, payload);
    const {data} = response;
    let nameOfLetsRollMuver;
    if (data?.isSuccess) {
      if (data?.result?.filteredUsersList || data?.result?.allMuversList) {
        if (
          data?.result?.filteredUsersList?.length > 0 ||
          data?.result?.allMuversList?.length > 0
        ) {
          nameOfLetsRollMuver =
            data?.result?.filteredUsersList?.length > 0
              ? data?.result?.filteredUsersList[0]
              : data?.result?.allMuversList[0];
          nameOfLetsRollMuver.name =
            data?.result?.filteredUsersList?.length > 0
              ? data?.result?.filteredUsersList[0].firstName +
                ' ' +
                data?.result?.filteredUsersList[0].lastName
              : data?.result?.allMuversList[0].firstName +
                ' ' +
                data?.result?.allMuversList[0].lastName;
          yield put(FunnelActions.setFunnelMuver(nameOfLetsRollMuver));
          yield put(UserActions.connectMuverRequest(nameOfLetsRollMuver));
        } else {
          catchError('Venddor doesnot exist at the moment', Toast_Types?.info);
        }
        yield put(VehicleActions.LetsRollMuverSuccess(data?.result));
        navigation.navigate(ROUTE.VehicleModal, {
          screen: ROUTE.VALUESTEP1SCREEN,
        });
      }
    } else {
      handleInterNetError(response);
      yield put(VehicleActions.LetsRollMuverFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.LetsRollMuverFailure());
  }
}

function* vehicleHistoryRequest(api, action) {
  try {
    const {payload} = action;

    const response = yield call(api.vehicleHistoryRequest, payload);

    const {data} = response;

    if (data?.isSuccess) {
      yield put(VehicleActions.vehicleHistorySuccess(data?.result));
    } else {
      handleInterNetError(response);
      yield put(VehicleActions.vehicleHistoryFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.vehicleHistoryFailure());
  }
}

function* getDamageListRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getDamageListRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(VehicleActions.getDamageListSuccess(data?.result));
    } else {
      yield put(VehicleActions.getDamageListFailure());
    }
  } catch (err) {
    yield put(VehicleActions.getDamageListFailure());
  }
}

function* saveDamageDeclarationRequest(api, action) {
  try {
    const {payload, onSuccess} = action;
    const response = yield call(api.saveDamageDeclarationRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(VehicleActions.saveDamageDeclarationSuccess(data?.result));
      onSuccess();
    } else {
      yield put(VehicleActions.saveDamageDeclarationFailure());
    }
  } catch (err) {
    yield put(VehicleActions.saveDamageDeclarationFailure());
  }
}

function* getDamageDeclarationByGarageIdRequest(api, action) {
  try {
    const {payload, removePointsOnRequest} = action;
    const response = yield call(
      api.getDamageDeclarationByGarageIdRequest,
      action
    );
    const {data} = response;

    if (data?.isSuccess) {
      yield put(
        VehicleActions.getDamageDeclarationByGarageIdSuccess(data?.result)
      );
    } else {
      handleInterNetError(response);
      yield put(VehicleActions.getDamageDeclarationByGarageIdFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.getDamageDeclarationByGarageIdFailure());
  }
}

function* removeDamagePointRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.removeDamagePointRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(VehicleActions.removeDamagePointSuccess(data?.result));
      yield put(
        VehicleActions.getDamageDeclarationByGarageIdSuccess(data?.result)
      );
    } else {
      yield put(VehicleActions.removeDamagePointFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.removeDamagePointFailure());
  }
}

function* saveCheckListRequest(api, action) {
  try {
    const {payload, onSuccess} = action;
    const response = yield call(api.saveCheckListRequest, payload);

    const {data} = response;
    if (data?.isSuccess) {
      yield put(VehicleActions.saveCheckListSuccess(data?.result));
      onSuccess?.();
    } else {
      yield put(VehicleActions.saveCheckListFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.saveCheckListFailure());
  }
}

function* getCheckListDataRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getCheckListDataRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(VehicleActions.getCheckListDataSuccess(data?.result));
    } else {
      yield put(VehicleActions.getCheckListDataFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.getCheckListDataFailure());
  }
}

function* changeCheckListStatusRequest(api, action) {
  try {
    const {payload, pipeLineDealStatusId, onSuccess, notification} = action;

    const response = yield call(api.changeCheckListStatusRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      sendNotification(notification.notification1);
      notification.forBoth && sendNotification(notification.notification2);

      yield put(VehicleActions.changeCheckListStatusSuccess(data?.result));
      yield put(PipeLineActions.getDeliveryStatusRequest(pipeLineDealStatusId));
      onSuccess?.();
    } else {
      yield put(VehicleActions.changeCheckListStatusFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.changeCheckListStatusFailure());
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
function* GetOrderFunnelByGarageAndFunnelTypeRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(
      api.GetOrderFunnelByGarageAndFunnelTypeRequest,
      payload
    );

    const {data} = response;

    if (data?.isSuccess) {
      yield put(
        VehicleActions.GetOrderFunnelByGarageAndFunnelTypeSuccess(data?.result)
      );
    } else {
      yield put(VehicleActions.GetOrderFunnelByGarageAndFunnelTypeFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.GetOrderFunnelByGarageAndFunnelTypeFailure());
  }
}

const getDriverLicense = async (payload) => {
  const token = (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;

  try {
    const response = await api.getDriverLicense(payload, token);

    return response.data;
  } catch (error) {
    catchError(error);
  }
};

function* getMarketPlaceDetailByGarageIdRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(
      api.getMarketPlaceDetailByGarageIdRequest,
      payload
    );
    const {data} = response;
    if (data?.succeeded) {
      yield put(
        VehicleActions.getMarketPlaceDetailByGarageIdSuccess(data?.result)
      );
    } else {
      yield put(VehicleActions.getMarketPlaceDetailByGarageIdFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.getMarketPlaceDetailByGarageIdFailure());
  }
}

function* getMuversDetailByIdRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getMuversDetailByIdRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(VehicleActions.getMuversDetailByIdSuccess(data?.result));
    } else {
      yield put(VehicleActions.getMuversDetailByIdFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.getMuversDetailByIdFailure());
  }
}

function* saveFixedDamageRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.saveFixedDamageRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(VehicleActions.saveFixedDamageSuccess(data?.result));
    } else {
      yield put(VehicleActions.saveFixedDamageFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.saveFixedDamageFailure());
  }
}

function* getCarFaxRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getCarFaxRequest, payload);
    const {data} = response;
    let carFax = data?.result?.ResponseData?.Badges[0]?.BadgeList;

    yield put(VehicleActions.getCarFaxSuccess(carFax));

    if (data?.isSuccess) {
      yield put(VehicleActions.getCarFaxSuccess(carFax));
    } else {
      yield put(VehicleActions.getCarFaxFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.getCarFaxFailure());
  }
}

function* getCarFaxReportRequest(api, action) {
  try {
    const {payload, onSuccess} = action;
    const response = yield call(api.getCarFaxReportRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(VehicleActions.getCarFaxReportSuccess(data?.result));
      onSuccess(true);
    } else {
      yield put(VehicleActions.getCarFaxReportFailure());
      onSuccess(false);
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.getCarFaxReportFailure());
  }
}

function* marketCheckValueRangeRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.marketCheckValueRange, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(VehicleActions.marketCheckValueRangeSuccess(data?.result));
    } else {
      yield put(VehicleActions.marketCheckValueRangeFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.marketCheckValueRangeFailure());
  }
}

function* getGarageItemRequest(api, action) {
  try {
    const {payload, onSuccessGarage} = action;
    const response = yield call(api.getGarageItemRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      onSuccessGarage && onSuccessGarage(data?.result);
      yield put(VehicleActions.getGarageItemSuccess(data?.result));
    } else {
      yield put(VehicleActions.getGarageItemFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.getGarageItemFailure());
  }
}

function* getMarketPlaceStatisticRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getMarketPlaceStatisticRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(
        VehicleActions.getMarketPlaceStatisticSuccess(data?.result || null)
      );
    } else {
      yield put(VehicleActions.getMarketPlaceStatisticFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.getMarketPlaceStatisticFailure());
  }
}

function* BookTestDriveRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.BookTestDriveRequest, payload);
    const {data} = response;
    __DEV__ &&
      console.log('Response------' + JSON.stringify(response, null, 8));
    if (data?.isSuccess) {
      yield put(VehicleActions.BookTestDriveSuccess(data?.result));
    } else {
      yield put(VehicleActions.BookTestDriveFailure());
    }
  } catch (err) {
    catchError();
    yield put(VehicleActions.BookTestDriveFailure());
  }
}

export {
  BookTestDriveRequest,
  getMarketPlaceStatisticRequest,
  marketCheckValueRangeRequest,
  getCarFaxRequest,
  getCarFaxReportRequest,
  damageDeclarationToBeFixedRequest,
  getMuversDetailByIdRequest,
  addVehicleRequest,
  getDriverLicense,
  changeCheckListStatusRequest,
  saveDamageDeclarationRequest,
  saveFixedDamageRequest,
  uploadGarageImagesRequest,
  getAllPhotosRequest,
  getMarketPlaceListing,
  getMarketPlaceMuvers,
  getMuversDetailsById,
  getMarketPlaceListingSearch,
  getGarageItemByVin,
  getConfigurableValues,
  addVehicleStep,
  uploadDocuments,
  getVehicleMetaData,
  addGarageItemRequest,
  getValuationRequest,
  addGarageDisclousureRequest,
  sendNotification,
  getGarageDisclousureRequest,
  onFavoriteVehicle,
  addGarageValuationRequest,
  letsRollMuverRequest,
  vehicleHistoryRequest,
  addGaragePaymentRequest,
  getDamageListRequest,
  getDamageDeclarationByGarageIdRequest,
  removeDamagePointRequest,
  getCheckListDataRequest,
  saveCheckListRequest,
  GetOrderFunnelByGarageAndFunnelTypeRequest,
  getMarketPlaceDetailByGarageIdRequest,
  getGarageItemRequest,
  getOrderFunnelDetailByIdRequest,
};
