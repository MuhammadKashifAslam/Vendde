import {createNavigationContainerRef} from '@react-navigation/native';
import {CommonActions} from '@react-navigation/native';
import {Flow_Type} from '../Constants';

export const navigationRef = createNavigationContainerRef();

export function navigate(name, params?: any) {
  navigationRef.set;
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  }
}

export function pop(name, params) {
  if (navigationRef.isReady()) {
    navigationRef.pop();
  }
}

export function goBack() {
  if (navigationRef.isReady()) {
    navigationRef.goBack();
  }
}

export function goCurrentRoute() {
  if (navigationRef.isReady()) {
    const routeName = navigationRef.current.getCurrentRoute().name;
    return routeName;
  }
}

export function reset(previousScreen) {
  if (navigationRef?.isReady()) {
    try {
      navigationRef?.dispatch((state) => {
        const screenExist = state.routes.find((item, index) => {
          return item.name === previousScreen;
        });

        if (!screenExist) {
          let newRoutes = [];
          let found = false;
          addVehicleRoute?.routes?.find((item, index) => {
            if (!found) {
              newRoutes?.push(item);
            }
            if (item.name === previousScreen) {
              found = true;
              return true;
            }
          });

          state?.routes.splice(0, 0, ...newRoutes);
        } else {
          return state;
        }

        return CommonActions?.reset({
          ...state,
          index: state?.routes?.length - 1,
        });
      });
    } catch (e) {
      console.log(e);
    }
  }
}

export function addPreviousScreen(previousScreen, flowType) {
  //it is only for continue adding vehicle (backStep)
  if (flowType === Flow_Type.editVehice) {
    reset(previousScreen);
    // if (__DEV__) {
    //   reset(previousScreen);
    // }
  }
}

let addVehicleRoute = {
  index: 0,
  routes: [
    {
      key: 'AddVehicleStep1Specs-Hu3xz2KqgfoKymxIouLb6',
      name: 'AddVehicleStep1Specs',
      params: {
        flowType: 'editVehicle',
      },
    },
    {
      key: 'AddVehicleStep2Features-XIq1kNNnkC8l0wgORqHZk',
      name: 'AddVehicleStep2Features',
      params: {
        flowType: 'editVehicle',
      },
    },
    {
      key: 'AddVehicleStep3TiresDeclaration-IMgg4ZravPWbwWje1eDky',
      name: 'AddVehicleStep3TiresDeclaration',
      params: {
        flowType: 'editVehicle',
      },
    },
    {
      key: 'AddVehicleStep4UploadImages-TjEHF7wuJ5XpVzbjDbo0J',
      name: 'AddVehicleStep4UploadImages',
      params: {
        flowType: 'editVehicle',
      },
    },
    {
      key: 'AddVehicleStep5DamageDeclaration-jk89_FiuHiZ_F3nS3caXw',
      name: 'AddVehicleStep5DamageDeclaration',
    },
    {
      key: 'AddVehicleStep6History-zJnUDFc1ZmHaaDAXZY5zs',
      name: 'AddVehicleStep6History',
      params: {
        flowType: 'editVehicle',
      },
    },
    {
      key: 'AddVehicleStep7Documents-k78Bm7OxvoR5jw6Pq_pfQ',
      name: 'AddVehicleStep7Documents',
      params: {
        flowType: 'editVehicle',
      },
    },
  ],
};

let data = {
  stale: false,
  type: 'stack',
  key: 'stack-iDZhOFOpWSmpImMSrhLTQ',
  index: 1,

  routes: [
    {
      key: 'AddVehicleStep7Documents-gaJxjDybRumWNYZsBBYMU',
      name: 'AddVehicleStep7Documents',
      params: {
        flowType: 'editVehicle',
      },
    },
  ],
};
