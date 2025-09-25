import {call, put} from 'redux-saga/effects';
import {ASYNC_VAR} from '../Constants';

import {
  VehicleActions,
  UserActions,
  MuverActions,
  PipeLineActions,
} from '../Constants/ActionNames';

import Api from '../Services/Api';
import {
  catchError,
  getFromAsyncStorage,
  getImageNameFromUri,
} from '../Utilities';

const api = Api.create();

export function* getAllVendealersRequest(api, action) {
  try {
    const {payload, onSuccess} = action;
    const response = yield call(api.getAllVendealersRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(MuverActions.getAllVendealersSuccess(data?.result));
      onSuccess ? onSuccess(data?.result?.length, data?.result) : null;
    } else {
      yield put(MuverActions.getAllVendealersFailure());
    }
  } catch (err) {
    catchError();
    yield put(MuverActions.getAllVendealersFailure());
  }
}
function* getMuverReviewByMemberRequest(api, action) {
  try {
    const {payload, isPagination} = action;
    const response = yield call(api.getMuverReviewByMember, payload);

    const {data} = response;

    if (data?.isSuccess) {
      yield put(
        MuverActions.getMuverReviewByMemberSuccess(data?.result, isPagination)
      );
    } else {
      yield put(MuverActions.getMuverReviewByMemberFailure());
    }
  } catch (err) {
    catchError(err);
    yield put(MuverActions.getMuverReviewByMemberFailure());
  }
}

function* getReviewsGivenToMuverRequest(api, action) {
  try {
    const {payload, isPagination} = action;
    const response = yield call(api.getReviewGivenToMuver, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(
        MuverActions.getReviewsGivenToMuverSuccess(
          data?.result || [],
          isPagination
        )
      );
    } else {
      yield put(MuverActions.getReviewsGivenToMuverFailure());
    }
  } catch (err) {
    catchError(err);
    yield put(MuverActions.getReviewsGivenToMuverFailure());
  }
}

function* addReviewToMuverRequest(api, action) {
  try {
    const {payload} = action;
    // const { muverAppliedFilters } = action.payload
    if (payload.type === 'GetMuverReviewById') {
      const response = yield call(
        api.addReviewToMuverRequest,
        payload?.reviewData
      );
      const {data} = response;
      const data1 = response.data;

      if (data1?.isSuccess) {
        const response = yield call(
          api.getReviewOfMuverById,
          payload?.reviewData?.muverId
        );
        const {data} = response;
        const data2 = response.data;

        if (data2?.isSuccess) {
          const response = yield call(api.getuserDetail);
          const {data} = response;
          const data3 = response.data;
          if (data3?.isSuccess) {
            const response = yield call(
              api.getMarketPlaceMuvers,
              action?.payload?.muverAppliedFilters
            );

            const data4 = response.data;
            if (data4?.succeeded) {
              const {result} = data4;

              yield put(
                MuverActions.getReviewOfMuverByIdSuccess(data2?.result)
              );
              yield put(UserActions.setUser(data3?.result));

              yield put(UserActions.userdetailSuccess(data3?.result));

              yield put(
                VehicleActions.getMarketPlaceMuversSuccess(data4 || [])
              );
              yield put(MuverActions.addReviewToMuverSuccess(data1?.result));
            } else {
              yield put(VehicleActions.getMarketPlaceMuversFailure());
              yield put(UserActions.userdetailFailure());
              yield put(MuverActions.getReviewOfMuverByIdFailure());
              yield put(MuverActions.addReviewToMuverFailure());
            }
          } else {
            catchError('Error Occure in User Detail');
            yield put(UserActions.userdetailFailure());
            yield put(MuverActions.getReviewOfMuverByIdFailure());
            yield put(MuverActions.addReviewToMuverFailure());
          }
        } else {
          catchError('Error Occure Get Review Of Muver');
          yield put(MuverActions.getReviewOfMuverByIdFailure());
          yield put(MuverActions.addReviewToMuverFailure());
        }
      } else {
        catchError('Error Occure in Add Review');
        yield put(MuverActions.addReviewToMuverFailure());
      }
    } else {
      const response = yield call(
        api.addReviewToMuverRequest,
        payload?.reviewData
      );

      const {data} = response;
      const data1 = response.data;

      if (data1?.isSuccess) {
        const response = yield call(
          api.getReviewGivenToMuver,
          payload?.MuverReviewGivenByMember
        );
        const {data} = response;
        const data2 = response.data;

        if (data2?.isSuccess) {
          const response = yield call(api.getuserDetail);
          const {data} = response;
          const data3 = response.data;

          if (data3?.isSuccess) {
            const response = yield call(
              api.getMarketPlaceMuvers,
              action?.payload?.muverAppliedFilters
            );
            const data4 = response.data;
            if (data4?.succeeded) {
              const {result} = data4;

              yield put(
                MuverActions.getReviewsGivenToMuverSuccess(data2?.result)
              );
              yield put(UserActions.userdetailSuccess(data3?.result));
              yield put(UserActions.setUser(data3?.result));
              yield put(
                VehicleActions.getMarketPlaceMuversSuccess(data4 || [])
              );
              yield put(MuverActions.addReviewToMuverSuccess(data1?.result));
            } else {
              yield put(VehicleActions.getMarketPlaceMuversFailure());
            }
          } else {
            catchError('Error Occure in User Detail');
            yield put(UserActions.userdetailFailure());
          }
        } else {
          catchError('Error Occure Get Review Of Venddor');
          yield put(MuverActions.getReviewsGivenToMuverFailure());
        }
      } else {
        catchError('Error Occure in Add Review');
        yield put(MuverActions.addReviewToMuverFailure());
      }
    }
  } catch (err) {
    catchError();
    yield put(MuverActions.addReviewToMuverFailure());
  }
}

function* getReviewOfMuverByIdRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getReviewOfMuverById, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(MuverActions.getReviewOfMuverByIdSuccess(data?.result));
    } else {
      yield put(MuverActions.getReviewOfMuverByIdFailure());
    }
  } catch (err) {
    catchError();
    yield put(MuverActions.getReviewOfMuverByIdFailure());
  }
}

function* getOneReviewByMuverIdRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getOneReviewOfMuverById, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(MuverActions.getOneReviewByMuverIdSuccess(data?.result));
    } else {
      yield put(MuverActions.getOneReviewByMuverIdFailure());
    }
  } catch (err) {
    catchError();
    yield put(MuverActions.getOneReviewByMuverIdFailure());
  }
}
function* searchMuverRequest(api, action) {
  try {
    const {payload, isPagination} = action;
    const response = yield call(api.searchMuverRequest, payload);

    const {data} = response;
    if (data?.isSuccess) {
      const {result} = data;

      yield put(MuverActions.searchMuverSuccess(result || [], isPagination));
    } else {
      // handleInterNetError(response);
      yield put(MuverActions.searchMuverFailure());
    }
  } catch (err) {
    catchError(err);
    yield put(MuverActions.searchMuverFailure());
  }
}

function* upLoadPhotosRequest(api, action) {
  try {
    const {payload, userId} = action;

    const body = new FormData();
    let image = getImageNameFromUri(payload.image);
    let finalPayload;
    const newFile: any = {
      uri: payload.image,
      name: `${image.name}.${image.type}`,
      type: `image/${image.type}`,
    };
    body.append('files', newFile);
    finalPayload = {
      image: body,
      type: payload.type,
    };
    const response = yield call(api.upLoadPhotosRequest, finalPayload);
    const data1 = response.data;

    if (data1?.isSuccess) {
      yield put(MuverActions.upLoadPhotosSuccess(data1?.result));
    } else {
      yield put(MuverActions.upLoadPhotosFailure());
    }
  } catch (err) {
    catchError(err);
    yield put(MuverActions.upLoadPhotosFailure());
  }
}

const simpleImageUploadReview = async (payload) => {
  const token = (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;

  // const token = await (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;

  try {
    const response = await api.upLoadPhotosRequest(payload, token);

    return response.data;
  } catch (error) {
    catchError(error);
  }
};

function* IsUserDuplicateReviewsRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.IsUserDuplicateReviews, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(MuverActions.IsUserDuplicateReviewsSuccess(data?.result));
    } else {
      yield put(MuverActions.IsUserDuplicateReviewsFailure());
    }
  } catch (err) {
    catchError();
    yield put(MuverActions.IsUserDuplicateReviewsFailure());
  }
}

function* receivedReviewsRequest(api, action) {
  try {
    const {payload, isPagination} = action;
    const response = yield call(api.getUserReviewsRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(
        MuverActions.receivedReviewsSuccess(data?.result, isPagination)
      );
    } else {
      yield put(MuverActions.receivedReviewsFailure());
    }
  } catch (err) {
    catchError();
    yield put(MuverActions.receivedReviewsFailure());
  }
}

function* getUserReviewsRequest(api, action) {
  try {
    const {payload, isPagination} = action;
    const response = yield call(api.getUserReviewsRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(MuverActions.getUserReviewsSuccess(data?.result, isPagination));
    } else {
      yield put(MuverActions.getUserReviewsFailure());
    }
  } catch (err) {
    catchError();
    yield put(MuverActions.getUserReviewsFailure());
  }
}

function* addEditReviewsRequest(api, action) {
  try {
    const {data, muverAppliedFilters, MuverReviewGivenByMember} =
      action.payload;
    const response = yield call(api.addEditReviewsRequest, data);
    const data1 = response.data;
    if (data1?.isSuccess) {
      const response = yield call(
        api.getUserReviewsRequest,
        MuverReviewGivenByMember
      );
      const data2 = response.data;
      if (data2?.isSuccess) {
        const response = yield call(
          api.getMarketPlaceMuvers,
          muverAppliedFilters
        );
        const data3 = response.data;
        if (data3?.isSuccess || data3?.succeeded) {
          const response = yield call(api.getuserDetail);
          const data4 = response.data;
          if (data4?.isSuccess) {
            yield put(UserActions.userdetailSuccess(data4?.result));
            yield put(MuverActions.addEditReviewsSuccess(data1?.result));
            yield put(MuverActions.getUserReviewsSuccess(data2?.result));
            yield put(VehicleActions.getMarketPlaceMuversSuccess(data3 || []));
          } else {
            yield put(UserActions.userdetailFailure());
          }
        } else {
          yield put(VehicleActions.getMarketPlaceMuversFailure());
        }
      } else {
        catchError('Error in get user details ');
        yield put(MuverActions.getUserReviewsFailure());
        yield put(MuverActions.addEditReviewsFailure());
        yield put(MuverActions.addEditReviewsFailure());
      }
    } else {
      yield put(MuverActions.addEditReviewsFailure());
      yield put(MuverActions.addEditReviewsFailure());
    }
  } catch (err) {
    catchError();
    yield put(MuverActions.addEditReviewsFailure());
  }
}

function* recentReviewsRequest(api, action) {
  try {
    const {payload, isPagination} = action;
    const response = yield call(api.getUserReviewsRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(MuverActions.recentReviewsSuccess(data?.result, isPagination));
    } else {
      yield put(MuverActions.recentReviewsFailure());
    }
  } catch (err) {
    catchError();
    yield put(MuverActions.recentReviewsFailure());
  }
}

function* isEditReviewsRequest(api, action) {
  try {
    const {payload, from, Updateddata} = action;
    const response = yield call(api.addEditReviewsRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(MuverActions.isEditReviewsSuccess(data?.result));
      if (from) {
        yield put(
          PipeLineActions.pipeLineDetailsUpdateForReviews(Updateddata, from)
        );
      }
    } else {
      yield put(MuverActions.isEditReviewsFailure());
    }
  } catch (err) {
    catchError();
    yield put(MuverActions.isEditReviewsFailure());
  }
}

function* getBestMatchVenddorRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getBestMatchVenddorRequest, payload);

    const {data} = response;

    if (data?.isSuccess) {
      yield put(MuverActions.getBestMatchVenddorSuccess(data?.result));
    } else {
      yield put(MuverActions.getBestMatchVenddorFailure());
    }
  } catch (err) {
    catchError();
    yield put(MuverActions.getBestMatchVenddorFailure());
  }
}

function* getVenddorReviewRequest(api, action) {
  try {
    const {payload, isPagination} = action;
    const response = yield call(api.getVenddorReviewRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(
        MuverActions.getVenddorReviewSuccess(data?.result, isPagination)
      );
    } else {
      yield put(MuverActions.getVenddorReviewFailure());
    }
  } catch (err) {
    catchError();
    yield put(MuverActions.getVenddorReviewFailure());
  }
}

export {
  getVenddorReviewRequest,
  getBestMatchVenddorRequest,
  isEditReviewsRequest,
  recentReviewsRequest,
  addEditReviewsRequest,
  IsUserDuplicateReviewsRequest,
  upLoadPhotosRequest,
  getMuverReviewByMemberRequest,
  getReviewsGivenToMuverRequest,
  addReviewToMuverRequest,
  getReviewOfMuverByIdRequest,
  getOneReviewByMuverIdRequest,
  searchMuverRequest,
  simpleImageUploadReview,
  getUserReviewsRequest,
  receivedReviewsRequest,
};
