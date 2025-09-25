import {call, put} from 'redux-saga/effects';
import {
  ASYNC_VAR,
  FunnelTypes,
  navigation,
  PIPELINE,
  PipeLineType,
  Toast_Types,
} from '../Constants';
import {PipeLineActions} from '../Constants/ActionNames';
import {ROUTE} from '../Navigation/RouteNames';
import {
  catchError,
  getFromAsyncStorage,
  handleInterNetError,
} from '../Utilities';
import API from '../Services/Api';

const api = API.create();

function* pipeLineRequest(api, action) {
  try {
    const {payload, isPagination} = action;
    const response = yield call(api.pipeLineRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(
        PipeLineActions.pipeLineOverViewSuccess(
          data?.result,
          isPagination,
          payload
        )
      );
    } else {
      yield put(PipeLineActions.pipeLineOverViewFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.pipeLineOverViewFailure());
  }
}
function* pipeLineMemberOverviewRequest(api, action) {
  try {
    const {payload, isPagination} = action;
    const response = yield call(api.pipeLineRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(
        PipeLineActions.pipeLineMemberOverviewSuccess(
          data?.result,
          isPagination,
          payload
        )
      );
    } else {
      yield put(PipeLineActions.pipeLineMemberOverviewFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.pipeLineMemberOverviewFailure());
  }
}
function* pipeLineVendeeOverviewRequest(api, action) {
  try {
    const {payload, isPagination} = action;

    const response = yield call(api.pipeLineRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(
        PipeLineActions.pipeLineVendeeOverviewSuccess(
          data?.result,
          isPagination,
          payload
        )
      );
    } else {
      yield put(PipeLineActions.pipeLineVendeeOverviewFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.pipeLineVendeeOverviewFailure());
  }
}
function* pipeLineVendorOverviewRequest(api, action) {
  try {
    const {payload, isPagination} = action;
    const response = yield call(api.pipeLineRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(
        PipeLineActions.pipeLineVendorOverviewSuccess(
          data?.result,
          isPagination,
          payload
        )
      );
    } else {
      yield put(PipeLineActions.pipeLineVendorOverviewFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.pipeLineVendorOverviewFailure());
  }
}

function* getFavouriteRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getFavouriteRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(PipeLineActions.getFavouriteSuccess(data?.result));
    } else {
      yield put(PipeLineActions.getFavouriteFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.getFavouriteFailure());
  }
}
function* pipeLineOverViewDetailsRequest(api, action) {
  try {
    const {payload, onSuccess} = action;
    const response = yield call(api.pipeLineDetailsRequest, payload);
    const {
      filterType,
      vehicleForNotification,
      pipeLineId,
      profilePicture,
      imageUrl,
    } = payload;

    let localVehicleForNotification = 0;
    let isInprocessNotification = false;

    const {data} = response;

    if (data?.isSuccess) {
      if (vehicleForNotification) {
        localVehicleForNotification = parseInt(vehicleForNotification);
        let item = data?.result;

        let index = item?.pipeLineGarageList.findIndex((item, index) => {
          return item?.garageId === localVehicleForNotification;
        });

        if (index === -1) {
          index = item?.inProcessPipeLineGarageList.findIndex((item, index) => {
            return item?.garageId === localVehicleForNotification;
          });

          if (index !== -1) {
            isInprocessNotification = true;
          } else {
            setTimeout(() => {
              catchError(
                filterType === PIPELINE.VENDEEPOOLTAB
                  ? 'This deal has already been claimed'
                  : 'Unable to find this deal in pipeline',
                Toast_Types.info
              );
            }, 1500);
          }
        }

        index = index === -1 ? 0 : index;

        yield put(
          PipeLineActions.setSelectedPipelineMember({
            ...item?.member,
            vehicleForNotification: localVehicleForNotification,
            profilePicture: data?.result?.member?.imageUrl,
            imageUrl: data?.result?.member?.imageUrl,
            filterType,
            ...(pipeLineId ? {id: pipeLineId} : null),
            funnelTypeId: 2 || 3, //it will take to garage if we pass any other then it will move to inprocess
            // vehicleForNotification: item?.pipelineId,
          })
        );

        yield put(
          PipeLineActions.setSelectedPipeLine(
            isInprocessNotification
              ? data?.result?.inProcessPipeLineGarageList &&
                  data?.result?.inProcessPipeLineGarageList[index]
              : data?.result?.pipeLineGarageList &&
                  data?.result?.pipeLineGarageList[index]
          )
        );

        if (isInprocessNotification) {
          navigation.navigate(ROUTE.FilterScreen);
          yield put(PipeLineActions.setSelectedIndexInprocess(index));
        } else {
          yield put(PipeLineActions.setSelectedIndex(index));
        }
      } else if (
        data?.result.pipeLineGarageList &&
        data?.result.pipeLineGarageList.length
      ) {
        yield put(
          PipeLineActions.setSelectedPipeLine(
            data?.result.pipeLineGarageList[0]
          )
        );
      }
      yield put(PipeLineActions.pipeLineOverViewDetailsSuccess(data?.result));
      onSuccess && onSuccess();
    } else {
      yield put(PipeLineActions.pipeLineOverViewDetailsFailure());
      onSuccess && onSuccess();
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.pipeLineOverViewDetailsFailure());
  }
}

function* pipeLineDetailInProcessRequest(api, action) {
  try {
    const {payload, onSuccess} = action;
    const response = yield call(api.pipeLineDetailsRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      if (
        data?.result.inProcessPipeLineGarageList &&
        data?.result.inProcessPipeLineGarageList.length
      ) {
        yield put(
          PipeLineActions.setSelectedPipeLine(
            data?.result.inProcessPipeLineGarageList[0]
          )
        );
      }
      yield put(PipeLineActions.pipeLineDetailInProcessSuccess(data?.result));
      onSuccess && onSuccess();
    } else {
      handleInterNetError(response);
      onSuccess && onSuccess();
      yield put(PipeLineActions.pipeLineDetailInProcessFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.pipeLineDetailInProcessFailure());
  }
}

function* addUpdatePipelineDealStatusRequest(api, action) {
  try {
    const {payload, notification} = action;
    const response = yield call(
      api.AddUpdatePipelineDealStatus,
      payload.pipeLineDealStatus
    );
    const {data} = response;
    if (data?.isSuccess) {
      yield put(
        PipeLineActions.addUpdatePipelineDealStatusSuccess(data?.result)
      );
      yield put(PipeLineActions.pipeLineDetailsInprocessUpdate(payload));
      sendNotification(notification.notification1);
      notification.forBoth && sendNotification(notification.notification2);
      //yield put(PipeLineActions.pipeLineDetailInProcessRequest(filter));
    } else {
      handleInterNetError(response);
      yield put(PipeLineActions.addUpdatePipelineDealStatusFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.addUpdatePipelineDealStatusFailure());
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
function* updatePipeLineRequest(api, action) {
  try {
    const {payload, agreementData, filter, onSuccess, notification} = action;
    if (Object.keys(payload).length) {
      const response = yield call(api.updatePipelineDeal, payload);
      const {data} = response;

      if (data?.isSuccess) {
        if (Object.keys(agreementData).length) {
          const agreementResponce = yield call(
            api.signAgreementRequest,
            agreementData
          );

          const data2 = agreementResponce?.data;

          if (data2?.isSuccess) {
            yield put(PipeLineActions.updatePipeLineSuccess(data2?.result));
            yield put(
              filter.InProcessGarage
                ? PipeLineActions.pipeLineDetailsInprocessUpdate(payload)
                : PipeLineActions.pipeLineDetailsUpdate(payload)
            );
            filter.InProcessGarage &&
              sendNotification(notification.notification1);
            filter.InProcessGarage &&
              notification.forBoth &&
              sendNotification(notification.notification2);
            onSuccess && onSuccess(true);
            navigation.navigate(ROUTE.MUVERPIPELINEGARAGE);
            return;
          } else {
            onSuccess && onSuccess(false);
            yield put(PipeLineActions.updatePipeLineFailure());
          }
        } else {
          onSuccess && onSuccess(true);
          filter.InProcessGarage &&
            sendNotification(notification.notification1);
          filter.InProcessGarage &&
            notification.forBoth &&
            sendNotification(notification.notification2);
          yield put(
            filter.InProcessGarage
              ? PipeLineActions.pipeLineDetailsInprocessUpdate(payload)
              : PipeLineActions.pipeLineDetailsUpdate(payload)
          );
          return;
        }
      } else {
        yield put(PipeLineActions.updatePipeLineFailure());
      }
    } else {
      const agreementResponce = yield call(
        api.signAgreementRequest,
        agreementData
      );
      const data2 = agreementResponce?.data;
      if (data2?.isSuccess) {
        yield put(PipeLineActions.updatePipeLineSuccess(data2?.result));
        yield put(
          filter.InProcessGarage
            ? PipeLineActions.pipeLineDetailsInprocessUpdate(payload)
            : PipeLineActions.pipeLineDetailsUpdate(payload)
        );
        onSuccess && onSuccess(true);
        navigation.navigate(ROUTE.MUVERPIPELINEGARAGE);
        filter.InProcessGarage && sendNotification(notification.notification1);
        filter.InProcessGarage &&
          notification.forBoth &&
          sendNotification(notification.notification2);
        return;
      } else {
        onSuccess && onSuccess(false);
        yield put(PipeLineActions.updatePipeLineFailure());
      }
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.updatePipeLineFailure());
  }
}
function* updateDealStatusRequest(api, action) {
  try {
    const {payload, newItem} = action;

    const response = yield call(api.updateDealStatusRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(
        newItem.type === PipeLineType.InProcess
          ? PipeLineActions.pipeLineDetailsInprocessUpdate(newItem)
          : PipeLineActions.pipeLineDetailsUpdate(newItem)
      );
      yield put(PipeLineActions.updateDealStatusSuccess(data?.result));
    } else {
      yield put(PipeLineActions.updateDealStatusFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.updateDealStatusFailure());
  }
}
function* getFavouriteGaragesRequest(api, action) {
  try {
    const {payload} = action;

    const response = yield call(api.getFavouriteGaragesRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(PipeLineActions.getFavouriteGaragesSuccess(data?.result));
    } else {
      yield put(PipeLineActions.getFavouriteGaragesFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.getFavouriteGaragesFailure());
  }
}
function* getDeliveryAddressRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getDeliveryAddress, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(
        PipeLineActions.getDeliveryAddressSuccess(data?.result || null)
      );
      yield put(
        PipeLineActions.getDeliveryAddressModalSuccess(data?.result || null)
      );
    } else {
      yield put(PipeLineActions.getDeliveryAddressFailure());
      yield put(PipeLineActions.getDeliveryAddressModalFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.getDeliveryAddressFailure());
    yield put(PipeLineActions.getDeliveryAddressModalFailure());
  }
}
function* getAllDocumentsRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getDocumentByGarageId, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(PipeLineActions.getAllDocumentsSuccess(data?.result));
    } else {
      yield put(PipeLineActions.getAllDocumentsFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.getAllDocumentsFailure());
  }
}
function* setPickUpAddressRequest(api, action) {
  try {
    const {payload, funnelType, id} = action;
    const response = yield call(api.setPickUpAddressRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(PipeLineActions.setPickUpAddressSuccess(data?.result));

      yield put(
        PipeLineActions.pipeLinePickUpAddressUpdate(
          data?.result,
          funnelType,
          id
        )
      );
    } else {
      yield put(PipeLineActions.setPickUpAddressFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.setPickUpAddressFailure());
  }
}
function* getMemberAddressRequest(api, action) {
  try {
    const {payload, dataAddress} = action;
    const response = yield call(api.getMemberAddressRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      const SecondResponse = yield call(api.getDeliveryAddress, dataAddress);
      const data2 = SecondResponse.data;
      yield put(PipeLineActions.getMemberAddressSuccess(data?.result));
      if (data2?.isSuccess) {
        yield put(PipeLineActions.getDeliveryAddressSuccess(data2?.result));
        yield put(
          PipeLineActions.getDeliveryAddressModalSuccess(data?.result || null)
        );
      } else {
        yield put(PipeLineActions.getDeliveryAddressFailure());
      }
    } else {
      yield put(PipeLineActions.getMemberAddressFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.getMemberAddressFailure());
  }
}
function* getValuationMarketInfoRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getValuationMarketInfoRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(PipeLineActions.getValuationMarketInfoSuccess(data?.result));
    } else {
      handleInterNetError(response);
      yield put(PipeLineActions.getValuationMarketInfoFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.getValuationMarketInfoFailure());
  }
}
function* getDeliveryStatusRequest(api, action) {
  try {
    const {payload, onSuccess} = action;
    const response = yield call(api.getDeliveryStatusRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(PipeLineActions.getDeliveryStatusSuccess(data?.result));
      onSuccess && onSuccess();
    } else {
      yield put(PipeLineActions.getDeliveryStatusFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.getDeliveryStatusFailure());
  }
}
function* setDealRequest(api, action) {
  try {
    const {payload, address, onSuccess, notification} = action;
    const response = yield call(api.setDealRequest, payload);
    const {data} = response;
    let inProcess =
      address.orderFunnel.orderFunnelTypeId === FunnelTypes.Sell ||
      address.orderFunnel.orderFunnelTypeId === FunnelTypes.Consign
        ? false
        : true;
    if (data?.isSuccess) {
      yield put(PipeLineActions.setDealSuccess(data?.result));
      yield put(
        inProcess
          ? PipeLineActions.pipeLineDetailsInprocessUpdate(address)
          : PipeLineActions.pipeLineDetailsUpdate(address)
      );
      inProcess && sendNotification(notification.notification1);
      inProcess &&
        notification.forBoth &&
        sendNotification(notification.notification2);

      // sendNotification(notification);
      onSuccess && onSuccess();
    } else {
      yield put(PipeLineActions.setDealFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.setDealFailure());
  }
}

function* getBankDetailsRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getBankDetailsRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(PipeLineActions.getBankDetailsSuccess(data?.result));
    } else {
      yield put(PipeLineActions.getBankDetailsFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.getBankDetailsFailure());
  }
}

function* getFundingRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getFundingRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(PipeLineActions.getFundingSuccess(data?.result));
    } else {
      yield put(PipeLineActions.getFundingFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.getFundingFailure());
  }
}
function* saveFundingRequest(api, action) {
  try {
    const {payload, onSuccess, notification} = action;
    const response = yield call(api.saveFundingRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      let payloadDeal = {
        garageId: payload?.garageId,
        LinkPipelineDealsStatusId: payload?.pipeLineDealStatusId,
      };
      const responseDeal = yield call(
        api.updatePipeLineDealStatusByGarageRequest,
        payloadDeal
      );
      const {data} = responseDeal;
      if (data?.isSuccess) {
        yield put(PipeLineActions.saveFundingSuccess(data?.result));
        onSuccess && onSuccess(true);
      } else {
        onSuccess && onSuccess(false);
      }
    } else {
      onSuccess && onSuccess(false);
      yield put(PipeLineActions.saveFundingFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.saveFundingFailure());
  }
}

function* listingToggleRequest(api, action) {
  try {
    const {payload, address, onSuccess} = action;
    const response = yield call(
      api.listingToggleRequest,
      payload?.listedVehicle
    );
    const {data} = response;
    if (data?.isSuccess) {
      onSuccess && onSuccess(1);
      yield put(PipeLineActions.pipeLineDetailsUpdate(payload));
      yield put(PipeLineActions.listingToggleSuccess(data?.result));
    } else {
      yield put(PipeLineActions.listingToggleFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.listingToggleFailure());
  }
}
function* updatePipeLineDealStatusByGarageRequest(api, action) {
  try {
    const {payload, agreement, onSuccess} = action;
    const response = yield call(
      api.updatePipeLineDealStatusByGarageRequest,
      payload
    );
    const {data} = response;
    if (data?.isSuccess) {
      onSuccess && onSuccess(true);
      yield call(api.signAgreementRequest, agreement);
      yield put(
        PipeLineActions.updatePipeLineDealStatusByGarageSuccess(data?.result)
      );
    } else {
      onSuccess && onSuccess(true);
      yield put(PipeLineActions.updatePipeLineDealStatusByGarageFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.updatePipeLineDealStatusByGarageFailure());
  }
}

function* getListedVehicleRequest(api, action) {
  try {
    const {payload, onGetData} = action;
    const response = yield call(api.getListedVehicleRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      onGetData(data?.result);
      yield put(PipeLineActions.getListedVehicleSuccess(data?.result));
    } else {
      onGetData(false);
      yield put(PipeLineActions.getListedVehicleFailure());
    }
  } catch (err) {
    catchError(err);
    yield put(PipeLineActions.getListedVehicleFailure());
  }
}

function* getPickDeliveryDetailsRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getPickDeliveryDetailsRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(PipeLineActions.getPickDeliveryDetailsSuccess(data?.result));
    } else {
      yield put(PipeLineActions.getPickDeliveryDetailsFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.getPickDeliveryDetailsFailure());
  }
}
function* updateOwnerShipRequest(api, action) {
  try {
    const {payload, newItem, onSuccess, notification} = action;
    const response = yield call(api.updateOwnerShipRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      sendNotification(notification.notification1);
      notification.forBoth && sendNotification(notification.notification2);

      yield put(
        newItem.type === PipeLineType.InProcess
          ? PipeLineActions.pipeLineDetailsInprocessUpdate(newItem)
          : PipeLineActions.pipeLineDetailsUpdate(newItem)
      );

      onSuccess && onSuccess(true);
      yield put(PipeLineActions.updateOwnerShipSuccess(data?.result));
    } else {
      onSuccess && onSuccess(false);
      yield put(PipeLineActions.updateOwnerShipFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.updateOwnerShipFailure());
  }
}
function* getVehicleStatisticsRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getVehicleStatisticsRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(PipeLineActions.getVehicleStatisticsSuccess(data?.result));
    } else {
      yield put(PipeLineActions.getVehicleStatisticsFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.getVehicleStatisticsFailure());
  }
}

function* sendEmailRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.sendEmailRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(PipeLineActions.sendEmailSuccess(data?.result));
    } else {
      yield put(PipeLineActions.sendEmailFailure());
    }
  } catch (err) {
    catchError();
    yield put(PipeLineActions.sendEmailFailure());
  }
}
export {
  pipeLineRequest,
  sendEmailRequest,
  getDeliveryStatusRequest,
  pipeLineDetailInProcessRequest,
  updateOwnerShipRequest,
  updatePipeLineDealStatusByGarageRequest,
  getVehicleStatisticsRequest,
  getFavouriteRequest,
  getListedVehicleRequest,
  updatePipeLineRequest,
  saveFundingRequest,
  updateDealStatusRequest,
  getFavouriteGaragesRequest,
  addUpdatePipelineDealStatusRequest,
  getDeliveryAddressRequest,
  getAllDocumentsRequest,
  pipeLineOverViewDetailsRequest,
  setPickUpAddressRequest,
  getMemberAddressRequest,
  getFundingRequest,
  getValuationMarketInfoRequest,
  setDealRequest,
  getBankDetailsRequest,
  listingToggleRequest,
  pipeLineVendorOverviewRequest,
  pipeLineVendeeOverviewRequest,
  pipeLineMemberOverviewRequest,
  getPickDeliveryDetailsRequest,
};
