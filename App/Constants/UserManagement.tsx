import {StyleProp, ViewStyle} from 'react-native';

const User_Allowed_Modules = {
  permissions: {
    isPurchasedEnabled: false, // (marketplace detail, saved vehicle)
    isTradeEnabled: false, // (including valuation cards click event)
    isSellEnabled: false,
    isConsignEnabled: true,
    isCarFaxReportEnabled: false, //
    isAddGarageEnable: true, // (disabled for venddor and vendealer)
  },
  useLocalPermissions: false,
};

const GlobalText = {
  comingSoon: 'Coming Soon',
};

const allowedModulesTitle = (isAllowed: boolean, title: string) => {
  return isAllowed ? title : GlobalText?.comingSoon;
};

const allowedModulesStyle = (
  isAllowed: boolean,
  style: StyleProp<ViewStyle> = {}
) => {
  return isAllowed ? style : {...style, opacity: 0.5};
};

const allowedModulesDisabled = (isAllowed: boolean, value: any) => {
  return !isAllowed ? true : value;
};

const allowedModulesOnPress = (isAllowed: boolean, onPress: any) => {
  //TODO: check type then call it

  return isAllowed ? onPress() : () => {};
};

export {
  User_Allowed_Modules,
  GlobalText,
  allowedModulesTitle,
  allowedModulesStyle,
  allowedModulesDisabled,
  allowedModulesOnPress,
};

/*
  cases Tackled

//TODO: Disabled Purchase from 
  from marketPlace
  MyCarVehicleList
  MyCarVehicleDetails


//Disabled Sell from 

  MyCarVehicleList
  MyCarVehicleDetails



  //Disabled Sell from 

  MyCarVehicleList
  MyCarVehicleDetails

  
disabled add vehicle from garage 
with or without list

  */
