import moment from 'moment';
import {Platform, TouchableOpacity} from 'react-native';
import {TouchableOpacity as gestureTouchAbleOpacity} from 'react-native-gesture-handler';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

import {
  Notifications,
  Communicated,
  Locations,
  Names,
  Purchase,
  Sell,
  MarketPlaceIcon,
} from '../Images/SVGIcons/SvgIcons';
import * as NavigationService from '../Navigation/NavigationService';
import {ROUTE} from '../Navigation/RouteNames';
import {Colors, Images} from '../Themes';
import ASYNC_VAR from './AsyncVariables';
import {IState} from '../Models';
import {ELEVATION} from '../Themes/Helpers';
import deviceInfoModule from 'react-native-device-info';
import {DrawerNavigationOptions} from '@react-navigation/drawer';
import {NativeStackNavigationOptions} from '@react-navigation/native-stack';
const Identifiers = {
  ios: 'com.app.vendde',
  android: 'com.vendde',
};
const navigation = NavigationService;
const supportLink = 'https://vendde.atlassian.net/servicedesk/customer/portals';
const TermsAndConditions = 'https://www.vendde.com/termsandconditions';

const External_Links = {
  supportLink: supportLink,
  termsAndConditions: TermsAndConditions,
  //TODO: remove these static links
  motorVehicleDealerAct: 'https://www.ontario.ca/laws/statute/02m30',
  tenDaysTestDrive: 'https://www.ontario.ca/laws/statute/02m30',
  ninetyNineDayWarranty: 'https://www.ontario.ca/laws/statute/02m30',
};

const DrawerOptions = [
  'Home',
  'Calendar',
  'Dashboard',
  'Pipeline',
  'Settings',
  'Vendde.u',
  'Contact Support',
  'Logout',
  'Special Events',
];
const PermissionRequest = {
  CAMERA: 'CAMERA',
  READ_WRITEFILE: 'READ_WRITEFILE',
  GALLERY: 'PHOTO GALLERY',
  MEDIA_LIBRARY: 'MEDIA_LIBRARY',
  WRITE_EXTERNAL_STORAGE: 'WRITE_EXTERNAL_STORAGE',
};
const contactUsNumber = '1678607-9019';
const MajorNotificationType = {
  PipeLine: 1,
  OrderFunnel: 2,
  MarketPlace: 3,
  Agreement: 4,
  Chat: 5,
  PipeLineResubmit: 6,
  PipeLineDealPool: 7,
  Resubmit: 8,
  General: 'General',
  PipeLineInprocess: 'PipeLineInprocess',
};
const NotificationType = {
  MemberSubmitFunnel: 1,
  VenddealerApprovedValuationListingReady:
    'VenddealerApprovedValuationListingReady',
  VenddealerModifiedConsign: 'VenddealerModifiedConsign',
  MemberResubmitConsignAccept: 'MemberResubmitConsignAccept',
  MemberResubmitConsignDecline: 'MemberResubmitConsignDecline',
  ListedToMarketPlace: 'ListedToMarketPlace',
  VenddorApprovedValuation: 'VenddorApprovedValuation',
  DealInsertedInPoolForAllVenddealers: 'DealInsertedInPoolForAllVenddealers',
  DealApprovedByVenddorForAllVenddealers:
    'DealApprovedByVenddorForAllVenddealers',

  AnotherMemberBegunPurchase: 'AnotherMemberBegunPurchase',
  FavouriteVehicleNotificationToMember: 'FavouriteVehicleNotificationToMember',
  AlertMatchedNotification: 'AlertMatchedNotification',
  First10Views: 'First10Views',
  RequestToCancel: 'RequestToCancel',
  VenddealerRequestRevert: 'VenddealerRequestRevert',
  VenddealerRequestCancel: 'VenddealerRequestCancel',

  TradePurcchaseVenddorModify: 'TradePurcchaseVenddorModify',
  TradePurcchaseVenddorSubmit: 'TradePurcchaseVenddorSubmit',
  TradePurcchaseVenddealerClaim: 'TradePurcchaseVenddealerClaim',
  TradePurcchaseVenddealerApprove: 'TradePurcchaseVenddealerApprove',
  TradePurcchaseVenddealerConditionalApprove:
    'TradePurcchaseVenddealerConditionalApprove',
  TradePurcchaseVenddorVenddealerDealModification:
    'TradePurcchaseVenddorVenddealerDealModification',
  TradePurcchaseVenddealerFundDeal: 'TradePurcchaseVenddealerFundDeal',
  TradePurcchaseVenddealerPickedup: 'TradePurcchaseVenddealerPickedup',
  TradePurcchaseVenddealerPassedDeal: 'TradePurcchaseVenddealerPassedDeal',
  TradePurcchaseVenddealerCertifiedDeal:
    'TradePurcchaseVenddealerCertifiedDeal',
  TradePurcchaseVenddealerDetailedDeal: 'TradePurcchaseVenddealerDetailedDeal',
  TradePurcchaseOutForDelivery: 'TradePurcchaseOutForDelivery',
  TradePurcchaseDelivered: 'TradePurcchaseDelivered',
  TradePurcchaseOwnerShipTranfer: 'TradePurcchaseOwnerShipTranfer',
  TradePurcchaseLastChance: 'TradePurcchaseLastChance',
  TradePurcchaseComplete: 'TradePurcchaseComplete',
  TradePurcchaseVenddorModified: 'TradePurcchaseVenddorModified',
  TradePurcchaseVenddealerModified: 'TradePurcchaseVenddealerModified',
};

const NotificationNavigationUrl = {
  Member: {
    ProfileGarage: 'Member/ProfileGarage',
    Marketplace: 'Member/Marketplace/List',
  },
  Venddor: {
    PipeLine: 'Venddor/PipeLines',
    Marketplace: 'Venddor/Marketplace/List',
  },
  venddealer: {
    PipeLine: 'Vendealer/PipeLines',
    Marketplace: 'Vendealer/Marketplace/List',
  },
};
const ERROR_LIST = ['TIMEOUT_ERROR', 'NETWORK_ERROR'];

const dateFormat = (date) => {
  return moment(date).format('DD/MM/YYYY') || date;
};
const newdateFormatTemp = (date) => {
  return moment(date).format('MM/DD/YYYY') || date;
};
const newDateFormat = (date) => {
  return moment(date).format(`MMMM Do,${' '}YYYY`) || date;
};
const timeDateFormat = (date) => {
  return moment(date).format(`hh:mm A`) || date;
};
const timeWithoutAmPm = (date) => {
  return moment(date).format(`hh:mm:ss`) || date;
};
const DateMonthAndYear = (date) => {
  return moment(date).format(`MMMM${' '}YYYY`) || date;
};
const TwentyFourHourTime = (date) => {
  return moment(date).format(`HH:mm:ss`) || date;
};

const currentDate = (date?: Date) => {
  return date ? moment(date) : moment();
};

const Toast_Types = {
  success: 'Success',
  error: 'Error',
  info: 'Info',
  warning: 'Warning',
};
const DatePlaceHolder = 'DD/MM/YYYY';
const TopTabBarOptions = {
  style: {
    backgroundColor: 'red',
  },
  pressColor: 'white',
  screenOptions: {
    tabBarIndicatorStyle: {
      backgroundColor: Colors.primaryBgColor,
      height: '100%',
      borderBottomWidth: responsiveHeight(0.3),
      borderBottomColor: Colors.primaryButtonLight,
    },
    tabBarStyle: {
      ...ELEVATION,
      backgroundColor: Colors.primaryBgColor,
    },
    tabBarActiveTintColor: Colors.white,
    tabBarInactiveTintColor: Colors.white,
    tabBarItemStyle: {
      // alignItems: 'center',
      // justifyContent: 'center',
      // backgroundColor: 'red',
      // flexDirection:'column',
      //  paddingLeft: responsiveFontSize(1),
      height: responsiveFontSize(6),
      // width: responsiveFontSize(50),
    },
  },
};
const screenOptions: NativeStackNavigationOptions = {
  headerShown: false,
};
const drawerScreenOptions: DrawerNavigationOptions = {
  headerShown: false,
  drawerStyle: {
    width: responsiveWidth(60),
    backgroundColor: Colors?.settingHeader,
    borderColor: Colors?.drawerBackground,
  },
};
// const INTERFACE = IState;
const IOS = Platform.OS === 'ios';

const isIpad = deviceInfoModule.getDeviceType() === 'Tablet';

const MyTouchableOpacity = IOS ? gestureTouchAbleOpacity : TouchableOpacity;
const EVENT_LISTENER = 'REQUEST_FAILURE';

// const SCANDIT_KEY = IOS
//   ? 'ATIwZ4SBELcGNQYqpTGZuIoL+s0BRCH+q3CQ0fspVOgMXWAfGH9rXQV3si2HYuU0PFV/xH9ri+4sRCTIMnN4bDcNQ7DjY9t9AR6gQrdf/+IyJqPGpyOXyI42vi8bN3gWHQ2Hj1D575SxxxfRb4Tw2yHgK7JHgb6NtnCTcF62/mwFnz/y1Yr22uuzeC2MMxFwa3/eu+SU7vwLwNuAFjaMYe6gJB08yyAdxmOW3aXRd4dGEeoDpWjj+pkfui4zEOiHsJCaAPrIqmWv6nNEQlW1DTWTo8jHcFRNiu3okE7HCEj+VcoGfT/CSOyI8QXmCWd7FM6gMHfG9hv2KgiYhBrprhcncjMa+mtLagpLwofRXoUbr8m58MXrS8YDIbrY+2rT+yKAtPWMkG54F39+fYA0/0t3ijfwClzVmGb0NPau8PPbQUEoId+d4CiJ0rRldl/LJu2CREN/kCklutNXidkT1z3bzdex6fOBnN5YNmz5ZjUSUx5BIGtwQvLZhSefgvRGzHGi3wpoIfBRUvhYcS16YGqAH/eCaFa5fXKzqkCoW753XJlqQ2uYtlAm6Bbd9h0B0RYChH/BbM7AHoDc7TtY4UiJL3Au81448A73zzf3IBcA+YJ1gZgOOdJNP4C4iuPCoAJHu138ejL/u2GZOm1uPAfIric0Q2p4kUCnEmW1gH2G5580uac23NSS+pcZQzNBun0b19vzTRJKD2ospZPY4dmnZKahOSEs0AIZl0y2DDO3Bp/01c6vfqjlFAxxcr5zygdnHGISFPE4Cd/yhEDN4xuiKvl7hcyJvbEe0NLXl7gOcQ=='
//   : 'AXlg57CBJOXrESs1tz4b0ZoOakxsK4wIxFzPcW5uUVsIcXQO6VkajSt7LFwSZvxuyjWjweNoMN4+FqNk5G2Dx1hxsfoPV0hSsGpx3i44GDL/Ln9mwg1yzyUcxhv6OKjWI/06+X0OIeUh0KY+FLON0vrjOtu8nY9dd2Ds5psWUVmsjmhqmUgE1k47vGrYBKKZ8Ji9fbj7s0FNPIfvLIjSC8dljT+Y8ehpkrNqOL5OlmOGu5ssIS27VA5Ur8D5/OFMo6G0AugOtfQWXUzeKBcJmt+HgN79+rTTXYHJ99wn0jd5DRc0xKZHhIvUlVtxRWwZd5Yxntw9JdgN81oBhc4XErgOhRk/KDGd7UYRsur3JkwWGagzSQ5RgqJDT8USlclcbpfmnD42QrS4WHikx512dZmej++SI+GBzQS5EE/ih5uhUxfcXByhmxnE6VABOh8u/RFhi7ppglKbZfMwnT+ZrHVEZ88zs+UM3fobPH3alE7eqQCzCd/yQ04bOONJ91YwvXBUCic7jBinfqKcYF44c8l6HX7HsgSmJnJY1e0eEAHGXLxMj27I7doFvGVrdw3z4iryFCtQy39rvd7H5TfFjL01JOL0A+I75caEodr67eMWxc/8s43JPkrD+Jh/ZZ/8vIbc3WgWdN5g3owtx+MIXWmUcytsgO6o2oOg6s+jUkKdFcY730HQEgKtxRTbBTzTlMguZH4PwVnSJ3dT64CwbZH3GZBjXQdCKQSTkoEbyhcEDaMwwVKOOBFhAt7S23k8oYDN+zqu4tTj2LaueSpJL37McnCKJxpHDnbo9g8z';

//after newArchitecture const SCANDIT_KEY = IOS
//   ? 'ATIwZ4SBELcGNQYqpTGZuIoL+s0BRCH+q3CQ0fspVOgMXWAfGH9rXQV3si2HYuU0PFV/xH9ri+4sRCTIMnN4bDcNQ7DjY9t9AR6gQrdf/+IyJqPGpyOXyI42vi8bN3gWHQ2Hj1D575SxxxfRb4Tw2yHgK7JHgb6NtnCTcF62/mwFnz/y1Yr22uuzeC2MMxFwa3/eu+SU7vwLwNuAFjaMYe6gJB08yyAdxmOW3aXRd4dGEeoDpWjj+pkfui4zEOiHsJCaAPrIqmWv6nNEQlW1DTWTo8jHcFRNiu3okE7HCEj+VcoGfT/CSOyI8QXmCWd7FM6gMHfG9hv2KgiYhBrprhcncjMa+mtLagpLwofRXoUbr8m58MXrS8YDIbrY+2rT+yKAtPWMkG54F39+fYA0/0t3ijfwClzVmGb0NPau8PPbQUEoId+d4CiJ0rRldl/LJu2CREN/kCklutNXidkT1z3bzdex6fOBnN5YNmz5ZjUSUx5BIGtwQvLZhSefgvRGzHGi3wpoIfBRUvhYcS16YGqAH/eCaFa5fXKzqkCoW753XJlqQ2uYtlAm6Bbd9h0B0RYChH/BbM7AHoDc7TtY4UiJL3Au81448A73zzf3IBcA+YJ1gZgOOdJNP4C4iuPCoAJHu138ejL/u2GZOm1uPAfIric0Q2p4kUCnEmW1gH2G5580uac23NSS+pcZQzNBun0b19vzTRJKD2ospZPY4dmnZKahOSEs0AIZl0y2DDO3Bp/01c6vfqjlFAxxcr5zygdnHGISFPE4Cd/yhEDN4xuiKvl7hcyJvbEe0NLXl7gOcQ=='
//   : 'AXlg57CBJOXrESs1tz4b0ZoOakxsK4wIxFzPcW5uUVsIcXQO6VkajSt7LFwSZvxuyjWjweNoMN4+FqNk5G2Dx1hxsfoPV0hSsGpx3i44GDL/Ln9mwg1yzyUcxhv6OKjWI/06+X0OIeUh0KY+FLON0vrjOtu8nY9dd2Ds5psWUVmsjmhqmUgE1k47vGrYBKKZ8Ji9fbj7s0FNPIfvLIjSC8dljT+Y8ehpkrNqOL5OlmOGu5ssIS27VA5Ur8D5/OFMo6G0AugOtfQWXUzeKBcJmt+HgN79+rTTXYHJ99wn0jd5DRc0xKZHhIvUlVtxRWwZd5Yxntw9JdgN81oBhc4XErgOhRk/KDGd7UYRsur3JkwWGagzSQ5RgqJDT8USlclcbpfmnD42QrS4WHikx512dZmej++SI+GBzQS5EE/ih5uhUxfcXByhmxnE6VABOh8u/RFhi7ppglKbZfMwnT+ZrHVEZ88zs+UM3fobPH3alE7eqQCzCd/yQ04bOONJ91YwvXBUCic7jBinfqKcYF44c8l6HX7HsgSmJnJY1e0eEAHGXLxMj27I7doFvGVrdw3z4iryFCtQy39rvd7H5TfFjL01JOL0A+I75caEodr67eMWxc/8s43JPkrD+Jh/ZZ/8vIbc3WgWdN5g3owtx+MIXWmUcytsgO6o2oOg6s+jUkKdFcY730HQEgKtxRTbBTzTlMguZH4PwVnSJ3dT64CwbZH3GZBjXQdCKQSTkoEbyhcEDaMwwVKOOBFhAt7S23k8oYDN+zqu4tTj2LaueSpJL37McnCKJxpHDnbo9g8z';

const SCANDIT_KEY = IOS
  ? 'AdeBo6qBPpAdBX2sNCg4cmAvgC3RENFIRkS9ish/l+6YMeT0QHlzimdeEHRvYndYqn4jXVRWQHylQ4xZ9T60vWNFpanVIPIx/ADRfQBFXvanbaaiIwrmS5c2d9LYFAhkzTlOrHkbl+eUur/mnzIO8ZTx4QJp/dYRdoJDXqglanTios+EvG8Id4Nm1GI9qggruS8UmX58pPP0nLNaJOdTPdJOZyg4nuo9cTQEVWszVL2ym8N5aKf/IVM7OpqDgCgBZASOzNdyKwfY+hHjKLk3Y4pOjcnwN6oIyceFKRkIlO6Qh9SBYNe5XCXUO4NVnfrBk4spLlbwnVYLP3Rym152msazIeqKZXcpiT68FGhADe0j9d4eCSFNH+0U7wf1pi7KuFpQ2E6kOq+ZsUnsCNCW/2kt+VBvdiM0A+TqLD1EmNfP7oty0pNWaD2TShMwE3Upm48EDvLvm0JmWVsGAS99iiW7TPwOa2lPTvydrka21STjZd1Y+BLh+j42B6qWBzXubJHohvei1e+DSYHc+H5ENjohDu+MRJSichMe7V2226BjKOBnPO2byevvp0bvr3rtnfybJXkjsekczxL+iT/JD9hTxQ4Ai65/fk6I8RHjwsFjTvnUEqF5RzAIRF9qqOYplYMej3E9/jwTTSOAh+eQYoXwqoYz72GKbJA7ijy2azlYbZDa4EozgGy6z7+peVWctOcvlxL1cIQtlJXSeOh/xCFANZbndqPjtH0SW7XxP6JIVm8dNVpauFZOTd8IENFQ2NlLlrz00NPXsmSq1BJh1X8Foh2PORM1SziMZpszdrNLWvxR3G4='
  : 'AfZxJ9KBRthIKSgzszsvZw0OHeoICxgidAi/DmplVbeJU7UHW2EYs+d+QPIgF+z58QRW16RasnldFWBlyXEsMiJr6IlPYriTmguA95AhuhN0KL0BpiC2WXoAWs6jGMPgZhYBgqNPs9jdH0v8OjBMD5h4OodXld7MLfrEXxFJzGaoHO14GEPobXZmLUzx7yj+2qhhoQr3UMc5FftI1tsmhoLfXqPS2LHgZtHcTpSXXGbAjWR8N0y+bBzikI3u4AVuYE+fFhT3wWehOeaOW6W1q5H0KHRra05WEYh5rx1Izy4VIPmym6M0WvOA3eGz8vljvCLRRT3pIm+G4Ke5xK1l4BnRlOk6+3A6nv3swDcoKB5SMrmM+y8T8RKD51T54zyZmmrk1wThE9H+DQ+Cw6WJ55moKA/crx+FHPKqfC4dIx4DzBA6r+qAMhMPkAgyuMTzVJh2KmQMLRG9eAbMxYn2Rp22kc17ql5eko4cP92WmBt2CXzRsjMz4v12xSEMrP3FkK6SksWYgz+ad5sIZwbTWiv74c/mIkSRGpBuPd+7hCAy73xdolb2/27ZRehHq9qSHfO0tcHD5U2Qyz6TaIqB+42QAME8IawgMCtSeLhaSK7EMlIBh+Dj1LWNFBkLCVHGvMU1w3C6SHSlMyx7DzsebxZPWQh8LlSdpc+u/fllBabLRtdHy2gg9MPpq4E770w2Ur4NJaC+TfrhV9wmrFBTDz1+VrnEvdP7kfXgbbP4fDLkIpaDZUEZj36sC4nPyvnqyLDda/pAQhfld8WgXY3RIVKK1Cl0cgWDg0dO42cMGlkl';

const STATUS = [
  {id: 0, name: 'All'},
  {
    id: 1,
    name: 'In Funnel',
  },
  {
    id: 2,
    name: 'Pending',
  },
  {
    id: 3,
    name: 'Approval',
  },
  {
    id: 4,
    name: 'Funding',
  },
  {
    id: 5,
    name: 'Delivery',
  },
  {
    id: 6,
    name: 'AfterSale',
  },
];
const CLASSLIST = [
  {name: '1 – Base Model Vehicles', id: 1},
  {name: '2 – Mid-Tier Trims', id: 2},
  {name: '3 – Trucks & Highline', id: 3},
  {name: '4 – Hybrid & Electric', id: 4},
  {name: '5 – Super Highline $100k+', id: 5},
];
let PENDING = {
  id: 0,
  title: '',
  isDollar: false,
  value: 0,
};
const FILTERS = {
  COMMUNICATED: 'LASTCOM',
  NAME: 'Name',
  LOCATION: 'Location',
  NOTIFICATION: 'Notifications',
  PURCHASE: 'Purchase',
  SELL: 'Sell',
  CONSIGN: 'Consign',
};
const PRICELIST = [
  {
    id: 1,
    name: '12',
  },
  {
    id: 2,
    name: '24',
  },
  {
    id: 3,
    name: '36',
  },
  {
    id: 4,
    name: '48',
  },
  {
    id: 5,
    name: '60',
  },
  {
    id: 6,
    name: '72',
  },
  {
    id: 7,
    name: '84',
  },
  {
    id: 8,
    name: '96',
  },
];
const TAXRATE = [
  {
    id: 1,
    val: '5',
    name: '5%',
  },
  {
    id: 2,
    val: '13',
    name: '13%',
  },
  {
    id: 3,
    val: '15',
    name: '15%',
  },
];
const PAYMENTFREQUENCY = [
  {
    id: 12,
    name: 'Monthly',
  },
  {
    id: 26,
    name: 'Bi-Weekly',
  },
  {
    id: 52,
    name: 'Weekly',
  },
];
const EXCEMPTION = [
  {
    id: 1,
    name: 'First Nations',
  },
  {
    id: 2,
    name: 'Military ',
  },
];
const DEALTYPE = [
  {
    id: 1,
    name: 'Finance',
  },
  {
    id: 2,
    name: 'Cash',
  },
];
const LISTSELL = [
  {id: 1, name: 'In Funnel'},
  {id: 2, name: 'Pending'},
  {id: 3, name: 'Approval'},
  {id: 4, name: 'Delivery'},
  {id: 5, name: 'Funding'},
  {id: 6, name: 'Aftersales'},
];

const LISTCONSIGN = [
  {id: 1, name: 'In Funnel'},
  {id: 2, name: 'Pending'},
  {id: 3, name: 'Approval'},
  {id: 4, name: 'Listing'},
  {id: 5, name: 'Delivery'},
  {id: 6, name: 'Funding'},
  {id: 7, name: 'Aftersales'},
];
const LISTTRADE = [
  {id: 1, name: 'In Funnel'},
  {id: 2, name: 'Pending'},
  {id: 3, name: 'Approval'},
  {id: 4, name: 'Funding'},
  {id: 5, name: 'Delivery'},
  {id: 6, name: 'Aftersales'},
];
const TRADEFUNNELLIST = [
  {id: 1, name: 'shop'},
  {id: 2, name: 'trade-In'},
  {id: 3, name: 'Pick your payment & protection'},
  {id: 4, name: 'Upload Documents'},
  {id: 5, name: 'Delivery preference'},
  {id: 6, name: 'Bill of Sale'},
];
const SELLFUNNELLIST = [
  {id: 1, name: 'Payment & Delivery'},
  {id: 2, name: 'Upload Documents'},
  {id: 3, name: 'Bill Of Sale'},
];

const CONSIGNFUNNELLIST = [
  {id: 1, name: 'Payment & Delivery'},
  {id: 2, name: 'Upload Documents'},
  {id: 3, name: 'Listing Agreement'},
  {id: 4, name: 'Bill Of Sale'},
];

const ICON_SIZE = {
  xs: responsiveFontSize(0.3),
  s: responsiveFontSize(1.9),
  sm: responsiveFontSize(2.5),
  m: responsiveFontSize(3),
  l: responsiveFontSize(3.5),
  ml: responsiveFontSize(4),
  xl: responsiveFontSize(5),
  x2Large: responsiveFontSize(7),
  x3Large: responsiveFontSize(9),
  x4Large: responsiveFontSize(13),
  x5Large: responsiveFontSize(20),
  x6Large: responsiveFontSize(25),
  x7Large: responsiveFontSize(35),
  x8Large: responsiveFontSize(50),
};
const SIZE = {
  small: responsiveFontSize(2.5),
  small1: responsiveFontSize(5),
  small2: responsiveFontSize(6),

  medium: responsiveHeight(7),
  large: responsiveFontSize(3.5),
};

const Mask = {
  cellNumber: '+1 ([000]) [000] [0000]',
  driverLicenceNumber: '[A0000] [00000] [00000]',
  sin: '[000] [000] [000]',
  numeric: '[999999999]',
  date: '[00]/[00]/[0000]',
  price: '$ [999999999]',
  postalCode: '[A0A0A0]',
  provisnalLicenceNumber: '[0000000]',
  percentage: '[0] %',
};

const FONT_SIZE = {
  xxSmall: responsiveFontSize(1),
  extraSmall: responsiveFontSize(1.3),
  ms: responsiveFontSize(1.4),
  ls: responsiveFontSize(1.5),
  small: responsiveFontSize(1.6),
  medium: responsiveFontSize(1.77), //12,13

  large: responsiveFontSize(2), //14
  x1Large: responsiveFontSize(2.3),
  x2Large: responsiveFontSize(2.519),
  x3Large: responsiveFontSize(2.9), //24
  x4Large: responsiveFontSize(3),
  x5Large: responsiveFontSize(3.5),
  x6Large: responsiveFontSize(4),
  x7Large: responsiveFontSize(4.5),
  x8Large: responsiveFontSize(5),
  x9Large: responsiveFontSize(6),
};

const MONTHS = [
  {id: 0, name: '0'},
  {id: 1, name: '1'},
  {id: 2, name: '2'},
  {id: 3, name: '3'},
  {id: 4, name: '4'},
  {id: 5, name: '5'},
  {id: 6, name: '6'},
  {id: 7, name: '7'},
  {id: 8, name: '8'},
  {id: 9, name: '9'},
  {id: 10, name: '10'},
  {id: 11, name: '11'},
];
const YEARS = [
  {id: 0, name: '0'},
  {id: 1, name: '1'},
  {id: 2, name: '2'},
  {id: 3, name: '3'},
  {id: 4, name: '4'},
  {id: 5, name: '5'},
];
const RentSplitList = [
  {name: 'Paid Fully', value: 1},
  {name: 'Split 1/2', value: 2},
  {name: 'Split 1/3', value: 3},
  {name: 'Split 1/4', value: 4},
];
const EmploymentType = [
  {name: 'At Home', value: 1},
  {name: 'Executive', value: 2},
  {name: 'Labourer', value: 3},
  {name: 'Management', value: 4},
  {name: 'Office Staff', value: 5},
  {name: 'Other', value: 6},
  {name: 'Production', value: 7},
  {name: 'Professional', value: 8},
  {name: 'Retired', value: 9},
  {name: 'Sales', value: 10},
  {name: 'Self-Employed', value: 11},
  {name: 'Service', value: 12},
  {name: 'Student', value: 13},
  {name: 'Trades', value: 14},
  {name: 'Unemployed', value: 15},
];
const VEHICLE_FIELDS = {
  year: 'year',
  makeId: 'makeId',
  modelId: 'modelId',
  trimId: 'trimId',
  trimName: 'trimName',
  subTrimId: 'subTrimId',
  subTrimName: 'subTrimName',
  milage: 'milage',
  milageUnit: 'milageUnit',
  displacement: 'displacement',
  cylinders: 'cylinders',
  doors: 'doors',
  passengers: 'passengers',
  fuelType: 'fuelType',
  bodyType: 'bodyType',
  driveType: 'driveType',
  transmissionType: 'transmissionType',
  exteriorColor: 'exteriorColor',
  interiorColor: 'interiorColor',
  applicationTireDetail: 'applicationTireDetail',
  declarations: 'declarations',
  tireCondition: 'tireCondition',

  isCarFaxClaim: 'isCarFaxClaim',
  isAttachCarFaxReport: 'isAttachCarFaxReport',
  vehicleStory: 'vehicleStory',
  carFaxClaimAmount: 'carFaxClaimAmount',
  overlayVehicleCondition: 'overlayVehicleCondition',
  tech: 'tech',
  safety: 'safety',
  entertainment: 'entertainment',
  comfort: 'comfort',
  utility: 'utility',
  paymentFrequency: 'paymentFrequency',
  financeRate: 'financeRate',
  makeName: 'MakeName',
  modalName: 'ModalName',
};

const TestDriveFieds = {
  preferredDate: 'preferredDate',
  preferredTime: 'preferredTime',
  firstAlternateDate: 'firstAlternateDate',
  firstAlternateTime: 'firstAlternateTime',
  secoundAlternateDate: 'secoundAlternateDate',
  secoundAlternateTime: 'secoundAlternateTime',
};
const pipeLineField = {
  Exemption: 'Exemption',
  GST: 'GST',
  PST: 'PST',
  DealType: 'DealType',
  Term: 'Term',
  Frequency: 'Frequency',
};

const Flow_Type = {
  editVehice: 'editVehicle',
  valutaion: 'valuation',
  pipeLine: 'pipeLine',
  inprocess: 'inprocess',
  checkList: 'checkList',
  deliveryCheckList: 'Delivery',
  pickUpCheckList: 'Pick UP',
  tradeCheckList: 'Trade',
  imperfections: 'imperfections',
  funnel: 'sellConsignFunnel',
};

const CameraModalType = {
  damage: 'Damege',
  simpleImage: 'SimpleImage',
  documents: 'Documents',
  chat: 'Chat',
};
const UploadImagePlaceHolderSize = responsiveFontSize(9.5);
const GarageVehicleChangerSize = responsiveWidth(80);

const PIPELINE: any = {
  VENDDOR: 'VENDDOR',
  VENDEETAB: 'VENDEE-TAB',
  VENDEEPOOLTAB: 'VENDEE-POOL-TAB',
  VENDORTAB: 'VENDOR-TAB',
  MEMBERTAB: 'MEMBER-TAB',
  MUVERTAB: 'MUVER-TAB',
  MUVER: 'MUVER',
  MEMBERDEALS: 'MEMBER DEALS',
  VENDDORDEALS: 'VENDDOR DEALS',
  ALLVENDDEDEALS: 'ALL VENDDE DEALS',
};
const MODIFICATIONTYPES = {
  isPickupScheduled: 'IsPickupScheduled',
  isOnRouteToInspection: 'IsOnRouteToInspection',
  isDelivered: 'IsDelivered',
  isVehicleAsDescribed: 'IsVehicleAsDescribed',
  isBankDetailsConfirmed: 'IsBankDetailsConfirmed',
  isPaymentSentReceived: 'IsPaymentSentReceived',
  isCashFunnded: 'IsCashFunnded',
  isDayCallback: 'isDayCallback',
  isWeekCallback: 'isWeekCallback',
  isMonthCallback: 'isMonthCallback',
  LISTCAR: 'LIST-CAR',
  RESUBMITMEMBER: 'RESUBMIT-MEMBER',
  FUNNELADD: 'FUNNEL-ADD',
  MUVERUPDATE: 'MUVER-UPDATE',
  MUVOLOGISTUPDATE: 'MUVOLOGIST-UPDATE',
  MUVERINPROCESSUPDATE: 'MUVER-INPROCESS-UPDATE',
  MUVERINPROCESSMODIFIED: 'MUVER-INPROCESS-MODIFIED',
  UPDATEDELIVERYDETAILS: 'UPDATE-DELIVERY-DETAILS',
  MUVOLOGISTAPPROVED: 'MUVOLOGIST-APPROVED',
  MUVOLOGISTREJECT: 'MUVOLOGIST-REJECT',
  REVALUE: 'RE-VALUATE-GARAGE',
};

const UserRole = {
  member: 1,
  venddor: 2,
  venddealler: 3,
};

const FunnelTypes = {
  Purchase: 1, //MP purchase, trade/purchase
  Sell: 2,
  Consign: 3,
  Trade: 4, //Garage T/P
};
const PipeLineType = {
  InProcess: 'inprocess',
  Garage: 'garage',
};
const PaymentFrequencyList = [
  {
    id: 0,
    name: 'Monthly',
  },
  {
    id: 1,
    name: 'Weekly',
  },
  {
    id: 2,
    name: 'Bi-Weekly',
  },
];
const FinanceRateList = [
  {
    id: 0,
    name: '9.99',
  },
  {
    id: 1,
    name: '7.99',
  },
  {
    id: 2,
    name: '6.99',
  },
  {
    id: 3,
    name: '4.99',
  },
];
const ColorPalette = [
  {
    id: 0,
    name: 'BLACK',
    code: '#000000',
    checked: false,
  },
  {
    id: 1,
    name: 'WHITE',
    code: Colors.white,
    checked: false,
  },
  {
    id: 2,
    name: 'SILVER',
    code: '#C4C4C4',
    checked: false,
  },
  {
    id: 3,
    name: 'GRAY',
    code: '#525252',
    checked: false,
  },

  {
    id: 4,
    name: 'RED',
    code: '#C32424',
    checked: false,
  },
  {
    id: 5,
    name: 'GREEN',
    code: '#226F2E',
    checked: false,
  },
  {
    id: 6,
    name: 'YELLOW',
    code: '#FFF858',
    checked: false,
  },
  {
    id: 7,
    name: 'TEAL',
    code: '#7BFDFD',
    checked: false,
  },

  {
    id: 8,
    name: 'BLUE',
    code: '#5C68FF',
    checked: false,
  },
  {
    id: 9,
    name: 'BEIGE',
    code: '#FCDCA0',
    checked: false,
  },
  {
    id: 10,
    name: 'PURPLE',
    code: '#9149BE',
    checked: false,
  },
  {
    id: 11,
    name: 'GOLD',
    code: '#B58834',
    checked: false,
  },

  {
    id: 12,
    name: 'BROWN',
    code: '#65472D',
    checked: false,
  },
  {
    id: 13,
    name: 'ORANGE',
    code: '#FFB834',
    checked: false,
  },
  {
    id: 14,
    name: 'BURGANDY',
    code: '#641033',
    checked: false,
  },
];
const STEPS = {
  one: 'one',
  two: 'two',
  three: 'three',
  four: 'four',
  five: 'five',
  six: 'six',
  seven: 'seven',
};
const Standards = {
  price: 10,
  milage: 7,
  perDayMilage: 8,
};

const listingAggrementList = (
  muverName?: any,
  deliveryDate?: any,
  deliveryMonth?: any,
  vehicleData?: any,
  preSelected?: any
) => [
  {
    id: 0,
    title: 'Terms of Listing',
    initialShow: preSelected || false,
    description: `The Seller hereby grants Vendde to be the authorized sales representative of their Asset, for the period of 30 days starting on the date listed above, and ending at 12:00 PM on the ${deliveryDate} day of ${deliveryMonth}, in future referred to as the Listing Period. During the Listing Period, Vendde will have the Exclusive Right to Sell the Asset owned by the Seller, as described ${vehicleData} `,
  },
  {
    id: 1,
    title: 'Successful Completion',
    initialShow: preSelected || false,
    description: `Successful completion of the sale will come once the Company has fully executed the Bill of Sale contract and returned a copy to the Seller. At that point, upon successful completion of the sale of the asset, the Company agrees to pay the Seller (or the lending institution with an active lien) within 7 business days.\n\nIn order to obtain Clean Title to the Asset, in the case where the Seller has an active loan with a lending institution, the Company will pay the loan in full, within 7 business days,  by using the net proceeds of the sale in conjunction with the Seller’s agreed upon shortfall payment should the loan exceed the allocated proceeds.The amounts payable to the Company from the Seller shall be due upon full execution of sale documents. In the event of a shortfall of the amount owing on the asset and the valuation payable to the Seller, the Seller warrants to allow a bank withdrawal in the amount of the shortfall, including all banking fees to complete the transaction. In the event of a surplus due back to the Seller, (valuation exceeds cumulative amount of liens) the Company will net all proceeds with all lien holders, if applicable, and the balance owing will be directly deposited to the Sellers account within 7 business days. If within the Listing Period, or any extension of the Listing Period, the Asset is withdrawn from sale or made unmarketable by a voluntary act of Seller, without the written consent of the Company; or if the sale is prevented by default of the Seller, the cancellation fee of $1 shall be immediately due and payable to the Company.`,
  },
  {
    id: 2,
    title: 'Seller Disclosures',
    initialShow: preSelected || false,
    description: `The Seller warrants to the Company that the individuals or entity listed above as the “Seller” represents the record owners of the Asset(s). The Seller warrants that it has marketable title and an established right to sell the Asset. The Seller agrees to execute the necessary documents of conveyance. The Seller agrees to furnish Vendde with good and marketable title, and to pay at Settlement, for a standard title transfer.  The Seller agrees to fully inform the ${muverName} regarding the Seller’s knowledge of the condition of the Asset including damage and mileage. Upon signing of this Listing Agreement, the Seller agrees and attests to the accuracy of the information included in the pictures, the declarations and disclosure provided to Vendde Corp including mileage and damage updates. The Seller agrees to indemnify and hold harmless the Seller’s Venddor and the Company against any claims that may arise from the Seller providing incorrect or inaccurate information regarding the Asset and will cover all Vendde Corp. incurred costs, including but not limited to, transportation costs (including fuel), marketing and listing costs, interest incurred and all other quantifiable costs as it pertains to its good faith dealing.`,
  },
  {
    id: 3,
    title: 'AGENCY RELATIONSHIP',
    initialShow: preSelected || false,
    description: `By signing this Listing Agreement, the Seller designates the ${muverName} and the Vendde Corp., as agents for the Seller to list and sell the Seller’s Asset. The Seller authorizes the Seller’s Venddor or Vendde Corp. to appoint another Venddor in the Company to also represent the Seller in the event the Seller’s Venddor will be unavailable to service the transaction. As for the Venddor, they have fiduciary duties to the Seller that include loyalty, full disclosure, confidentiality, and reasonable care. The Seller understands, however, that the Seller’s Venddor may now, or in the future, be a Venddor for a buyer who may wish to negotiate a purchase of the Asset.`,
  },
  {
    id: 4,
    title: 'PROFESSIONAL ADVICE',
    initialShow: preSelected || false,
    description:
      'The Company and the Seller’s Venddor are trained in the marketing of automotive, marine, powersports and leisure assets. Neither the Company nor its agents are trained or licensed to provide the Seller or any prospective buyer with legal or tax advice, or with technical advice regarding the physical condition of these Assets beyond the Condition Reports and Damage Declarations that are readily available. ',
  },
  {
    id: 5,
    title: 'ENTIRE AGREEMENT',
    initialShow: preSelected || false,
    description:
      'This Listing Agreement, including the Seller’s Asset Valuation Tool Condition Data and Disclosures Form and the Bill of Sale to follow, contain the entire agreement between the parties relating to the subject matter of this Listing Agreement. It is agreed that once the Bill of Sale has been executed by the Seller, this Listing Agreement may not be modified or amended except in writing signed by the parties hereto.	',
  },
];

const BillOfSaleList = (role, type, preSelected, orderDetail) => {
  return type === 'Consign'
    ? [
        {
          id: 0,
          initialShow: preSelected || false,
          description: `I, Tyler French, the ${role}, agree to sell the following vehicle to Vendde, the Dealer, on the terms set out in this agreement.`,
        },
        {
          id: 1,
          initialShow: preSelected || false,
          description:
            'I have received the EXCLUSIVE RIGHT TO SELL - LISTING AGREEMENT & AGENCY DISCLOSURE, and have agreed to its terms as reviewed on the previous page.',
        },
        {
          id: 2,
          initialShow: preSelected || false,
          description:
            'I attest the Description of Assets to be accurate, as listed above, and the vehicle to be ready for pick up should it be sold. ',
        },
        {
          id: 3,
          initialShow: preSelected || false,
          description:
            'I understand this listing is risk free and free of charge.',
        },
        // {
        //   id: 4,
        //   initialShow: preSelected || false,
        //   description:
        //     'Sale is final. I have reviewed the entire contract as seen above, including all previously attached statements before fully signing. This contract is binding once you have signed it, unless Vendde has failed to comply with certain legal obligations. No other promises or terms have been made to me.',
        // },
      ]
    : type === 'Trade'
    ? [
        {
          id: 0,
          initialShow: preSelected || false,
          description: `I, Tyler French, the ${role}, agree to sell the following vehicle to Vendde, the Dealer, on the terms set out in this agreement.`,
        },
        {
          id: 1,
          initialShow: preSelected || false,
          description: 'I attest my trade is as described above.',
        },
        {
          id: 2,
          initialShow: preSelected || false,
          description: `I have received and reviewed the vehicle information required under the `,
          linkText: 'Motor Vehicle Dealers Act, 2002.',
          externalLink: External_Links?.motorVehicleDealerAct,
        },
        {
          id: 3,
          initialShow: preSelected || false,
          description:
            'All products & fees as seen above have been explained, including the fully refundable ',
          linkText: '10-Day Test Drive',
          externalLink: External_Links?.tenDaysTestDrive,
        },
        {
          id: 4,
          initialShow: preSelected || false,
          description:
            'The Vendde receives a fee from the institution that is providing my financing.',
        },
        {
          id: 5,
          initialShow: preSelected || false,
          description: 'The vehicle was sold with a',
          linkText: ' 90-Day/3,000km warranty',
          externalLink: External_Links?.ninetyNineDayWarranty,
        },
        {
          id: 6,
          initialShow: preSelected || false,
          description:
            'Sale is final. I have reviewed the entire contract as seen above, including all previously attached statements before fully signing. This contract is binding once you have signed it, unless Vendde has failed to comply with certain legal obligations. No other promises or terms have been made to me.',
        },
      ]
    : type === 'Purchase'
    ? [
        {
          id: 0,
          initialShow: preSelected || false,
          description: `I, Tyler French, the ${role}, agree to purchase the following vehicle from Vendde, the Dealer, on the terms set out in this agreement.`,
        },
        // {
        //   id: 0.5,
        //   hideInit: true,
        //   description: ` I attest my trade is as described.`,
        // },

        {
          id: 1,
          initialShow: preSelected || false,
          description:
            'I have received and reviewed the vehicle information required under the',
          linkText: ' Motor Vehicle Dealers Act, 2002.',
          externalLink: External_Links?.motorVehicleDealerAct,
        },
        {
          id: 2,
          initialShow: preSelected || false,
          description: 'All products & fees as seen above have been explained',
          linkText: '10-Day Test Drive',
          externalLink: External_Links?.tenDaysTestDrive,
        },
        orderDetail?.paymentType === 1 && {
          id: 3,
          initialShow: preSelected || false,
          description:
            'The dealership receives a fee from the institution that is providing my financing.',
          linkText: '',
        },

        {
          id: 4,
          initialShow: preSelected || false,
          description: 'The vehicle was sold with a',
          linkText: ' 90-Day/3,000km warranty',
          externalLink: External_Links?.ninetyNineDayWarranty,
        },
        {
          id: 5,
          initialShow: preSelected || false,
          description:
            'Sale is final. I have reviewed the entire contract as seen above, including all previously attached statements before fully signing(as seen above). This contract is binding once you have signed it, unless Vendde has failed to comply with certain legal obligations. No other promises or terms have been made to me.',
        },
      ]
    : [
        {
          id: 0,
          initialShow: preSelected || false,
          description: `I, Tyler French, the ${role}, agree to sell the following vehicle to Vendde, the Dealer, on the terms set out in this agreement.`,
        },
        // {
        //   id: 1,
        //  initialShow: preSelected || false,
        //   description:
        //     'I have received and reviewed the EXCLUSIVE RIGHT TO SELL - LISTING AGREEMENT & AGENCY DISCLOSURE, and have agreed to its terms. ',
        // },
        {
          id: 1,
          initialShow: preSelected || false,
          description:
            'I attest the Description of Assets to be accurate, as listed above, and the vehicle to be ready for pick up should it be sold. ',
        },
        // {
        //   id: 3,
        //  initialShow: preSelected || false,
        //   description: 'All listing processes & fees have been explained to me. ',
        // },
        {
          id: 2,
          initialShow: preSelected || false,
          description:
            'Sale is final. I have reviewed the entire contract as seen above, including all previously attached statements before fully signing. This contract is binding once you have signed it, unless Vendde has failed to comply with certain legal obligations. No other promises or terms have been made to me.',
        },
      ];
};
const Documents_List = (type, isFullyPaid = false) => [
  {
    placeHolder: Images.document4,
    title: 'Copy of Ownership',
    sliderText: 'Capture ownership',
    heading: 'Capture ownership',
    imageType: 2,
    image: null,
    garageId: 0,
    isMandatory: [
      Flow_Type.pipeLine,
      Flow_Type.inprocess,
      Flow_Type.funnel,
    ].includes(type)
      ? true
      : false,
  },
  {
    placeHolder: Images.document3,
    title: 'Proof of Insurance',
    sliderText: 'Capture Proof of Insurance',
    heading: 'Capture Proof of Insurance',
    imageType: 3,
    image: null,
    garageId: 0,
    isMandatory: false,
  },

  {
    placeHolder: Images.document5,
    title: 'Lien Payout',
    sliderText: 'Capture Lien Payout',
    heading: 'Capture Lien Payout',
    imageType: 4,
    image: null,
    garageId: 0,
    isMandatory: false,
    notApplicable: isFullyPaid,
  },
];

const Driver_Licence_List = [
  {
    placeHolder: Images.Driving_License,
    title: '*Driver’s Licence',
    sliderText: 'Capture Driver’s Licence',
    heading: 'Capture front of license',
    image: null,
    imageType: 1,
    backUpload: true,
  },
  {
    placeHolder: Images.document2,
    title: '*Driver’s Licence',
    sliderText: 'Capture Driver’s Licence',
    heading: 'Capture Back of license',
    image: null,
    imageType: 6,
    backUpload: true,
    hide: true,
  },
];

const ShakeBug = {
  clientId: 'nHnCaXQqA6VuQSg8tMaWoA6TqyR8dKVbjQfWBV1T',
  clientSecret: 'KpU1HlGj5pWQuqPWrMptwL0PsUtpMT2vEbIRWeY9A1NV8ZXzSWXTvFd',
};

const PickUpAttributesList = [
  {
    id: 0,
    attributeName: 'attribute01',
    name: 'Vehicle comes with a valid safety',
    checked: false,
  },
  {
    id: 1,
    attributeName: 'attribute02',
    name: 'License plates removed',
    checked: false,
  },
  {
    id: 2,
    attributeName: 'attribute03',
    name: 'Second set of keys taken (optional)',
    checked: false,
  },
  {
    id: 3,
    attributeName: 'attribute04',
    name: 'Second set of tires taken (optional)',
    checked: false,
  },
  {
    id: 4,
    attributeName: 'attribute05',
    name: 'Lien release received in platform and confirmed to be current',
    checked: false,
  },
  {
    id: 5,
    attributeName: 'attribute06',
    name: 'Promised accessories taken (highlight in notes)',
    checked: false,
  },
  {
    id: 6,
    attributeName: 'attribute07',
    name: 'Ownership signed and taken',
    checked: false,
  },
];

const DeliveryAttributesList = [
  {
    id: 0,
    attributeName: 'attribute01',
    name: 'Vehicle has been cleaned to Vendde standards',
    checked: false,
  },
  {
    id: 1,
    attributeName: 'attribute02',
    name: 'All dents and scratches have been fixed to the Members expectation',
    checked: false,
  },
  {
    id: 2,
    attributeName: 'attribute03',
    name: 'Vendde merch present on the vehicle (ie. plate brackets, stickers, fresheners, etc) ',
    checked: false,
  },
  {
    id: 3,
    attributeName: 'attribute04',
    name: 'All digital paperwork explained and understood',
    checked: false,
  },
  {
    id: 4,
    attributeName: 'attribute05',
    name: 'Proof of Insurance copy up to date, photoed and uploaded to platform ',
    checked: false,
  },
  {
    id: 5,
    attributeName: 'attribute06',
    name: 'Confirm that no verbal promises have been made beyond this agreement. ',
    checked: false,
  },
  {
    id: 6,
    attributeName: 'attribute07',
    name: 'Consent to use the member likeness on social media',
    checked: false,
  },

  {
    id: 7,
    attributeName: 'attribute07',
    name: '90 day / 3000km warranty signed and all other brand promises explained and initialed ',
    checked: false,
  },
];

const SettingCardList = [
  {
    title: 'Account Information',
    details: 'Edit your email, password, home address, signature, and more.',
    screen: ROUTE.PERSONALDETAILSCREEN,
  },
  {
    title: 'Notifications',
    details: 'Update your preferences to only receive the news you want.',
    screen: ROUTE.NOTIFICATIONSETTINGSCREEN,
  },
  // {
  //   title: 'Connected Accounts',
  //   details:
  //     'Connect 3rd party applications to maximize your VENDDE experience.',
  //   screen: ROUTE.CONNECTEDACCOUNTSCREEN,
  // },
  {
    title: 'Pre-Qualification',
    details:
      'Pre-qualify in a few simple steps for financing before your purchase.',
    screen: ROUTE.PREQUALIFICATIONSCREEN,
    alsoStack: true,
  },
  {
    title: 'Lifestyle Quiz',
    details: 'Take or retake our personality quiz.',
    screen: ROUTE.LifeStyleQuizFirstStep,
    from: 'Settings',
    stack: true,
  },
  {
    title: 'Account Content',
    details: 'Remove content from your account.',
    screen: ROUTE.ACCOUNTCONTENTSCREEN,
  },
];

const paymentMethod = {
  connectPayment: `In order to transfer payment, we ask you to please connect your bank account with Flinks. We will only initiate the transfer once you have allowed us to complete the transaction`,
  TradePurchase: `Please let us know how you would like to receive your new vehicle.`,
};

const FunnelsBillOfSaleEnum = {
  mainText: `Please review the details of your order. Once submitted, your Venddor help coordinate any remaining details.`,
};

const ModalScreenOptions: any = {
  // presentation: 'fullScreenModal',
  animation: 'slide_from_bottom',
};

const NotificationConfig = (remoteMessage) => {
  return {
    /* Android Only Properties */
    channelId: 'channel-id', // (required) channelId, if the channel doesn't exist, notification will not trigger.
    ticker: 'My Notification Ticker', // (optional)
    showWhen: true, // (optional) default: true
    autoCancel: true, // (optional) default: true
    largeIcon: 'ic_launcher', // (optional) default: "ic_launcher". Use "" for no large icon.
    largeIconUrl: remoteMessage?.notification?.android?.imageUrl, // (optional) default: undefined
    //smallIcon: 'ic_notification', // (optional) default: "ic_notification" with fallback for "ic_launcher". Use "" for default small icon.
    // bigText:
    //   'My big text that will be shown when notification is expanded. Styling can be done using HTML tags(see android docs for details)', // (optional) default: "message" prop
    // subText: 'This is a subText', // (optional) default: none
    bigPictureUrl: remoteMessage?.notification?.android?.imageUrl, // (optional) default: undefined
    bigLargeIcon: 'ic_launcher', // (optional) default: undefined
    bigLargeIconUrl: remoteMessage?.notification?.android?.imageUrl, // (optional) default: undefined
    color: Colors.primaryButton, // (optional) default: system default
    vibrate: true, // (optional) default: true
    vibration: 300, // vibration length in milliseconds, ignored if vibrate=false, default: 1000
    tag: 'some_tag', // (optional) add tag to message
    group: 'group', // (optional) add group to message
    groupSummary: false, // (optional) set this notification to be the group summary for a group of notifications, default: false
    ongoing: false, // (optional) set whether this is an "ongoing" notification
    priority: 'high', // (optional) set notification priority, default: high
    visibility: 'private', // (optional) set notification visibility, default: private
    ignoreInForeground: false, // (optional) if true, the notification will not be visible when the app is in the foreground (useful for parity with how iOS notifications appear). should be used in combine with `com.dieam.reactnativepushnotification.notification_foreground` setting
    shortcutId: 'shortcut-id', // (optional) If this notification is duplicative of a Launcher shortcut, sets the id of the shortcut, in case the Launcher wants to hide the shortcut, default undefined
    onlyAlertOnce: false, // (optional) alert will open only once with sound and notify, default: false

    when: null, // (optional) Add a timestamp (Unix timestamp value in milliseconds) pertaining to the notification (usually the time the event occurred). For apps targeting Build.VERSION_CODES.N and above, this time is not shown anymore by default and must be opted into by using `showWhen`, default: null.
    usesChronometer: false, // (optional) Show the `when` field as a stopwatch. Instead of presenting `when` as a timestamp, the notification will show an automatically updating display of the minutes and seconds since when. Useful when showing an elapsed time (like an ongoing phone call), default: false.
    timeoutAfter: null, // (optional) Specifies a duration in milliseconds after which this notification should be canceled, if it is not already canceled, default: null

    messageId: remoteMessage?.messageId, // (optional) added as `message_id` to intent extras so opening push notification can find data stored by @react-native-firebase/messaging module.

    //        actions: ['Yes', 'No'], // (Android only) See the doc for notification actions to know more
    invokeApp: true, // (optional) This enable click on actions to bring back the application to foreground or stay in background, default: true

    /* iOS only properties */
    category: '', // (optional) default: empty string
    subtitle:
      remoteMessage?.notification?.body || remoteMessage?.data?.twi_body, // (optional) smaller title below notification title

    /* iOS and Android properties */
    id: 0, // (optional) Valid unique 32 bit integer specified as string. default: Autogenerated Unique ID
    title: remoteMessage?.notification?.title, // (optional)
    message: remoteMessage?.notification?.body || remoteMessage?.data?.twi_body, // (required)
    picture: remoteMessage?.notification?.android?.imageUrl, // (optional) Display an piimageture with the notification, alias of `bigPictureUrl` for Android. default: undefined
    userInfo: {}, // (optional) default: {} (using null throws a JSON value '<null>' error)
    playSound: true, // (optional) default: true
    soundName: 'default', // (optional) Sound to play when the notification is shown. Value of 'default' plays the default sound. It can be set to a custom sound such as 'android.resource://com.xyz/raw/my_sound'. It will look for the 'my_sound' audio file in 'res/raw' directory and play it. default: 'default' (default sound is played)
    number: 10, // (optional) Valid 32 bit integer specified as string. default: none (Cannot be zero)
    repeatType: 'day', // (optional) Repeating interval. Check 'Repeating Notifications' section for more info.
  };
};

const ImagePlaceHolder = {
  placeHolderUser:
    'https://venddeappbucket.s3.amazonaws.com/userPlaceholder.png',
  //'https://www.pngfind.com/pngs/m/610-6104451_image-placeholder-png-user-profile-placeholder-image-png.png',

  placeHoldersimple:
    'https://venddeappbucket.s3.amazonaws.com/placeholderSimple.png',

  placeHolderVehicle:
    'https://venddeappbucket.s3.amazonaws.com/vehiclePlaceholder.png',
};

const Text_Input_Titles = {
  firstName: 'First Name',
  middleName: 'Middle Name',
  lastName: 'Last Name',
  suffix: 'Suffix',
  email: 'Email',
  primaryNumber: 'Primary Phone Number',
  dateOfBirth: 'Date of Birth',
  occupation: 'Occupation',
  SIN: 'Social Insurance Number',
  driverLicense: 'Driver’s License Number',
  firstCar: 'First car',
  currentCar: 'Current car',
  dreamCar: 'Dream car',
  provincialLicenseNumber: 'Provincial License Number',

  currentPassword: 'Current Password',
  newPassword: 'New Password',
  confirmNewPassword: 'Confirm New Password',

  homeCity: 'Home City',
  city: 'City',
  postalCode: 'Postal Code',
  homeProvince: 'Home Province',
  phoneNumber: 'Phone Number',
  password: 'Password',
  message: 'Type a message...',
  searchMember: 'Search name or location',
  review: 'Enter Review here...',
  streetAddress: 'Street Address',
  unitNo: 'Unit # ',
  language: 'Language',
  currentEmployer: 'Current Employer',
  workplaceAddress: 'Workplace Address',
  cellNumber: 'Cell Number',
  optional: ' (Optional)',
};

const PlaceHolders = {
  firstName: 'First Name',
  middleName: 'Middle Name',
  lastName: 'Last Name',
  email: 'Email',
  primaryNumber: 'Primary Number',
  homeCity: 'Home City',
  city: 'City',
  postalCode: 'Postal Code',
  homeProvince: 'Home Province',
  phoneNumber: 'Phone Number',
  password: 'Password',
  message: 'Type a message...',

  review: 'Enter Review here...',
  streetAddress: 'Street Address',
  unitNo: 'Unit # ',
  language: 'Language',
  currentEmployer: 'Current Employer',
  workplaceAddress: 'Workplace Address',
  cellNumber: 'Cell Number',
  firstCar: '1996 Pontiac Grand Am',
  currentCar: '2015 Lincoln MKZ',
  dreamCar: '1992 Ferrari F40',
  sin: 'Social Insurance Number',
  provincialLicenseNumber: 'Provincial License Number',
  suffix: 'Suffix',
  occupation: 'Occupation',
  driverLicense: 'Driver’s License Number',
  currentPassword: 'Current Password',
  newPassword: 'New Password',
  confirmNewPassword: 'Confirm New Password',

  searchMember: 'Search by name or location',
  searchVehicle: 'Search makes or models',
};
const PipeLineFilterList = [
  {
    id: 0,
    title: 'LAST COMMUNICATED',
    checked: false,
    Icon: Communicated,
    value: FILTERS.COMMUNICATED,
  },
  {
    id: 1,
    title: 'NAME',
    checked: false,
    Icon: Names,
    value: FILTERS.NAME,
  },
  {
    id: 2,
    title: 'LOCATION',
    checked: false,
    Icon: Locations,
    value: FILTERS.LOCATION,
  },
  {
    id: 3,
    title: 'NOTIFICATIONS',
    checked: false,
    Icon: Notifications,
    value: FILTERS.NOTIFICATION,
  },
  {
    id: 4,
    title: 'PURCHASE',
    checked: false,
    Icon: Purchase,
    value: FILTERS.PURCHASE,
    funnelId: 1,
  },
  {
    id: 5,
    title: 'SELL',
    checked: false,
    Icon: Sell,
    value: FILTERS.SELL,
    funnelId: 2,
  },
  {
    id: 6,
    title: 'CONSIGN',
    checked: false,
    Icon: MarketPlaceIcon,
    value: FILTERS.CONSIGN,
    funnelId: 3,
  },
];
const PipeLineFilterListSteps = [
  {
    id: 0,
    title: 'ALL',
    checked: false,
    Icon: Communicated,
    value: FILTERS.COMMUNICATED,
  },
  {
    id: 1,
    title: 'IN FUNNEL',
    checked: false,
    Icon: Names,
    value: FILTERS.NAME,
  },
  {
    id: 2,
    title: 'PENDING',
    checked: false,
    Icon: Locations,
    value: FILTERS.LOCATION,
  },
  {
    id: 3,
    title: 'APPROVAL',
    checked: false,
    Icon: Notifications,
    value: FILTERS.NOTIFICATION,
  },
  {
    id: 4,
    title: 'FUNDING',
    checked: false,
    Icon: Purchase,
    value: FILTERS.PURCHASE,
    funnelId: 1,
  },
  {
    id: 5,
    title: 'DELIVERY',
    checked: false,
    Icon: Sell,
    value: FILTERS.SELL,
    funnelId: 2,
  },
  {
    id: 6,
    title: 'AFTERSALES',
    checked: false,
    Icon: MarketPlaceIcon,
    value: FILTERS.CONSIGN,
    funnelId: 3,
  },
];
const VenddeAgency = {
  userId: 1,
  firstName: 'Vendde',
  lastName: ' ',
  email: 'sa@vendde.ca',
  imageUrl: Images.logo,
  type: 'valuation',
  lastMessage: 'Need help? Ask us.',
};

const Assurances_Type = {
  multiPointInspection: '150 Point inspection',
  warranty: '90 day/3000km warranty',
  testDrive: '10 day test drive',
  venddeVerified: 'Vendde Verified',
  venddeCertified: 'Vendde Certified',
  TenDaysTestDrive: 'Ten days test drive',
  NintyDayWarranty: 'Ninty day/3000km warranty',
};

const toolTipTypes = {
  estimatedPaymentMarketPlace: 'Estimated Payment MP',
  aboveAverage: 'Above Average',
  costOfDelivery: 'Cost Of Delivery',
  APR: 'APR MarketPlace',
};

const DocumentsToolTypes = {
  driverLicense: 'driverLicense',
  copyOfOwnerShip: 'copyOfOwnerShip',
  proofOfInsurance: 'proofOfInsurance',
  lienPayout: 'lienPayout',
};

const tradePurchaseInterest = {
  detail: `*Interest based on your Equifax credit snapshot.If you feel this is inaccurate, you can update your information by clicking the Equifax logo on your profile.`,
};

const DummyBase64URl = [
  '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',
];

const dummyImageUrl =
  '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';
const onQuizLifeStyle = {
  text: `Based on the scenario that best describes your circumstance, we will suggest a partner Venddor that we believe to be the best match for you.

Your responses will be used by your Venddor to customize your automotive experience.`,
};
const onQuizLifeStyleStart = {
  text: `How important it is for you to have the physical presence of a local Venddor when buying or selling on Vendde? (1 is low, 5 is high)`,
};
// const APIURL = {
//   baseUrl: 'http://api.vendde.ca',
//   local: 'http://192.168.1.102:45472',
//   prod: 'https://prod-api.vendde.com/mobile_app',
//   // oldProd: 'http://mobile.prod.vendde.ca',
//   myPC: IOS ? 'http://localhost:5001' : 'http://10.0.2.2:8081',
//   cloud: 'https://api-bj4.conveyor.cloud',
//   hamzaLocal: 'http://192.168.18.32:45456',
//   // staginApi: 'https://staging-api.vendde.io/mobile_app',
//   staginApi: 'https://staging-api.vendde.com/mobile_app',
// };

// let makeQCBuild = __DEV__ || true;
// const BASEURL = makeQCBuild ? APIURL.staginApi : APIURL.prod;
// //makeQCBuild ? APIURL.staginApi : APIURL.prod;

export {
  toolTipTypes,
  listingAggrementList,
  VenddeAgency,
  ShakeBug,
  ImagePlaceHolder,
  DeliveryAttributesList,
  PickUpAttributesList,
  MODIFICATIONTYPES,
  Standards,
  UploadImagePlaceHolderSize,
  Flow_Type,
  ASYNC_VAR,
  IOS,
  isIpad,
  SIZE,
  MyTouchableOpacity,
  SCANDIT_KEY,
  ICON_SIZE,
  Mask,
  FONT_SIZE,
  VEHICLE_FIELDS,
  CLASSLIST,
  LISTSELL,
  LISTCONSIGN,
  LISTTRADE,
  EVENT_LISTENER,
  DrawerOptions,
  screenOptions,
  drawerScreenOptions,
  navigation,
  TopTabBarOptions,
  dateFormat,
  DatePlaceHolder,
  PRICELIST,
  TAXRATE,
  PAYMENTFREQUENCY,
  EXCEMPTION,
  dummyImageUrl,
  newDateFormat,
  ERROR_LIST,
  pipeLineField,
  PipeLineType,
  PENDING,
  NotificationType,
  PaymentFrequencyList,
  FinanceRateList,
  TRADEFUNNELLIST,
  SELLFUNNELLIST,
  CONSIGNFUNNELLIST,
  CameraModalType,
  ColorPalette,
  STEPS,
  STATUS,
  newdateFormatTemp,
  Documents_List,
  Driver_Licence_List,
  ModalScreenOptions,
  NotificationConfig,
  PIPELINE,
  FILTERS,
  GarageVehicleChangerSize,
  PlaceHolders,
  SettingCardList,
  BillOfSaleList,
  PipeLineFilterList,
  PipeLineFilterListSteps,
  DEALTYPE,
  Toast_Types,
  Assurances_Type,
  NotificationNavigationUrl,
  Identifiers,
  PermissionRequest,
  MONTHS,
  YEARS,
  contactUsNumber,
  supportLink,
  TermsAndConditions,
  UserRole,
  FunnelTypes,
  paymentMethod,
  FunnelsBillOfSaleEnum,
  DateMonthAndYear,
  tradePurchaseInterest,
  DummyBase64URl,
  currentDate,
  timeDateFormat,
  onQuizLifeStyle,
  EmploymentType,
  onQuizLifeStyleStart,
  RentSplitList,
  DocumentsToolTypes,
  TestDriveFieds,
  timeWithoutAmPm,
  Text_Input_Titles,
  TwentyFourHourTime,
  External_Links,
};
