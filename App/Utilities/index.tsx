import AsyncStorage from '@react-native-community/async-storage';
import messaging from '@react-native-firebase/messaging';
import cloneDeepOrignal from 'lodash/cloneDeep';
import {Alert, Linking, Share} from 'react-native';
import deviceInfoModule from 'react-native-device-info';
// import {
//   lienPayout,
//   proofOfInsurance,
//   driverLicense,
//   copyOfOwnerShip,
// } from '../Themes/Images';
import FileViewer from 'react-native-file-viewer';
import ImageResizer from 'react-native-image-resizer';
import {check, PERMISSIONS, request, RESULTS} from 'react-native-permissions';
import Toast from 'react-native-toast-message';
import {displayName} from '../../app.json';

import {
  Assurances_Type,
  DocumentsToolTypes,
  ERROR_LIST,
  IOS,
  navigation,
  PermissionRequest,
  Toast_Types,
  toolTipTypes,
} from '../Constants';
import {AuthActions, NotificationActions} from '../Constants/ActionNames';
import ASYNC_VAR from '../Constants/AsyncVariables';
import {
  CarfaxIcon,
  MultiPointIcon,
  SettingIcon,
  Shield,
  TestDriveIcon,
  Tick_goldbg,
} from '../Images/SVGIcons/SvgIcons';
import {UserData} from '../Models/UserData';
import {ROUTE} from '../Navigation/RouteNames';
import Api from '../Services/Api';
import {Colors, Images} from '../Themes';

const api = Api.create();
// import IntentLauncher, {IntentConstant} from 'react-native-intent-launcher';
// var RNFetchBlob = require('react-native-fetch-blob').default;
import moment from 'moment';
import RNFS from 'react-native-fs';
import {getWebBaseUrl} from '../Constants/BaseUrl';
import {allowedModulesTitle} from '../Constants/UserManagement';

const funnelStatus = (orderedRequiredDetail: any, From: any) => {
  return From
    ? (orderedRequiredDetail?.data?.orderFunnel?.isCompleted &&
        !orderedRequiredDetail?.isSellerApproved &&
        !orderedRequiredDetail?.isBuyerApproved &&
        !orderedRequiredDetail?.isDealerApproved &&
        orderedRequiredDetail) ||
        (orderedRequiredDetail?.isSellerApproved &&
          !orderedRequiredDetail?.isBuyerApproved &&
          !orderedRequiredDetail?.isDealerApproved) ||
        (!orderedRequiredDetail?.isSellerApproved &&
          orderedRequiredDetail?.isBuyerApproved &&
          !orderedRequiredDetail?.isDealerApproved) ||
        (orderedRequiredDetail?.isSellerApproved &&
          orderedRequiredDetail?.isBuyerApproved &&
          orderedRequiredDetail?.isDealerApproved) ||
        (orderedRequiredDetail?.isSellerApproved &&
          orderedRequiredDetail?.isBuyerApproved &&
          !orderedRequiredDetail?.isDealerApproved)
    : (!orderedRequiredDetail?.isSellerApproved &&
        !orderedRequiredDetail?.isBuyerApproved &&
        !orderedRequiredDetail?.isDealerApproved &&
        orderedRequiredDetail?.orderFunnel?.agreement) ||
        (orderedRequiredDetail?.isSellerApproved &&
          !orderedRequiredDetail?.isBuyerApproved &&
          !orderedRequiredDetail?.isDealerApproved) ||
        (!orderedRequiredDetail?.isSellerApproved &&
          orderedRequiredDetail?.isBuyerApproved &&
          !orderedRequiredDetail?.isDealerApproved) ||
        (orderedRequiredDetail?.isSellerApproved &&
          orderedRequiredDetail?.isBuyerApproved &&
          orderedRequiredDetail?.isDealerApproved) ||
        (orderedRequiredDetail?.isSellerApproved &&
          orderedRequiredDetail?.isBuyerApproved &&
          !orderedRequiredDetail?.isDealerApproved);

  //  ( orderedRequiredDetail?.orderFunnel?.isCompleted&&
  //   !orderedRequiredDetail?.isSellerApproved &&
  //   orderedRequiredDetail?.isBuyerApproved &&
  //   orderedRequiredDetail?.isDealerApproved)
};

const quizTypes = {
  sell: 1,
  purchase: 2,
};
const actualDownload = (url?: any, fileName?: any, type?: any) => {
  let path = `${
    IOS ? RNFS.DocumentDirectoryPath : RNFS.CachesDirectoryPath
  }/${fileName}`;
  if (type === 'editAble') {
    RNFS.unlink(path);
  }
  RNFS.readDir(
    IOS ? RNFS.DocumentDirectoryPath : RNFS.CachesDirectoryPath
  ).then(async (result) => {
    const filteredList = result.filter((item: any) => {
      return item.path === path;
    });
    if (type !== 'editAble' && filteredList.length) {
      await FileViewer.open(path);
      return;
    } else {
      if (type === 'editAble' || type === 'base64') {
        RNFS.writeFile(path, url, 'base64')
          .then(async () => {
            await FileViewer.open(path);
          })
          .catch(() => {});
      } else {
        RNFS.downloadFile({
          fromUrl: url,
          toFile: path,
        }).promise.then(async () => {
          await FileViewer.open(path);
        });
      }
    }
  });
};
// const actualDownload = (url, vehicle_Data) => {
//   const {dirs} = RNFetchBlob.fs;
//   let path = `${RNFS.CachesDirectoryPath}/${vehicle_Data?.year}${vehicle_Data?.makeName}.pdf`;

//   if (IOS) {
//     RNFetchBlob.fs
//       .writeFile(path?.replace(/\s/g, ''), url, 'base64')

//       .then((response) => {
//         RNFetchBlob.ios.openDocument(path);
//       })
//       .catch((error) => {
//         catchError(
//           'Something went wrong. Please try again later',
//           Toast_Types.error
//         );
//       });
//   } else {
//     let fileName = `${vehicle_Data?.year}${vehicle_Data?.makeName}`.replace(
//       /\s/g,
//       ''
//     );
//     let dest = `${dirs.DownloadDir}/${fileName}.pdf`;

//     RNFetchBlob.fs

//       .writeFile(
//         // dest,
//         (
//           dirs.DownloadDir +
//           `/${vehicle_Data?.year}_${vehicle_Data?.makeName}.pdf`
//         ).replace(/\s/g, ''),
//         url,

//         'base64'
//       )

//       .then((response) => {
//         let dest = `${dirs.DownloadDir}
//         /${vehicle_Data?.year}_${vehicle_Data?.makeName}_${vehicle_Data?.modelName}.pdf`;
//         if (!IOS) {
//           catchError(
//             'Successfully Saved In Download Folder',
//             Toast_Types.success
//           );
//         }
//         let file = `${vehicle_Data?.year}${vehicle_Data?.makeName}${vehicle_Data?.modelName}.pdf`;
//         // RNFetchBlob.android.actionViewIntent(dest, 'pdf');

//         // RNFS.copyFileAssets(file, dest)
//         //   .then(
//         //     (res) =>{}
//         //     //FileViewer.open(dest)
//         //   )
//         //   // .then(() => {
//         //   //   // success
//         //   // })
//         //   .catch((error) => {
//         //     /* */

//         //   });
//       })
//       .catch((error) => {
//         catchError(
//           'Something went wrong. Please try again later',
//           Toast_Types.error
//         );
//       });
//   }
// };
const openAppSetting = (path: any) => {
  if (IOS) {
    Linking.openURL(`App-Prefs:${path}`);
  } else {
    Linking.openSettings();
  }
};
const getPermissionString = (permission: any) => {
  switch (permission) {
    case PermissionRequest.CAMERA:
      return IOS ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA;
      break;
    case PermissionRequest.READ_WRITEFILE:
      return IOS
        ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
        : PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE;
      break;

    case PermissionRequest.GALLERY:
      return IOS
        ? PERMISSIONS.IOS.PHOTO_LIBRARY_ADD_ONLY
        : PERMISSIONS.ANDROID.ACCESS_MEDIA_LOCATION;
      break;
    case PermissionRequest.MEDIA_LIBRARY:
      return IOS
        ? PERMISSIONS.IOS.PHOTO_LIBRARY_ADD_ONLY
        : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;
      break;
    default:
      return null;
  }
};

const permissionAlert = (permission: any, onFailure: any) => {
  permission = (permission + '').toLocaleLowerCase();

  return Alert.alert(
    'Permission required',
    `${displayName} does not have access to your ${permission}. To enable access, tap Settings and turn on ${permission} permission`,
    [
      {
        text: 'Cancel',
        onPress: () =>
          // console.log('Cancel Pressed');
          onFailure ? onFailure() : console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {
        text: 'Settings',
        onPress:
          //const locationPath = 'Photos';
          //locationPath
          openAppSetting,
      },
    ]
  );
};

export const checkPermission = async (
  permission?: any,
  onSuccess?: any,
  onFailure?: any
) =>
  new Promise(async (resolve, reject) => {
    try {
      check(getPermissionString(permission))
        .then((result) => {
          switch (result) {
            case RESULTS.UNAVAILABLE: {
              catchError(
                'This feature is not available (on this device / in this context)',
                Toast_Types.error
              );
              break;
            }
            case RESULTS.DENIED: {
              request(getPermissionString(permission))
                .then((response) => {
                  if (response === RESULTS.GRANTED) {
                    if (onSuccess) {
                      resolve(onSuccess());
                    }
                  } else {
                    permissionAlert(permission, onFailure);
                  }
                })
                .catch((error) => {
                  onFailure ? onFailure() : null;
                });

              break;
            }
            case RESULTS.LIMITED: {
              permissionAlert(permission, onFailure);

              break;
            }
            // case RESULTS.GRANTED:
            //   return resolve(result);
            case RESULTS.BLOCKED: {
              permissionAlert(permission, onFailure);

              return resolve(result);
            }
            default:
              if (onSuccess) {
                resolve(onSuccess());
              }
          }
        })
        .catch((error) => {
          onFailure ? onFailure() : null;

          return reject(error);
        });
    } catch (error) {
      onFailure ? onFailure() : null;

      return reject(error);
    }
  });

const getBundleList = (bundles, product) => {
  //used for agreement and protection plan !
  let filterList = [];
  return bundles.map((item, index) => {
    item?.productIds.forEach((pId, index) => {
      const arr = product.filter((filterItem, index) => {
        return filterItem?.id === pId;
      });
      filterList = [...filterList, ...arr];
    });

    item.productsList = filterList;
    filterList = [];
    let arry = {...item};
    if (
      item.discountPercentStr != '' &&
      !isNaN(parseFloat(item.discountPercentStr))
    ) {
      arry.orginalPrice = item.price;
      arry.bundleDiscount =
        item.price * (parseFloat(item.discountPercentStr) / 100);

      arry.price = Math.round(
        item.price - item.price * (parseFloat(item.discountPercentStr) / 100)
      );
    }

    return arry;
  });
};
const checkUserData = async () => {
  // const user = useSelector((state: IState) => state?.user?.user);
  const user: UserData = JSON.parse(
    await (
      await getFromAsyncStorage(ASYNC_VAR.USER)
    ).value
  );

  let payload = {
    screen: '',
    params: {To: 'Complete Profile'},
  };

  if (
    checkIfEmpty(user?.firstName) ||
    checkIfEmpty(user?.lastName) ||
    checkIfEmpty(user?.cellNumber) ||
    checkIfEmpty(user?.email) ||
    checkIfEmpty(user?.dateOfBirth)
    //||
    // checkIfEmpty(user?.drivingLicence) ||
    // checkIfEmpty(user?.licenseImageBack) ||
    // checkIfEmpty(user?.licenseImageFront
    // ||
    // checkIfEmpty(user?.languageId)
  ) {
    catchError('Please complete your profile to proceed', Toast_Types.error);

    navigation.navigate(ROUTE.PERSONALDETAILSCREEN, payload);

    return true;
  }
  if (user?.userAddresses[0]?.street === '') {
    catchError('Please Add Your Addresses First!', Toast_Types.error);

    payload.screen = ROUTE.EDITADDRESSSCREEN;

    navigation.navigate(ROUTE.PERSONALDETAILSCREEN, payload);

    return true;
  }
  return false;
};
const getEmptyMyCarsScreenText = (usedIn) => {
  if (usedIn === ROUTE.MyListedVehicles) {
    return `Secure your vehicle value before deciding to sell, trade, or consign it on the marketplace.`;
  } else if (usedIn === ROUTE.MyFavouriteVehicles) {
    return `            Every vehicle that you save will appear here.

  Once you begin transacting on a new vehicle, with or without a trade, you can pick up where you left off by re-opening the order process from this page as well.
    
              Start filling up your Saved garage right now.`;
  } else if (usedIn === ROUTE.SOLDPURCHASE) {
    return ``;
  } else {
    return 'Secure your vehicle value before deciding to sell, trade, or consign it on the marketplace.';
  }
};
const getEmptyMyCarsHeadingText = (usedIn) => {
  if (usedIn === ROUTE.MyListedVehicles) {
    return `Your listings. All in one place.`;
  } else if (usedIn === ROUTE.MyFavouriteVehicles) {
    return 'Every vehicle that you like will appear here.';
  } else if (usedIn === ROUTE.SOLDPURCHASE) {
    return `Your transactions will appear here.`;
  } else {
    return 'Secure your vehicle value before deciding to sell, trade, or consign it on the marketplace.';
  }
};
const GetUniqueChannelName = (pairId, twoId) => {
  let currentUserId = twoId; // This can be tracked internally by your web app.
  let identity;
  if (currentUserId > pairId) {
    identity = pairId + ':Vendde:Private:' + currentUserId;
  } else {
    identity = currentUserId + ':Vendde:Private:' + pairId;
  }
  return identity;
};

const getFcmToken = async () => {
  try {
    const fcmToken = await messaging().getToken();

    if (fcmToken !== null) {
      return {
        success: true,
        data: fcmToken,
      };
    } else {
      return {
        success: false,
        data: 'Failed',
      };
    }
  } catch (error) {
    return {
      success: false,
      data: error,
    };
  }
};

const validateEmail = (value) => {
  const email = value && value.trim();
  if (
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/.test(
      email
    )
  ) {
    return true;
  }
  return false;
};

const allowOnlyAlphabet = (text) => {
  return text?.replace(/[^A-Za-z\s]/gi, '');
};

const makeUrl = (source, placeHolderUri) => {
  let dummyImage = {
    uri: placeHolderUri,
    priority: 'high',
  };

  let originalImage = {
    ...source,
    priority: 'high',
  };
  let response = null;

  if (source) {
    if (
      source === null ||
      // source === undefined || it is not taking image.anyImage
      source?.uri === null
      // source?.uri === undefined
    ) {
      response = dummyImage;
      return response;
    }

    if (
      typeof source?.uri === 'string' &&
      !source?.uri.split('http')[1] &&
      !source?.uri.split('file:')[1] &&
      !source?.uri
    ) {
      response = dummyImage;
      return response;
    } else {
      if (typeof source === 'object') {
        response = originalImage;
        return response;
      } else {
        return originalImage;
      }
      response = originalImage;
      return response;
    }
  } else {
    response = dummyImage;
    return response;
  }

  // let normalisedSource =
  //   source &&
  //   (source?.uri === null ||
  //     source?.uri === undefined ||
  //     (typeof source?.uri === 'string' &&
  //       !source?.uri.split('http')[1] &&
  //       !source?.uri.split('file:')[1] &&
  //       !source?.uri))
  //     ? {
  //         uri: placeHolderUri,
  //         priority: 'high',
  //       }
  //     : source === null || source === undefined
  //     ? {
  //         uri: placeHolderUri,
  //         priority: 'high',
  //       }
  //     : {
  //         ...source,
  //         priority: 'high',
  //       };

  return normalisedSource;
};

const compressImage = async (path) => {
  try {
    let res = await compressImagePromise(path);

    return res;
  } catch (e) {
    return e;
  }
};

const makeValidList = (list?: any, field?: any) => {
  let newArr = cloneDeep(list);

  if (!newArr?.length) {
    return [];
  }

  newArr = newArr.map((item: any) => {
    if (typeof item !== 'object') {
      item = {
        name: item,
      };
    } else {
      item.name = item[field];
    }

    delete item[field];

    return item;
  });

  return newArr;
};

const compressImagePromise = (path: any) => {
  new Promise((resolve, reject) => {
    {
      ImageResizer.createResizedImage(path, 600, 500, 'PNG', 50, 0, undefined)
        .then((response) => {
          resolve({
            success: true,
            image: response,
          });
          let res = {
            path: '/Users/shahzaib/Library/Developer/CoreSimulator/Devices/69A4CE2C-40E4-4F04-ACCE-D89B7CD81893/data/Containers/Data/Application/3F3353D4-9BEA-44C7-BD2E-4D8BA2B47205/Library/Caches/82DE67BF-7465-47ED-9FF3-2063261C4E31.png',
            size: 40252,
            height: 500,
            name: '82DE67BF-7465-47ED-9FF3-2063261C4E31.png',
            uri: 'file:///Users/shahzaib/Library/Developer/CoreSimulator/Devices/69A4CE2C-40E4-4F04-ACCE-D89B7CD81893/data/Containers/Data/Application/3F3353D4-9BEA-44C7-BD2E-4D8BA2B47205/Library/Caches/82DE67BF-7465-47ED-9FF3-2063261C4E31.png',
            width: 500,
          };
          // response.uri is the URI of the new image that can now be displayed, uploaded...
          // response.path is the path of the new image
          // response.name is the name of the new image with the extension
          // response.size is the size of the new image
        })
        .catch((err) => {
          console.log(err);
          reject({
            success: false,
            image: null,
          });
        });
    }
  });
};

const catchError = (error?: any, type = Toast_Types.error) => {
  Toast.show({
    type: type,
    text1: type,
    text2: error,
  });
};

const onCall = (cellNumber) => {
  let url = `tel:${cellNumber}`;

  try {
    Linking.openURL(url);
  } catch (e) {
    console.error('An error occurred', e);
  }
};

const openLink = (url) => {
  try {
    Linking.openURL(url);
  } catch (e) {
    console.error('An error occurred', e);
  }
};

const onMessage = (cellNumber) => {
  let url = `sms:${cellNumber}`;

  try {
    Linking.openURL(url);
  } catch (e) {
    console.error('An error occurred', e);
  }
};

const checkIfEmpty = (value, message, type = 'Error') => {
  if (value || value === false) {
    return false;
  } else {
    if (message) {
      catchError(message, type);
    }

    return true;
  }
};

const setAuthorizationToken = async (token, user) => {
  saveInAsyncStorage(ASYNC_VAR.USER, user);
  saveInAsyncStorage(ASYNC_VAR.TOKEN, token);
};

const getLength = (list) => {
  if (list) {
    return list.length;
  }
  return 0;
};
const linearGradientColorsList = {
  lightPurple: '#71629F',
  darkPurple: '#393150',
  lightBrown: '#AF8E55',
  darkBrown: '#58472B',
  lightBlue: '#5939AF',
  darkBlue: '#2D1D58',
  lightGrey: '#5A5656',
  darkGray: '#181717',
  lightRed: '#A00606',
  darkRed: '#5D0303',
  transparentColor: '#00000000',
};
const stickerList = [
  {title: 'Top Condition', color: Colors.stickerOrange},
  {title: 'No Reported Accidents', color: Colors.stickerBlue},
  {title: 'One Owner', color: Colors.stickerGreen},
  {title: 'Low Kilometers', color: Colors.stickerPurple},
];
const ROLES = ['Member', 'Venddor', 'Venddealer', 'Admin', 'Guest'];
const LANGUAGES = ['ENGLISH', 'FRANÇAIS', 'ESPAÑOL'];
const GENDERS = ['Male', 'Female', 'Other'];
const UserReviewType = {
  ReviewsByMe: 1,
  RecievedReviews: 2,
  UserToUserReviews: 3,
};

const PROVINCES = [
  {key: 'AB', name: 'Alberta'},

  {key: 'BC', name: 'British Columbia'},

  {key: 'MB', name: 'Manitoba'},

  {key: 'NB', name: 'New Brunswick'},

  {key: 'NL', name: 'Newfoundland and Labrador'},

  {key: 'NT', name: 'Northwest Territories'},

  {key: 'NS', name: 'Nova Scotia'},

  {key: 'NU', name: 'Nunavut'},

  {key: 'PE', name: 'Prince Edward Island'},

  {key: 'QC', name: 'Quebec'},

  {key: 'SK', name: 'Saskatchewan'},

  {key: 'YT', name: 'Yukon'},

  {key: 'ON', name: 'Ontario'},
];
const getProvinceFromAbbreviation = (abbreviation) => {
  let provinceItem = PROVINCES.find((item, index) => {
    return item.key === abbreviation;
  });

  if (provinceItem) {
    return provinceItem?.name;
  } else {
    return 'Ontario';
  }
};

const getImageNameFromUri = (uri) => {
  uri = uri.split('/');
  let name = uri[uri.length - 1];

  return {
    name: name.split('.')[0],
    type: name.split('.')[1],
  };
};
const removeFcmTokenFromDataBase = (dispatch) => {
  //DeviceInfo.getUniqueId().then((device) => {

  let payLoad = {
    UDID: deviceInfoModule.getUniqueId(),
  };

  dispatch(NotificationActions.deleteFcmTokenOnLogoutRequest(payLoad));
};
const handleInterNetError = (response?: any, message?: any) => {
  if (ERROR_LIST.includes(response.problem)) {
    catchError('It appears you are not connected to the internet');
  } else {
    message ? catchError(message) : catchError();
  }
};
const handleUnauthorizedError = () => {
  catchError('Your session has expired, please login', Toast_Types.warning);
};

const isEmptyObject = (obj) => {
  return Object.keys(obj).length === 0;
};

const getCommaSeparatedValue = (
  value: any,
  roundOff = true,
  roundOffLength = 1
) => {
  let number;
  if (value < 0 && roundOff) {
    number = Math.abs(value);
  }
  number = roundOff
    ? Number(value)
        .toFixed(roundOffLength)
        .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
        .replace(/\.0+$/, '')
    : String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  // if (number !== '0') return number;
  return number;
  // else return '';
  // if (value < 0) {
  //   Math.abs(value);
  // }
  // let number;
  // number = Number(value)
  //   .toFixed(1)
  //   .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  // if (number !== '0') return number;
  // else return '';
};

const baseUrl = 'http://qc.muv.ca:84/';

const keyExtractor = (item, index) => index.toString();

const LOCATION_FILTER = {
  search: 'Search',
  RADIUS: 'Radius',
  LIMIT_LOCATION: 'LimitLocation',
};

const PAYMENT_FREQUENCY = {
  monthly: 'Monthly',
  weekly: 'Weekly',
  biWeekly: 'Bi-Weekly',
};

const addDollar = (value) => {
  return value && '$ ' + value;
};

const addPercentage = (value) => {
  return value && '% ' + value;
};

const onNumberChange = (text, setText = (item: any) => {}, maxDigit = 13) => {
  text = text?.replace(/,/g, '');
  text = text?.replace(/$/g, '');
  text = text?.replace(/\$/g, '');
  text = text?.replace(/^\s+|\s+$/g, '');

  const numericRegex = /^([0-9]{1,100})+$/;
  let response;

  if (numericRegex.test(text)) {
    if (
      parseInt(text) <= parseInt('9'.repeat(maxDigit)) ||
      text?.replace(/^\s+|\s+$/g, '') === ''
    ) {
      response = getCommaSeparatedValue(text);
      setText(response);
    }
  } else if (text?.replace(/^\s+|\s+$/g, '') === '') {
    setText('');
    response = '';
  }

  return response;
};

const onSliderNumberChange = (text, setText, maxDigit = 13) => {
  text = text?.replace(/,/g, '');

  const numericRegex = /^([0-9]{1,100})+$/;
  if (numericRegex.test(text)) {
    if (
      parseInt(text) <= parseInt('9'.repeat(maxDigit)) ||
      text?.replace(/^\s+|\s+$/g, '') === ''
    ) {
      setText(text);
    }
  } else if (text?.replace(/^\s+|\s+$/g, '') === '') {
    setText(0);
  }
};

const InterestGroup = {
  Car: 1,
};

const PICKER_TITLES = {
  EMPLOYEMNT_STATUS: 'Employment status',
  PHONECALLAM: 'PHONECALLAM',
  PHONECALLPM: 'PHONECALLPM',
  TEXTMESSAGEAM: 'TEXTMESSAGEAM',
  TEXTMESSAGEPM: 'TEXTMESSAGEPM',
  EMAILMESSAGEAM: 'EMAILMESSAGELAM',
  EMAILMESSAGEPM: 'EMAILMESSAGEPM',
  CONTACTTIMEAM: 'CONTACTTIMEAM',
  CONTACTTIMEPM: 'CONTACTTIMEPM',
  DATEOFBIRTH: 'Date oF Birth',
  AM: 'AM',
  PM: 'PM',
  Exemption: 'Exemption',
  HST: 'GST/HST',
  PST: 'PST',
  DEALTYPE: 'Deal Type',
  TERM: 'Term',
  FREQUENCY: 'Frequency',
  Type: 'Type',
  LOCATION: 'Location',
  STAR_RATING: 'Star Rating',

  QUIZ_RESULTS: 'Quiz Results',
  Price: 'Price',
  RentSplit: 'Rent Split',

  Year: 'Year',
  Status: 'Status',
  yearofincome: 'Years ',
  Years: 'Years',
  Months: 'Months',
  MonthsOfIncome: 'Months ',
  MakeAndModel: 'Make & Model',
  BODY: 'BODY',
  MILEAGE: 'MILEAGE',
  FUEL: 'FUEL',
  FEATURES: 'FEATURES',
  ExteriorCOLOUR: 'Exterior COLOUR',
  InteriorCOLOUR: 'Interior COLOUR',
  DRIVETYPES: 'Drive Type',
  TRANSMISSIONS: 'TRANSMISSIONS',
  CYLINDER: 'CYLINDERS',
  MAKE: 'MAKE',
  MODEL: 'MODEL',
  TRIM: 'TRIM',
  SUBTRIM: 'SUBTRIM',
  DISPLACEMENT: 'DISPLACEMENT',
  NO_OF_CYLINDER: 'No OF CYLINDERS',
  NO_OF_DOORS: 'No OF DOORS',
  NO_OF_PASSENGERS: 'No OF PASSENGERS',
  FUEL_TYPE: 'FUEL TYPE',
  TIRE_CONDITION: 'Tire Condition',
  Gender: 'Gender',
  Language: 'Language',
  Occupation: 'Occupation',
  PROVINCE: 'Province',
  COMFORT: 'Comfort',
  TECH: 'Tech',
  SAFETY: 'Safety',
  ENTERTAINMENT: 'Entertainment',
  UTILITY: 'Utility',
  MonthlyPayment: 'MonthlyPayment',
  VAL_ENGINE_TYPE: 'Engine Type',
  VAL_EXT_TYPE: 'Exterior Colour',
  VAL_INT_TYPE: 'Interior Colour',
  VAL_FULE_TYPE: 'Fuel Type',
  VAL_TRANSMISSION: 'Transmission',
  VAL_DRIVETRAIN: 'Drivetrain',
  VAL_TIRE_CONDITION: 'Tire Condition',
  VAl_PAYMENT_FREQUENCY: 'Payment Frequency',
  VAL_FINANCE_RATE: 'Finance Rate',
};

const isConsignAllowed = (vehicleValue: any) => {
  if (vehicleValue < 5000) {
    return true;
  } else {
    return false;
  }
};

const saveInAsyncStorage = async (key: string, value: any) => {
  if (typeof value !== 'string') {
    value = JSON.stringify(value);
  }
  try {
    await AsyncStorage.setItem(key, value);
    console.log(`Saved ${key} in async storage`);

    return true;
  } catch (error) {
    console.error(`Error setting  ${key} in Async: `, error);
    return false;
  }
};

const getFromAsyncStorage = async (value: string) => {
  try {
    let val = await AsyncStorage.getItem(value);

    console.log(`Got ${value} from async storage`);
    return {
      success: true,
      value: val,
    };
  } catch (error) {
    console.error(`Error getting ${value} from Async: `, error);
    return {
      success: false,
      value: '',
    };
  }
};

const removeFromAsyncStorage = async (value: string) => {
  try {
    await AsyncStorage.removeItem(value);
    console.log(`Removed ${value} from async storage`);
    return true;
  } catch (error) {
    console.error(`Error removing ${value} from Async: `, error);
    return false;
  }
};

const getTimeDifference = (value: any) => {
  if (value) {
    const seconds = Math.floor((+moment.utc() - +moment.utc(value)) / 1000);

    if (seconds < 29)
      // less than 30 seconds ago will show as 'Just now'
      return 'Just now';
    if (seconds > 86400 * 2 && seconds < 86400 * 3) return 'Yesterday';
    const intervals = {
      year: 31536000,

      month: 2592000,

      week: 604800,

      day: 86400,

      hour: 3600,

      minute: 60,

      second: 1,
    };

    let counter;

    for (const i in intervals) {
      counter = Math.floor(seconds / intervals[i]);

      if (counter > 0)
        if (counter === 1) {
          return counter + ' ' + i + ' ago'; // singular (1 day ago)
        } else {
          return counter + ' ' + i + 's ago'; // plural (2 days ago)
        }
    }
  }

  return value;
};

const getTimeDifferenceChat = (value: any) => {
  // value: any
  // let value = '2023-01-25T12:20:56.1722782';
  if (value) {
    const seconds = Math.floor((+moment.utc() - +moment.utc(value)) / 1000);
    if (seconds < 29)
      // less than 30 seconds ago will show as 'Just now'
      return 'Just now';
    const intervals = {
      year: 31536000,

      month: 2592000,

      week: 604800,

      day: 86400,

      hour: 3600,

      minute: 60,

      second: 1,
    };

    let counter;

    // for (const i in intervals) {
    //   counter = Math.floor(seconds / intervals[i]);
    //   if (counter > 0)
    //   if (counter === ) {
    //     return ' yesterday'; // singular (1 day ago)
    //   }
    //     if (counter === 2) {
    //       return ' yesterday'; // singular (1 day ago)
    //     } else {
    //       return moment(value).format('YYYY/MM/DD');
    //       //counter + ' ' + i + 's ago'; // plural (2 days ago)
    //     }
    // }

    for (const i in intervals) {
      counter = Math.floor(seconds / intervals[i]);

      if (counter > 0) {
        switch (i.toString()) {
          case 'second':
            if (counter === 1) {
              return counter + ' ' + i + ' ago'; // singular (1 day ago)
            } else {
              return counter + ' ' + i + 's ago'; // plural (2 days ago)
            }
          case 'minute':
            if (counter === 1) {
              return counter + ' ' + i + ' ago'; // singular (1 day ago)
            } else {
              return counter + ' ' + i + 's ago'; // plural (2 days ago)
            }
          case 'hour':
            if (counter === 1) {
              return counter + ' ' + i + ' ago'; // singular (1 day ago)
            } else {
              return counter + ' ' + i + 's ago'; // plural (2 days ago)
            }
          // break;
          case 'day':
            // code block
            if (counter === 1) {
              return 'yesterday'; // singular (1 day ago)
            } else {
              // return moment().format('LT');
              return moment(value).format('YYYY-MM-DD');
              //counter + ' ' + i + 's ago'; // plural (2 days ago)
            }

          // break;
          default:
            return moment(value).format('YYYY-MM-DD');
        }
      }
    }
  }

  return value;
};

const removeNullFields = (obj) => {
  Object.keys(obj).forEach(
    (k) =>
      (obj[k] && typeof obj[k] === 'object' && removeNullFields(obj[k])) ||
      (!obj[k] && obj[k] !== undefined && delete obj[k])
  );

  return obj;
};

const isImageLocal = (image) => {
  return !image.includes('https://');
};

const validateForEmail = (email, setEmail, setEmailError) => {
  if (!email) {
    setEmailError('*Required');
  } else if (!validateEmail(email)) {
    setEmailError('You’ve entered an incorrect email address');
  } else if (email.length > 40) {
    setEmailError(' Email should not be greater then 40 characters long');
  } else {
    setEmailError('');
  }
  setEmail(email);
};

const validateForPassword = (password, setpassword, setpassworderror) => {
  if (!password) {
    setpassworderror('* Password is Required');
  } else if (password.length < 8) {
    setpassworderror('Must be at least 8 characters long');
  } else if (password.length > 30) {
    setpassworderror(' Password should not be greater then 30 characters long');
  } else {
    setpassworderror('');
  }

  setpassword(password);
};

const capitalizeFirstLertter = (str) => {
  str = str.toLocaleLowerCase();
  return str.charAt(0).toUpperCase() + str.slice(1);
};

const shareVehicle = async (vehicle) => {
  let url =
    getWebBaseUrl() +
    'marketPlace/' +
    vehicle?.listingId +
    '-' +
    vehicle?.year +
    '-' +
    vehicle?.makeName +
    '-' +
    vehicle?.modelName +
    ' ';

  try {
    const result = await Share.share({
      title: 'Vendde MarketPlace',
      message: url,
      url: url,
    });

    if (result.action === Share.sharedAction) {
      if (result.activityType) {
      } else {
      }
    } else if (result.action === Share.dismissedAction) {
    }
  } catch (error) {}
};

const cloneDeep = (item) => {
  return cloneDeepOrignal(item);
};

const getAssuranceList = (data) => {
  let {userManagement, type} = data;
  let response = [
    {
      id: 0,
      title: allowedModulesTitle(
        userManagement?.isCarFaxReportEnabled,
        'View the Vehicle History Report'
      ),
      disabled: !userManagement?.isCarFaxReportEnabled,
      icon: CarfaxIcon,
      color: Colors.lightGrey,
      iconSize: 10,
      isCarFax: true,
      isVerified: true,
      // onPress: allowedModulesOnPress(
      //   userManagement?.isCarFaxReportEnabled,
      //   () => onPressViewCarfax
      // ),
    },
    {
      id: 1,
      title: 'This vehicle is Vendde Verified',
      color: Colors.lightYellow,
      iconSize: 3,
      details: {
        title: 'What is Vendde Verified?',
        image: Images?.VenddorVerified,
        description:
          'We encourage all our Venddors to represent vehicles in their local area, whenever possible. This makes it easier for them to physically visit the vehicle in question and confirm that it is as described by the listing Member. The Vendde Verified badge means that the listing Venddor has put their personal stamp of approval on the vehicle.',
      },
      // isVerified: isVerified,
      // onPress: onVerifiedPress,
    },
    {
      id: 2,
      title: 'This vehicle is Vendde Certified',
      color: Colors.essential,
      iconSize: 4,
      isVerified: true,

      details: {
        title: 'What is Vendde Certified?',
        image: Images?.venddeCertified,
        description:
          'This vehicle comes with the additional assurance of being delivered to you Vendde Certified. By the time you take delivery, it’s been carefully inspected and has passed a 150 point inspection performed by a licensed automotive technician at one of our repair centres and it will come with a complimentary 90 Day / 3000Km Warranty and our 10 Day / 1000Kms fully refundable, at home Test Drive return policy.',
      },
    },

    {
      id: 3,
      title: '150 Point Inspection',
      description:
        'We thoroughly inspect all vehicles before any transfer of ownership takes place so that you don’t have to.',
      type: Assurances_Type.multiPointInspection,

      details: {
        title: 'What is a 150 Point Inspection?',
        image: Images?.MultiPointInspect,
        description:
          'Because we deliver your new vehicle to you, Vendde will put this vehicle through a rigorous 150-point inspection to ensure mechanical reliability. The repairs will meet & exceed the provincial safety standard and be performed by a licensed automotive technician. ',
      },
      example: [
        {
          title: 'Pass - Excellent',
          description:
            'The item inspected is greater than 80% of its expected lifecycle',
          color: Colors.paratColor,
        },
        {
          title: 'Pass - Good',
          description:
            'This item passes the provincial safety standard, (50-80% durability)',
          color: Colors.golden,
        },
        {
          title: 'Attention Needed',
          description:
            'This item does not pass the provincial safety standard and will be replaced before delivery',
          color: Colors.alertRed,
        },
      ],
      detailImage: Images.PreInspection,
    },
    {
      id: 4,
      title: '90 Day / 3000 km Warranty ',
      description:
        'A no charge limited powertrain warranty for the first 90 days is included for all vehicles in the marketplace.',
      type: Assurances_Type.warranty,
      details: {
        title: 'Our 90 Day / 3000 km Powertrain\nWarranty explained',
        image: Images?.WarrantyExplained,
        description:
          'Enjoy some added peace of mind with every Vendde transaction. Included in your purchase is a 90 Day / 3000 kilometre powertrain warranty that covers all major components. Feel free to extend this warranty, or secure a more complete one, prior to finalizing your purchase and gain the advantage of building the cost into your payments. ',
      },
    },
    {
      id: 5,
      title: '10 Day Test Drive',
      description:
        'Take 10 days to decide if the vehicle is the right fit for you. If you decide it’s not meant for you, we’ll take it back! No harm, no foul.',
      type: Assurances_Type.testDrive,
      details: {
        title: 'What is a 10 Day Test Drive?',
        image: Images?.TestDrive,
        description:
          'When you purchase a vehicle from Vendde, you’ll get a full 10 days from the time of delivery to determine if it’s the right vehicle for you. If you decide that you would like to return the vehicle, and it has travelled less than 1,000 kilometres within the 10-Day Return period, Vendde will provide you with a full refund.',
      },
    },
  ];

  if (type === Assurances_Type.venddeVerified) {
    response = response[1];
  }

  if (type === Assurances_Type?.venddeCertified) {
    response = response[2];
  }

  if (type === Assurances_Type.NintyDayWarranty) {
    response = response[4];
  }

  if (type === Assurances_Type.TenDaysTestDrive) {
    response = response[5];
  }

  return response;
};

const getConsignEligiblePrice = (vehicle_Data, consignEstimatedPrice) => {
  if (vehicle_Data?.vehicleFullyPaid) {
    return consignEstimatedPrice; //currently is hardcoded 1000
  } else {
    const amountOwning =
      vehicle_Data?.lienAmount != null ? vehicle_Data?.lienAmount : 0;
    return consignEstimatedPrice - amountOwning;
  }
};

const getToolTipDescription = (type) => {
  return type === toolTipTypes.estimatedPaymentMarketPlace
    ? {
        id: 1,
        title: '',
        name: 'Estimated Payment',
        description: `We calculate this payment based on the following values:\n\nListing Price: $32,998\nFinancing Term: 72 Months\nFinancing Rate: 6.9%\nDown Payment: $1000\n\nTaxes and Fees not included. This is an average example`,
      }
    : type === toolTipTypes.aboveAverage
    ? {
        id: 2,
        title: '',
        name: 'Price Comparison',
        description: `This percentage is based on the listing's vehicle information and compares it to other active and historical listings both on and off Vendde. It also considers other listing platforms, traditional dealers, and private sales. `,
      }
    : type === toolTipTypes.costOfDelivery
    ? {
        id: 3,
        title: '',
        name: 'Estimated Delivery Date',
        description: `Based on your location, and the whereabouts of this vehicle, we like to make a safe estimation of 2 weeks for our team to collect the vehicle, complete a safety service and detail, and of course, deliver the vehicle to your doorstep! \n\nIn the best of cases we can be even faster! But let's take this one step at a time... `,
      }
    : type === toolTipTypes.APR
    ? {
        id: 4,
        title: '',
        name: 'APR',
        description: `These calculations are based on the default APR of 6.99%. If you’d like to have more accurate calculation, please go to Equifax from your profile and get a credit snapshot instantly and complete your pre qualification application`,
      }
    : null;
};

const getInitials = (firstName, lastName) => {
  let f_name = firstName?.replace(/^\s+|\s+$/g, '').charAt(0);
  let l_name = lastName?.replace(/^\s+|\s+$/g, '').charAt(0);
  let initials = f_name.concat('', l_name).toUpperCase();

  return initials;
};

const clearDataOnLogout = (
  dispatch: any = () => {},
  isSessionExpired = false,
  clientShutdown: any
) => {
  dispatch({
    type: 'Clear_Redux',
  });

  //now there is no need to clear redux here do it in redux/index.js

  removeFcmTokenFromDataBase(dispatch);
  dispatch(AuthActions.toggleLoggedInStatus());
  setAuthorizationToken('', '');
  api.setAuthToken('');
  !!clientShutdown ? clientShutdown() : null;

  if (!!isSessionExpired) {
    handleUnauthorizedError();
  }
};
const isFunctionEmpty = (fun = '') => {
  fun = fun.toString();
  return fun ? fun.includes('function () {}') : true;
};

const getValuationText = {
  text1: `By clicking Get Valuation you will be presented with three options to sell your vehicle.`,
  text2: `The first valuation will represent the amount you will receive should you decide to sell outright to Vendde.`,
  text3: `The second valuation will represent the amount you will receive should you decide to trade-in your vehicle for another on the platform.`,
  text4: `The third valuation, and largest of the bunch, is the amount you will receive if you use our recommended market price when consigning your vehicle.`,
};

const carFaxReportTooltip = {
  name: 'Connecting a Carfax Report',
  description:
    'Ensures you and our valuation tool have all the information required to properly value your vehicle and provide you with the highest value possible! To learn more, visit CarFax:',
  link: 'https://www.carfax.ca/vehicle-history-reports',
  subDescription:
    'Once we agree on a price and transact, we ask that you cover this fee as we pay for all vehicle uploads sold or not.\n\nDuring valuation, your CarFax report is free of charge',
};

const DocumentsToolTip = (type) => {
  return type === DocumentsToolTypes?.driverLicense
    ? {
        name: 'Driver’s License',
        description:
          'In order to transact on Vendde, members must have a valid driver’s license.',
        image: Images?.driverLicense,
      }
    : type === DocumentsToolTypes?.copyOfOwnerShip
    ? {
        name: 'Copy of Ownership',
        description:
          'In order to transact on Vendde, members must have a vehicle ownership that matches the member’s driver’s license.',
        image: Images?.copyOfOwnerShip,
      }
    : type === DocumentsToolTypes?.proofOfInsurance
    ? {
        name: 'Proof of Insurance',
        description:
          'We require Proof of Insurance to ensure the vehicle is protected at the time of pick up and transport.',
        image: Images?.proofOfInsurance,
      }
    : type === DocumentsToolTypes?.lienPayout
    ? {
        name: 'Lien Payout',
        description:
          'When selling, trading, or consigning a vehicle, lien payout documents are required to confirm the amount of the remaining loan (if applicable).',
        image: Images?.lienPayout,
      }
    : null;
};

const makeUserObject = (user = {}) => {
  let newUser: UserData = cloneDeep(user);
  if (!(newUser && newUser?.userLanguages)) {
    newUser.userLanguages = [];
    //Added it because it will creash build if backend is not deployed
  }

  if (newUser?.dateOfBirth && newUser?.dateOfBirth.includes('/')) {
    let dob = newUser?.dateOfBirth?.split('/');

    if (dob?.length > 2) {
      let newDOB = new Date();
      newDOB.setFullYear(parseInt(dob?.[2])); //YY
      newDOB.setMonth(parseInt(dob?.[0]) - 1); //MM
      newDOB.setDate(parseInt(dob?.[0])); //DD

      //have to add/subtract because new date was giving date like this, month is index base! we should do it with moment

      newUser.dateOfBirth = newDOB;
    }
  }

  return newUser;
};

export {
  DocumentsToolTip,
  getValuationText,
  getToolTipDescription,
  getConsignEligiblePrice,
  getInitials,
  validateForEmail,
  getAssuranceList,
  capitalizeFirstLertter,
  validateForPassword,
  GetUniqueChannelName,
  keyExtractor,
  getEmptyMyCarsHeadingText,
  makeValidList,
  saveInAsyncStorage,
  removeFromAsyncStorage,
  getFromAsyncStorage,
  PICKER_TITLES,
  onSliderNumberChange,
  onNumberChange,
  PAYMENT_FREQUENCY,
  LOCATION_FILTER,
  baseUrl,
  getCommaSeparatedValue,
  getImageNameFromUri,
  LANGUAGES,
  ROLES,
  setAuthorizationToken,
  checkIfEmpty,
  compressImagePromise,
  compressImage,
  handleUnauthorizedError,
  removeFcmTokenFromDataBase,
  catchError,
  GENDERS,
  PROVINCES,
  getProvinceFromAbbreviation,
  isEmptyObject,
  getLength,
  makeUrl,
  validateEmail,
  getFcmToken,
  handleInterNetError,
  getTimeDifference,
  getTimeDifferenceChat,
  allowOnlyAlphabet,
  onCall,
  onMessage,
  removeNullFields,
  addDollar,
  addPercentage,
  isImageLocal,
  getEmptyMyCarsScreenText,
  linearGradientColorsList,
  stickerList,
  getBundleList,
  shareVehicle,
  cloneDeep,
  checkUserData,
  UserReviewType,
  actualDownload,
  clearDataOnLogout,
  funnelStatus,
  quizTypes,
  isFunctionEmpty,
  InterestGroup,
  openLink,
  carFaxReportTooltip,
  isConsignAllowed,
  makeUserObject,
};
