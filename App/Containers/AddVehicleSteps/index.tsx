import React from 'react';
import {PaginationSlider as PaginationSliderLocal} from '../../Components';
import {Flow_Type, UserRole, VenddeAgency} from '../../Constants';
import {VehicleActions} from '../../Constants/ActionNames';
import {ROUTE} from '../../Navigation/RouteNames';
import {Images} from '../../Themes';
import {cloneDeep, removeNullFields} from '../../Utilities';

const onNextPressedVehicleModal = (
  flowType,
  isDataChanged,
  data,
  postStepData,
  goNext,
  dispatch,
  user,
  dontRemoveNullValues = false
) => {
  //used for all 7 steps of addVehicle, think before changing!

  if (!dontRemoveNullValues) {
    data = removeNullFields(data);
  }
  data.addedById = data?.addedById ? data?.addedById : user?.userId;

  if (isDataChanged) {
    dispatch(VehicleActions.addVehicleField(data));
  }

  if (flowType === Flow_Type.pipeLine || flowType === Flow_Type.inprocess) {
    goNext();
  } else {
    if (isDataChanged) {
      //it will call when we change any data
      postStepData(data);
    } else {
      if (!flowType) {
        //first time adding after scaning vin (continue adding is in else)
        postStepData(data);
      } else {
        if (flowType === Flow_Type.editVehice && !data?.isCompleted) {
          //continue adding case
          postStepData(data);
        } else {
          goNext();
        }
      }
    }
  }
};

const onCrossPressed = (
  flowType,
  navigation,
  addVehicleFrom,
  dispatch?,
  isReviewVehicle
) => {
  if (addVehicleFrom) {
    if (flowType === Flow_Type.valutaion) {
      dispatch(VehicleActions.addVehicleFromRequest(''));
      navigation.navigate(ROUTE.VehicleModal, {
        screen: addVehicleFrom,
      });
    } else {
      navigation.navigate(addVehicleFrom);
      dispatch(VehicleActions.addVehicleFromRequest(''));

      // if (addVehicleFrom === ROUTE?.TRADEPURCHASE && isReviewVehicle === true) {
      //   navigation.navigate(ROUTE.ValueStep2Screen);
      // } else {
      // }
    }
  } else {
    navigation.goBack();
  }
};

const getCreationProgressValue = (value, maxValue, flowType) => {
  if ([Flow_Type.valutaion, Flow_Type.editVehice].includes(flowType)) {
    if (value <= maxValue) {
      return maxValue;
    } else {
      return value;
    }
  } else if (
    flowType === Flow_Type.pipeLine ||
    flowType === Flow_Type.inprocess
  ) {
    return 7;
  }

  return maxValue;
};
const getIsCompletedValue = (flowType, vehicle_Data, defaultStep) => {
  return [
    Flow_Type.editVehice,
    Flow_Type.valutaion,
    Flow_Type.pipeLine,
    Flow_Type.inprocess,
  ].includes(flowType)
    ? vehicle_Data?.isCompleted
      ? 1
      : defaultStep
    : defaultStep;
};

const getHeaderUser = (flowType, user, dealerId) => {
  let response = {
    // data: {},
    text: '',
  };
  return response;
  //used for all 7 steps of addVehicle, think before changing!
  if (
    (flowType === Flow_Type.pipeLine || flowType === Flow_Type.inprocess) &&
    user?.roleId === UserRole?.venddor
  ) {
    response.data = {...VenddeAgency, userId: dealerId ? dealerId : 1};
    response.text = '';
    return response;
  } else {
    response.data =
      flowType &&
      ![Flow_Type.imperfections, Flow_Type.editVehice].includes(flowType) &&
      user?.connectedMuver;

    return response;
  }

  // VenddeAgency //  flowType && user?.connectedMuver
};

const PaginationSlider = (flowType) => {
  return <PaginationSliderLocal type={1} numberOfDots={flowType === 7} />;
};

const removeIdWithZero = (vehicle_Data) => {
  let vehicle = cloneDeep(vehicle_Data);

  if (vehicle?.trimId === 0) {
    delete vehicle?.trimId;
    delete vehicle?.trimName;
  }

  if (vehicle?.subTrimId === 0) {
    delete vehicle?.subTrimId;
    delete vehicle?.subTrimName;
  }
  return vehicle;
};
export {
  getHeaderUser,
  onNextPressedVehicleModal,
  getCreationProgressValue,
  getIsCompletedValue,
  onCrossPressed,
  PaginationSlider,
  removeIdWithZero,
};
