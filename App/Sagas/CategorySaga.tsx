import {call, put} from 'redux-saga/effects';
import {VehicleActions, CategoryActions} from '../Constants/ActionNames';
import {catchError} from '../Utilities';

export function* returnTransactionRequest(api, action) {
  try {
    const {payload, onSuccess} = action;

    const response = yield call(api.returnTransactionRequest, payload);

    const {data} = response;
    if (data?.isSuccess) {
      yield put(VehicleActions.reloadGarage());
      yield put(VehicleActions.onToggleFavorite());
      yield put(CategoryActions.returnTransactionSuccess(data?.result));
      onSuccess && onSuccess(false);
    } else {
      yield put(CategoryActions.returnTransactionFailure());
    }
  } catch (err) {
    catchError();
    yield put(CategoryActions.returnTransactionFailure());
  }
}

export function* approveTransactionRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.approveTransactionRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(VehicleActions.reloadGarage());
      yield put(VehicleActions.onToggleFavorite());
      yield put(CategoryActions.approveTransactionSuccess(data?.result));
    } else {
      yield put(CategoryActions.approveTransactionFailure());
    }
  } catch (err) {
    catchError();
    yield put(CategoryActions.approveTransactionFailure());
  }
}

export function* soldPurchaseListRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.soldPurchaseListRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(CategoryActions.soldPurchaseListSuccess(data?.result));
    } else {
      yield put(CategoryActions.soldPurchaseListFailure());
    }
  } catch (err) {
    catchError();
    yield put(CategoryActions.soldPurchaseListFailure());
  }
}

export function* fetchListRequest(api, action) {
  try {
    const {payload} = action;

    const response = yield call(api.fetchListRequest, payload);

    const {data} = response;

    if (data?.isSuccess) {
      yield put(
        CategoryActions.fetchCategoryListSuccess(response?.data?.result)
      );
    } else {
      yield put(CategoryActions.fetchCategoryListFailure());
    }
  } catch (err) {
    yield put(CategoryActions.fetchCategoryListFailure());
  }
}

export function* garageVehicleListForFunnelRequest(api, action) {
  try {
    const {payload, isPagination} = action;

    const response = yield call(api.garageVehicleListForFunnelRequest, payload);

    const {data} = response;

    if (response?.data?.isSuccess) {
      yield put(
        CategoryActions.garageVehicleListForFunnelSuccess(
          data?.result?.items,
          isPagination,
          data?.result?.totalItems
        )
      );
    } else {
      yield put(CategoryActions.garageVehicleListForFunnelFailure());
    }
  } catch (err) {
    yield put(CategoryActions.garageVehicleListForFunnelFailure());
  }
}
export function* garageVehiclesListRequest(api, action) {
  try {
    const {payload, isPagination} = action;

    const response = yield call(api.fetchListRequest, payload);
    const {data} = response;

    if (response?.data?.isSuccess) {
      yield put(
        CategoryActions.garageVehiclesListSuccess(
          data?.result?.items,
          isPagination,
          data?.result?.totalItems
        )
      );
    } else {
      yield put(CategoryActions.garageVehiclesListFailure());
    }
  } catch (err) {
    yield put(CategoryActions.garageVehiclesListFailure());
  }
}
export function* favouriteVehiclesListRequest(api, action) {
  try {
    const {payload, isPagination} = action;

    const response = yield call(api.fetchListRequest, payload);

    const {data} = response;

    if (response?.data?.isSuccess) {
      yield put(
        CategoryActions.favouriteVehiclesListSuccess(
          data?.result?.items,
          isPagination,
          data?.result?.totalItems
        )
      );
    } else {
      yield put(CategoryActions.favouriteVehiclesListFailure());
    }
  } catch (err) {
    yield put(CategoryActions.favouriteVehiclesListFailure());
  }
}

export function* listedVehiclesListRequest(api, action) {
  try {
    const {payload, isPagination} = action;

    const response = yield call(api.fetchListRequest, payload);

    const {data} = response;
    if (response?.data?.isSuccess) {
      __DEV__ && console.log(JSON.stringify(response?.data, null, 8));
      yield put(
        CategoryActions.listedVehiclesListSuccess(
          data?.result?.items,
          isPagination,
          data?.result?.totalItems
        )
      );
    } else {
      yield put(CategoryActions.listedVehiclesListFailure());
    }
  } catch (err) {
    yield put(CategoryActions.listedVehiclesListFailure());
  }
}
export function* fetchCarDetailRequest(api, action) {
  try {
    const {garage_id} = action;
    const response = yield call(api.fetchCarDetailRequest, garage_id);

    const {data} = response;
    if (data?.isSuccess) {
      yield put(CategoryActions.fetchCarDetailSuccess(response.data.result));
    } else {
      yield put(CategoryActions.fetchCarDetailFailure());
    }
  } catch (err) {
    yield put(CategoryActions.fetchCarDetailFailure());
  }
}
export function* fetchGarageCarDetailRequest(api, action) {
  try {
    const {garage_id} = action;
    const response = yield call(api.fetchCarDetailRequest, garage_id);

    const {data} = response;
    if (data?.isSuccess) {
      yield put(
        CategoryActions.fetchGarageCarDetailSuccess(data?.result || [])
      );

      yield put(VehicleActions.addAngleImages(data?.result || []));
    } else {
      yield put(CategoryActions.fetchGarageCarDetailFailure());
    }
  } catch (err) {
    yield put(CategoryActions.fetchGarageCarDetailFailure());
  }
}
export function* fetchFavouriteCarDetailRequest(api, action) {
  try {
    const {garage_id} = action;
    const response = yield call(api.fetchCarDetailRequest, garage_id);

    const {data} = response;
    if (data?.isSuccess) {
      yield put(
        CategoryActions.fetchFavouriteCarDetailSuccess(response.data.result)
      );
    } else {
      yield put(CategoryActions.fetchFavouriteCarDetailFailure());
    }
  } catch (err) {
    yield put(CategoryActions.fetchFavouriteCarDetailFailure());
  }
}
export function* fetchListingCarDetailRequest(api, action) {
  try {
    const {garage_id} = action;
    const response = yield call(api.fetchCarDetailRequest, garage_id);

    const {data} = response;
    if (data?.isSuccess) {
      yield put(
        CategoryActions.fetchListingCarDetailSuccess(response.data.result)
      );
    } else {
      yield put(CategoryActions.fetchListingCarDetailFailure());
    }
  } catch (err) {
    yield put(CategoryActions.fetchListingCarDetailFailure());
  }
}

export function* getItemByGarageIdRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getGarageItemById, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(CategoryActions.getItemByGarageIdSuccess(data?.result));
    } else {
      yield put(CategoryActions.getItemByGarageIdFailure());
    }
  } catch (err) {
    catchError();

    yield put(CategoryActions.getItemByGarageIdFailure());
  }
}
