import * as React from 'react';
import Svg, {
  Circle,
  G,
  LinearGradient,
  Path,
  Rect,
  Stop,
  SvgProps,
  TSpan,
  Defs,
  ClipPath,
} from 'react-native-svg';
import {View, Text} from 'react-native';
import SimpleLock from '../SVGIcons/SimpleLock';
import BackLicense from '../documentOverlay/backLicense.svg';
import EmptyIcon from './EmptyIcon.svg';
import AddCircle from './addCircle.svg';
import ArrowRight from './arrowRight.svg';
import ArrowWhite from './arrowWhite.svg';
import YesWhite from './yes.svg';
import Bell from './bell.svg';
import DoneIcon from './doneIcon.svg';
import TestDriveSuccessIcon from './testDriveSuccessIcon.svg';
import {default as Chat, default as Chat1} from './bottomTabs/chat.svg';
import MarketPlace from './bottomTabs/marketPlace.svg';
import Mycar from './bottomTabs/mycar.svg';
import Profile from './bottomTabs/profile.svg';
import Camera from './camera.svg';
import CameraUpload from './cameraUpload.svg';
import CarEngine from './carengine.svg';

import CarPaint from './carpaint.svg';
import FACodeVerificationIcon from './FACodeVerificationIcon.svg';
import Check from './check.svg';
import CheckGreen from './checkGreen.svg';
// import Communicated from './communicated.svg';
import WhiteLock from './credictLock.svg';
import Calender from './dashboard/calender.svg';
import Dashboard from './dashboard/dashboard.svg';
import Home from './dashboard/home.svg';
import CustomerSupport from './customerSupport.svg';
import Logout from './dashboard/logout.svg';
import MasterClass from './dashboard/masterClass.svg';
import Pipeline from './dashboard/pipeline.svg';
import Settings from './dashboard/settings.svg';
import Delete from './delete.svg';
import DeliveryIcon from './deliveryIcon.svg';
import Dice from './dice.svg';
import dolarSign from './dolarSign';
import dolar from './dolar.svg';
import InfoGray from './InfoGray.svg';
import DotsSmall from './dotsSmall.svg';
import DriveType from './drive.svg';
import Dropoff from './dropoff.svg';
import Edit1 from './edit.svg';
import EditIcon from './EditIcon.svg';
import Tick_goldbg from './tick_goldbg';
import GetPreQualified from './getPreQualified';
import InvertedArrow from './invertedArrow';
import Onfidos from './Onfidos.svg';
import Flinks from './flinks.svg';
import BellWhite from './bellWhite';
import Close from './close.svg';
import redDot from './redDot.svg';
import VersionsUpdate from './VersionsUpdate.svg';
import VenddorVerified from './VenddorVerified.svg';
// import arrows from './arrows.svg';
// import Instagram from './instagram.svg';
// import Facebook from './facebook.svg';
// import Twitter from './twitter.svg';
// import Google from './google.svg';
// import Favorite from './favorite.svg';
// import FillFavorite from './fillFavorite.svg';
// import CrackedFavorite from './crackedFavorite.svg';
// import Arrow from "./arrow.svg"
// import BellIcon from "./bellIcon.svg"
// import Close from "./close.svg"
// import Hamburger from "./hamburger.svg"
// import Tick from "./tick.svg"
// import TickWhite from "./tick.svg"
// import Person from "./person.svg"
// import Upload from "./fileUpload.svg"
// import Eye from "./eye.svg"

// import Info from "./info.svg"
// import Flat from "./flat.svg"
// import Edit from "./edit.svg"
// import SendReviews from "./sendReviews.svg"
// import RecievedReviews from "./recievedReviews.svg"
// import Location from "./location.svg"
// import Signature from "./signature.svg"
// import Lock from "./lock.svg"
// import ShareIcon from "./share.svg"
// import List from "./list.svg"
// import Switch from "./switch.svg"
// import Garage from "./garage.svg"
// import Uploadsignature from "./uploadSignature.svg"
// import WhiteValidation from "./info.svg"
// import FeedBack from "./feedBack.svg"
// import Calendar from "./calendar.svg"
// import EquiFax from "./equiFax.svg"
//png converted icons
import EquifaxLogo from './equifaxLogo.svg';
import Favorite24 from './favorite24.svg';
import Favorite1 from './fillFavorite.svg';
import FilterIcon from './filter.svg';
import FilterMuv from './filterMuv.svg';
import Forward from './forward.svg';
import GarageIcon from './garage.svg';
import GarageEmptyIcon from './emptyGarage.svg';
import FavouriteEmptyIcon from './emptyFavouriteTab.svg';
import TransactionEmptyIcon from './emptyTransactions.svg';
import ListingEmptyIcon from './emptyListingTab.svg';
import Shield from './shield';
import CarfaxIcon from './carfaxIcon';

import Gas from './gas.svg';
import GreenTick from './greenTick.svg';

import {default as Hand, default as IGot} from './hand.svg';
import Logo from './icon.svg';
import Line from './line.svg';
import LineSmall from './lineSmall.svg';
import Live from './Live.svg';
import LocationSpecifaction from './location.svg';
import EquiMain from './equiMain.svg';
// import Locations from './locations.svg';
import Locked from './locked.svg';
import Lookingpurchase from './Lookingpurchase';
import MUVLogo from './muvLogo.svg';
import MUVLogoCircle from './MUVLogoCircle.svg';
//import Upload from './upload.svg';
import MuvologistChat from './muvologistChat.svg';
// import Names from './names.svg';
import Next from './next.svg';
// import Notifications from './notifications.svg';
import NumberPlate from './number.svg';
import OpenNew from './openNew.svg';
import PendingCheck from './pendingCheck.svg';
import PersonImage from './personImage.svg';
import Phone from './phone.svg';
import Pickup from './pickup.svg';
import PipelineFiltr from './PipelineFiltr.svg';
import PlayIcon from './playIcon.svg';
import Plus from './plus.svg';
import PlusFull from './plusFull.svg';
import shieldLicenseSell from './shieldLicenseSell.svg';
import RatingStar from './ratingStar.svg';
import home from './home.svg';
import joinedIcon from './joinedIcon.svg';
import languageSpeech from './languageSpeech.svg';

//import Upload from './upload.svg';
import PlusInCircle from './plusInCircle.svg';
// import Purchase from './purchase.svg';
import Refresh from './refresh.svg';
import ReLoad from './ReLoad.svg';
import ReviewIcon from './reviews.svg';
import Search from './search.svg';
import Searchw from './searchw.svg';

import Seat from './seat.svg';
// import Sell from './sell.svg';
// import SellCross from './sellCross.svg';
import Send from './send.svg';
import SettingIcon from './settingIcon';
import SharedDocument from './sharedDocument.svg';
import ShowFullScreen from './showFullScreen.svg';
import SpeedoMeter from './speedoMeter.svg';
import Timer from './timer.svg';
import Transmission from './trasnmission';
import Truck from './truck.svg';
import UnCheck from './unCheck.svg';
import Undo from './undo.svg';
import UnLocked from './unlocked.svg';
import Vin from './vin.svg';
import Wrong from './wrong.svg';
import MultiPointIcon from './multiPointIcon';
import TestDriveIcon from './testDriveIcon';
import Range from './range';
import CalenderInfo from './calenderInfo.svg';
import Reminder from './reminder.svg';
import PaymentReminder from './paymentReminder.svg';
import ListingInfo from './listingInfo.svg';
import ExpiryDate from './expiryDate.svg';
import DecideLater from './decideLater.svg';

import crossToast from './crossToast.svg';
import errorToast from './errorToast.svg';
import warningToast from './warningToast.svg';
import successToast from './successToast.svg';
import infoToast from './infoToast.svg';
import redArrowUp from './redArrowUp.svg';
import greenArrowUp from './greenArrowUp.svg';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export interface Props extends SvgProps {
  width: number;
  height: number;
  color?: string;
}
//added
// const Delete: React.FC<Props> = ({ width, height, color, ...props }) => {
//   return (
//     <Svg id="delete-24px" xmlns="http://www.w3.org/2000/svg" width="24" height="24"  {...props} viewBox="0 0 24 24">
//       <Path id="Path_1148" data-name="Path 1148" d="M0,0H24V24H0Z" fill="none" />
//       <Path id="Path_1149" data-name="Path 1149" d="M6,19a2.006,2.006,0,0,0,2,2h8a2.006,2.006,0,0,0,2-2V7H6ZM19,4H15.5l-1-1h-5l-1,1H5V6H19Z" fill={color} />
//     </Svg>
//   );
// };

const Locations: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 14 19.911"
      {...props}>
      <G id="location_filled" transform="translate(-76)">
        <G
          id="Group_946"
          data-name="Group 946"
          transform="translate(80.667 4.667)">
          <G id="Group_945" data-name="Group 945" transform="translate(0)">
            <Path
              id="Path_1261"
              data-name="Path 1261"
              d="M198.333,120a2.333,2.333,0,1,0,2.333,2.333A2.336,2.336,0,0,0,198.333,120Z"
              transform="translate(-196 -120)"
              fill={color}
            />
          </G>
        </G>
        <G id="Group_948" data-name="Group 948" transform="translate(76)">
          <G id="Group_947" data-name="Group 947">
            <Path
              id="Path_1262"
              data-name="Path 1262"
              d="M83,0a7,7,0,0,0-5.956,10.681L82.6,19.635a.584.584,0,0,0,1-.008l5.415-9.041A7,7,0,0,0,83,0Zm0,10.508A3.508,3.508,0,1,1,86.508,7,3.509,3.509,0,0,1,83,10.508Z"
              transform="translate(-76)"
              fill={color}
            />
          </G>
        </G>
      </G>
    </Svg>
  );
};
const EditCustom: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      {...props}
      width={width}
      height={height}
      viewBox="0 0 10.5 10.5">
      <Path
        id="Path_1165"
        data-name="Path 1165"
        d="M12.333,12.333H4.167V4.167H8.25V3H4.167A1.166,1.166,0,0,0,3,4.167v8.167A1.166,1.166,0,0,0,4.167,13.5h8.167A1.17,1.17,0,0,0,13.5,12.333V8.25H12.333ZM9.417,3V4.167h2.094L5.777,9.9l.822.823,5.734-5.734V7.083H13.5V3Z"
        transform="translate(-3 -3)"
        fill={color}
      />
    </Svg>
  );
};

const Communicated: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      id="question_answer_black_24dp"
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      {...props}
      height={height}
      viewBox="0 0 24 24">
      <Path
        id="Path_1866"
        data-name="Path 1866"
        d="M0,0H24V24H0Z"
        fill="none"
      />
      <Path
        id="Path_1867"
        data-name="Path 1867"
        d="M21,6H19v9H6v2a1,1,0,0,0,1,1H18l4,4V7A1,1,0,0,0,21,6Zm-4,6V3a1,1,0,0,0-1-1H3A1,1,0,0,0,2,3V17l4-4H16A1,1,0,0,0,17,12Z"
        fill={color}
      />
    </Svg>
  );
};
const Names: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      id="person-24px"
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      {...props}
      viewBox="0 0 20.996 20.996">
      <Path
        id="Path_1263"
        data-name="Path 1263"
        d="M0,0H21V21H0Z"
        fill="none"
      />
      <Path
        id="Path_1264"
        data-name="Path 1264"
        d="M11,11A3.5,3.5,0,1,0,7.5,7.5,3.5,3.5,0,0,0,11,11Zm0,1.75c-2.336,0-7,1.172-7,3.5V18H18v-1.75C18,13.921,13.335,12.748,11,12.748Z"
        transform="translate(-0.501 -0.501)"
        fill={color}
      />
    </Svg>
  );
};
const Purchase: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 20 20"
      {...props}>
      <Path
        id="Path_1869"
        data-name="Path 1869"
        d="M7,18a2,2,0,1,0,2,2A2,2,0,0,0,7,18ZM1,2V4H3l3.6,7.59L5.25,14.04A1.933,1.933,0,0,0,5,15a2.006,2.006,0,0,0,2,2H19V15H7.42a.248.248,0,0,1-.25-.25l.03-.12L8.1,13h7.45a1.991,1.991,0,0,0,1.75-1.03l3.58-6.49A.977.977,0,0,0,21,5a1,1,0,0,0-1-1H5.21L4.27,2H1ZM17,18a2,2,0,1,0,2,2A2,2,0,0,0,17,18Z"
        transform="translate(-1 -2)"
        fill={color}
      />
    </Svg>
  );
};
const Sell: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 20.004 19.995"
      {...props}>
      <G id="Group_1688" data-name="Group 1688" transform="translate(-2 -2)">
        <Path
          id="Path_1871"
          data-name="Path 1871"
          d="M21.41,11.41,12.58,2.58A2,2,0,0,0,11.17,2H4A2.006,2.006,0,0,0,2,4v7.17a1.966,1.966,0,0,0,.59,1.41l8.83,8.83a2,2,0,0,0,2.83,0l7.17-7.17A2,2,0,0,0,21.41,11.41ZM6.5,8A1.5,1.5,0,1,1,8,6.5,1.5,1.5,0,0,1,6.5,8Z"
          fill={color}
        />
      </G>
    </Svg>
  );
};
const SellCross: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 34 34"
      {...props}>
      <G id="Group_1859" data-name="Group 1859" transform="translate(-25 -450)">
        <G id="sell_black_24dp" transform="translate(25 460)">
          <G id="Group_1687" data-name="Group 1687">
            <Path
              id="Path_1870"
              data-name="Path 1870"
              d="M0,0H24V24H0Z"
              fill="none"
            />
          </G>
          <G id="Group_1688" data-name="Group 1688">
            <Path
              id="Path_1871"
              data-name="Path 1871"
              d="M21.41,11.41,12.58,2.58A2,2,0,0,0,11.17,2H4A2.006,2.006,0,0,0,2,4v7.17a1.966,1.966,0,0,0,.59,1.41l8.83,8.83a2,2,0,0,0,2.83,0l7.17-7.17A2,2,0,0,0,21.41,11.41ZM6.5,8A1.5,1.5,0,1,1,8,6.5,1.5,1.5,0,0,1,6.5,8Z"
              fill={color}
            />
          </G>
        </G>
        <G id="add-black-18dp" transform="translate(35 450)">
          <Path
            id="Path_1872"
            data-name="Path 1872"
            d="M0,0H24V24H0Z"
            fill="none"
          />
          <Path
            id="Path_1873"
            data-name="Path 1873"
            d="M19,13H13v6H11V13H5V11h6V5h2v6h6Z"
            fill={color}
          />
        </G>
      </G>
    </Svg>
  );
};
const Notifications: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 14 14"
      {...props}>
      <Path
        id="Path_1260"
        data-name="Path 1260"
        d="M13.2,12.25H8.8a1.759,1.759,0,0,1-3.518,0H.887A.844.844,0,0,1,.1,11.637a.931.931,0,0,1,.264-.962,3.517,3.517,0,0,0,1.407-2.8V5.25a5.277,5.277,0,0,1,10.554,0V7.875a3.517,3.517,0,0,0,1.407,2.8.826.826,0,0,1,.264.962A.844.844,0,0,1,13.2,12.25Z"
        transform="translate(-0.063)"
        fill={color}
        fill-rule="evenodd"
      />
    </Svg>
  );
};
const Favorite: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={width}
      height={height}
      color={color}
      fill={color}
      {...props}>
      <Path d="M0 0h24v24H0z" fill="none" />
      <Path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z" />
    </Svg>
  );
};

const GoldenTick: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 18 18"
      width={width}
      height={height}
      color={color}
      fill={color}
      {...props}>
      <Path
        id="Path_1922"
        d="M17.441,9,18,7.912l-.805-.921.281-1.185-1-.7-.014-1.22-1.143-.443-.306-1.178L13.8,2.1l-.58-1.072L12,1.163l-.826-.9L10.016.682,9,0,7.98.682,6.827.26,6,1.163,4.785,1.03,4.2,2.1l-1.216.162L2.682,3.445,1.54,3.888l-.014,1.22-1,.7L.805,6.995,0,7.912.559,9,0,10.084l.805.921L.524,12.19l1,.7.014,1.22,1.143.443.306,1.181L4.2,15.9l.58,1.072L6,16.837l.823.9,1.153-.422L9,18l1.02-.682,1.153.422.823-.9,1.22.134L13.8,15.9l1.216-.162.306-1.181,1.143-.443.014-1.22,1-.7-.281-1.185L18,10.084Z"
        fill="#AF8E55"></Path>
      <Path
        id="Path_1923"
        d="M141.519,171.76l-1.965-1.965-.654.654,2.619,2.619,5.613-5.613-.654-.654Z"
        transform="translate(-134.016 -160.937)"
        fill="#fff"></Path>
    </Svg>
  );
};
const TapIcon: React.FC<Props> = ({width, height, color, text, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 44 44"
      width={width}
      height={height}
      color={color}
      fill={color}
      {...props}>
      {/* <Symbol > */}
      <Defs>
        <ClipPath id="clip-path">
          <Rect width="44" height="44" fill="none"></Rect>
        </ClipPath>
        <ClipPath id="clip-path-4">
          <Rect width="40" height="40" fill="none"></Rect>
        </ClipPath>
        <LinearGradient
          id="linear-gradient"
          x1="0.5"
          x2="0.5"
          y2="1"
          gradientUnits="objectBoundingBox">
          <Stop offset="0" stop-color="#363636"></Stop>
          <Stop offset="1"></Stop>
        </LinearGradient>
        <ClipPath id="clip-path-9">
          <Rect width="24" height="14" fill="none"></Rect>
        </ClipPath>
      </Defs>
      <G id="Repeat_Grid_11" clip-path="url(#clip-path)">
        <G transform="translate(-284 -385)">
          <G
            id="Repeat_Grid_2"
            transform="translate(284 385)"
            clip-path="url(#clip-path)">
            <G transform="translate(-284 -385)">
              <G
                id="Repeat_Grid_3"
                transform="translate(284 385)"
                clip-path="url(#clip-path)">
                <G transform="translate(-284 -385)">
                  <G id="Group_3122">
                    <Circle
                      id="Ellipse_1895"
                      cx="22"
                      cy="22"
                      r="22"
                      transform="translate(284 385)"
                      fill="#eacc96"
                      opacity="0.494"></Circle>
                  </G>
                </G>
              </G>
            </G>
          </G>
          <G
            id="Repeat_Grid_4"
            transform="translate(286 387)"
            clip-path="url(#clip-path-4)">
            <G transform="translate(-286 -387)">
              <G
                id="Repeat_Grid_6"
                transform="translate(286 387)"
                clip-path="url(#clip-path-4)">
                <G transform="translate(-286 -387)">
                  <G
                    id="Repeat_Grid_7"
                    transform="translate(286 387)"
                    clip-path="url(#clip-path-4)">
                    <G transform="translate(-286 -387)">
                      <G
                        id="Repeat_Grid_8"
                        transform="translate(286 387)"
                        clip-path="url(#clip-path-4)">
                        <G transform="translate(-286 -387)">
                          <G id="Group_3117">
                            <G
                              id="Repeat_Grid_10"
                              transform="translate(286 387)"
                              clip-path="url(#clip-path-4)">
                              <G transform="translate(-286 -387)">
                                <G id="Group_3119">
                                  <G id="Group_3120">
                                    <Circle
                                      id="Ellipse_1894"
                                      cx="20"
                                      cy="20"
                                      r="20"
                                      transform="translate(286 387)"
                                      opacity="0.497"
                                      fill="url(#linear-gradient)"></Circle>
                                  </G>
                                </G>
                              </G>
                            </G>
                          </G>
                        </G>
                      </G>
                    </G>
                  </G>
                </G>
              </G>
            </G>
          </G>
          <G
            id="Repeat_Grid_1"
            transform="translate(294 400)"
            clip-path="url(#clip-path-9)">
            <G transform="translate(-294 -400)">
              <G
                id="Repeat_Grid_5"
                transform="translate(294 400)"
                clip-path="url(#clip-path-9)">
                <G transform="translate(-294 -400)">
                  <G
                    id="Repeat_Grid_9"
                    transform="translate(294 400)"
                    clip-path="url(#clip-path-9)">
                    <G transform="translate(-294 -400)">
                      <G id="Group_3118">{text}</G>
                    </G>
                  </G>
                </G>
              </G>
            </G>
          </G>
        </G>
      </G>
      {/* </Symbol> */}
    </Svg>
  );
};

//added
const sun: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={width}
      height={height}
      color={color}
      fill={color}
      {...props}>
      <Path d="M0 0h24v24H0z" fill="none" />
      <Path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z" />
    </Svg>
  );
};

//added
const FillFavorite: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      height={height}
      color={color}
      fill={color}
      viewBox="0 0 24 24"
      width={width}
      {...props}>
      <Path d="M0 0h24v24H0z" fill="none" />
      <Path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </Svg>
  );
};

//added
const CrackedFavorite: React.FC<Props> = ({width, height, color}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 30.002 28.129">
      <Path
        d="M21.154 0a1.457 1.457 0 00-1.213.335c0 .005-.011.007-.015.012l-5.611 7.014a.879.879 0 00.065 1.171l4.652 4.652-4.652 4.652a.878.878 0 00-.258.621v3.373l-1.631-4.894 3.131-3.132a.879.879 0 000-1.243l-4.789-4.789 3.095-5.152a.9.9 0 00-.272-1.188l-.024-.013h-.014A8.751 8.751 0 008.848 0a8.745 8.745 0 00-6.49 14.72l11.994 13.121s.011.006.016.011a.859.859 0 001.231.033l.036-.033c.012-.012.011-.006.016-.011L27.644 14.72A8.745 8.745 0 0021.154.002z"
        fill="#FF4E4E"></Path>
    </Svg>
  );
};

//added
const Arrow: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      height={height}
      color={color}
      fill={color}
      viewBox="0 0 24 24"
      width={width}
      {...props}>
      <Path d="M0 0h24v24H0V0z" fill="none" />
      <Path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
    </Svg>
  );
};

const CrosswithCircle: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      height={height}
      color={color}
      fill={color}
      width={width}
      {...props}>
      <Path
        d="M12,2A10,10,0,1,0,22,12,9.991,9.991,0,0,0,12,2Zm5,13.59L15.59,17,12,13.41,8.41,17,7,15.59,10.59,12,7,8.41,8.41,7,12,10.59,15.59,7,17,8.41,13.41,12Z"
        transform="translate(-2 -2)"
        fill={color}
      />
    </Svg>
  );
};

const LocationPin: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 14 20"
      height={height}
      color={color}
      fill={color}
      width={width}
      {...props}>
      <Path
        d="M16,9V4h1a1,1,0,0,0,1-1h0a1,1,0,0,0-1-1H7A1,1,0,0,0,6,3H6A1,1,0,0,0,7,4H8V9a3,3,0,0,1-3,3H5v2h5.97v7l1,1,1-1V14H19V12h0A3,3,0,0,1,16,9Z"
        transform="translate(-5 -2)"
        fill-rule="evenodd"
        fill={color}
      />
    </Svg>
  );
};

const NoteIcon: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 16"
      height={height}
      color={color}
      fill={color}
      width={width}
      {...props}>
      <Path
        id="Path_1749"
        d="M22,10,16,4H4A2.006,2.006,0,0,0,2,6V18.01A2,2,0,0,0,4,20l16-.01A2,2,0,0,0,22,18ZM15,5.5,20.5,11H15Z"
        transform="translate(-2 -4)"
        fill={color}
      />
    </Svg>
  );
};

//not found
const CashIcon: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      height={height}
      color={color}
      viewBox="0 0 24 24"
      width={width}
      fill={color}
      {...props}>
      <Path d="M0 0h24v24H0z" fill="none" />
      <Path d="M11 17h2v-1h1c.55 0 1-.45 1-1v-3c0-.55-.45-1-1-1h-3v-1h4V8h-2V7h-2v1h-1c-.55 0-1 .45-1 1v3c0 .55.45 1 1 1h3v1H9v2h2v1zm9-13H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4V6h16v12z" />
    </Svg>
  );
};

//added
const BellIcon: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      height={height}
      color={color}
      fill={color}
      width={width}
      viewBox="0 0 24 24"
      {...props}>
      <Path d="M0 0h24v24H0z" fill="none" />
      <Path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z" />
    </Svg>
  );
};

//usage not found
const Add: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      height={height}
      color={color}
      fill={color}
      width={width}
      {...props}>
      <Path d="M0 0h24v24H0z" fill="none" />
      <Path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
    </Svg>
  );
};

//added
// const Close: React.FC<Props> = ({ width, height, color, ...props }) => {
//   return (
//     <Svg
//       xmlns="http://www.w3.org/2000/svg" height={height}
//       color={color}
//       fill={color}
//       width={width} viewBox="0 0 30 30">
//       <Path id="Path_429" data-name="Path 429" d="M0,0H14V14H0Z" fill="none" />
//       <Path id="Path_430" data-name="Path 430" d="M13.092,5.815,12.277,5,9.046,8.231,5.815,5,5,5.815,8.231,9.046,5,12.277l.815.815L9.046,9.861l3.231,3.231.815-.815L9.861,9.046Z" transform="translate(-2.044 -2.044)" fill="#fff" />
//     </Svg>

//   );
// };

//added
const Hamburger: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      height={height}
      color={color}
      fill={color}
      width={width}
      {...props}>
      <Path d="M0 0h24v24H0z" fill="none" />
      <Path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
    </Svg>
  );
};

//not found
const Star: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      height={height}
      color={color}
      fill={color}
      width={width}
      {...props}>
      <Path d="M0 0h24v24H0z" fill="none" />
      <Path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </Svg>
  );
};

/// not found
const Checked: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      // xmlns:xlink="http://www.w3.org/1999/xlink"
      viewBox="0 0 24 24"
      height={height}
      color={color}
      fill={color}
      width={width}
      {...props}>
      <Path d="M0 0h24v24H0z" fill="none" />
      <Path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    </Svg>
  );
};

/// not found
const UnChecked: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      height={height}
      color={color}
      fill={color}
      width={width}
      {...props}>
      <Path d="M0 0h24v24H0z" fill="none" />
      <Path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" />
    </Svg>
  );
};

//added
const Tick: React.FC<Props> = ({width, height, color}) => {
  return (
    <Svg
      height={height}
      width={width}
      fill={color}
      color={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 13.6 9.4">
      <Path d="M4.327 7.436L1.082 4.49 0 5.472 4.327 9.4 13.6.982 12.518 0z"></Path>
    </Svg>
  );
};

//usage not found
const PinkTick: React.FC<Props> = ({width, height, color}) => {
  return (
    <Svg
      height={height}
      width={width}
      fill={color}
      color={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 17.6 13.4"
      id="Path 1349">
      <Path
        d="M5.6 10.6L1.4 6.4 0 7.8l5.6 5.6 12-12L16.2 0z"
        fill="#b8a0fc"></Path>
    </Svg>
  );
};

//added
const Person: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      height={height}
      width={width}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24">
      <Path d="M0 0h24v24H0z" fill="none"></Path>
      <Path d="M12 12a4 4 0 10-4-4 4 4 0 004 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></Path>
    </Svg>
  );
};

//usage not found
const Listing: React.FC<Props> = ({width, height, color}) => {
  return (
    <Svg
      height={height}
      width={width}
      color={color}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 14.969 16">
      <G>
        <Path d="M4.969 4.531h-2.5a.469.469 0 000 .938h2.5a.469.469 0 000-.937zm0 2.5h-2.5a.469.469 0 000 .938h2.5a.469.469 0 000-.937zm0 2.5h-2.5a.469.469 0 000 .938h2.5a.469.469 0 000-.937z"></Path>
        <Path d="M11.687 8.592v-4.28a2.33 2.33 0 00-.671-1.641L9.115.7A2.359 2.359 0 007.44 0H1.406A1.408 1.408 0 000 1.406v12.157a1.408 1.408 0 001.406 1.406h7.245a3.726 3.726 0 103.036-6.377zM.937 13.563V1.406a.469.469 0 01.469-.469H7.44a1.416 1.416 0 011 .419l1.9 1.967a1.4 1.4 0 01.4.986v4.28a3.718 3.718 0 00-2.812 5.439H1.406a.469.469 0 01-.469-.469zm10.281 1.5a2.781 2.781 0 112.812-2.781 2.784 2.784 0 01-2.811 2.781z"></Path>
        <Path d="M12.3 11.171a.469.469 0 00-.66.06l-.791.949-.179-.359a.469.469 0 10-.839.419l.5 1a.469.469 0 00.365.256.481.481 0 00.054 0 .469.469 0 00.36-.169l1.25-1.5a.469.469 0 00-.06-.656zM7.469 5.469h.5a.469.469 0 000-.937h-.5a.469.469 0 000 .938zM8.438 7.5a.469.469 0 00-.469-.469h-.5a.469.469 0 000 .938h.5a.469.469 0 00.469-.469z"></Path>
      </G>
    </Svg>
  );
};

//not found
const Cross: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      height={height}
      width={width}
      fill={color}
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 14.002 14.002">
      <Path d="M0 0h14v14H0z" fill="none"></Path>
      <Path
        d="M11.085 3.74l-.823-.823-3.261 3.261L3.74 2.917l-.823.823 3.261 3.261-3.261 3.261.823.823 3.261-3.262 3.261 3.261.823-.823-3.262-3.26z"
        fill="white"></Path>
    </Svg>
  );
};

//added
const Upload: React.FC<Props> = ({width, height, color}) => {
  return (
    <Svg
      height={height}
      width={width}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 39.409 39.409">
      <Path
        d="M34.483 27.094v7.389H4.926v-7.389H0v7.389a4.941 4.941 0 004.926 4.926h29.557a4.941 4.941 0 004.926-4.926v-7.389zM7.389 12.315l3.473 3.473 6.379-6.355v20.124h4.926V9.433l6.379 6.355 3.473-3.473L19.7 0z"
        fill="#fff"></Path>
    </Svg>
  );
};

//added
const Eye: React.FC<Props> = ({width, height, color}) => {
  return (
    <Svg
      height={height}
      width={width}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 22 15">
      <Path
        d="M11 0A11.827 11.827 0 000 7.5a11.817 11.817 0 0022 0A11.827 11.827 0 0011 0zm0 12.5a5 5 0 115-5 5 5 0 01-5 5zm0-8a3 3 0 103 3 3 3 0 00-3-3z"
        fill="#bababa"></Path>
    </Svg>
  );
};

//added
const Lock: React.FC<Props> = ({width, height, color}) => {
  return (
    <View
      style={{
        width: responsiveWidth(15),
        alignSelf: 'center',
        alignItems: 'center',
      }}>
      <Svg
        height={height + 10}
        width={width + 30}
        fill={color}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 35 33.609">
        <Path d="M12.086 0h10.893v17.609H12.086z" fill="none"></Path>
        <Path d="M21.293 6.237h-.734V4.77a3.669 3.669 0 10-7.337 0v1.467h-.734a1.472 1.472 0 00-1.467 1.464v7.337a1.472 1.472 0 001.467 1.467h8.8a1.472 1.472 0 001.467-1.467V7.701a1.472 1.472 0 00-1.462-1.464zm-4.4 6.6a1.467 1.467 0 111.467-1.467 1.472 1.472 0 01-1.469 1.471zm2.275-6.6h-4.547V4.77a2.275 2.275 0 014.549 0z"></Path>
      </Svg>
      <Text
        style={{
          color: 'white',
          bottom: responsiveHeight(2),
          fontSize: responsiveFontSize(1.45),
        }}>
        *********
      </Text>
    </View>
  );
};

//added
const Location: React.FC<Props> = ({width, height, color}) => {
  return (
    <Svg
      height={height}
      width={width}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16.875 24">
      <Path d="M8.437 5.625a2.813 2.813 0 102.813 2.812 2.815 2.815 0 00-2.813-2.812z"></Path>
      <Path d="M8.438 0a8.44 8.44 0 00-7.179 12.874l6.7 10.793a.7.7 0 001.2-.01l6.527-10.9A8.44 8.44 0 008.438 0zm0 12.666a4.228 4.228 0 114.228-4.228 4.23 4.23 0 01-4.228 4.228z"></Path>
    </Svg>
  );
};
//added({ width, height, color, ...props }
const Signature: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      height={height}
      width={width}
      fill={color}
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 25.496 24">
      <Path d="M24.749 12.904h-8a3.147 3.147 0 100 6.294 1.653 1.653 0 010 3.307h-16a.747.747 0 100 1.494h16a3.147 3.147 0 000-6.294 1.653 1.653 0 110-3.307h8a.747.747 0 100-1.494zM3.49 6.535l-3.318 4a.747.747 0 00-.144.681l2.042 7.193 2.855-6.893a.747.747 0 011.38.572L3.45 18.98l6.531-3.645a.747.747 0 00.38-.583l.483-5.176zm9.26-4.208L7.268.056a.747.747 0 00-.976.4L4.307 5.253l6.863 2.842 1.985-4.792a.747.747 0 00-.405-.976z"></Path>
    </Svg>
  );
};

const Attachment: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      height={height}
      width={width}
      fill={color}
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 11 22">
      <Path
        id="Path_1747"
        d="M16.5,6V17.5a4,4,0,0,1-8,0V5a2.5,2.5,0,0,1,5,0V15.5a1,1,0,0,1-2,0V6H10v9.5a2.5,2.5,0,0,0,5,0V5A4,4,0,0,0,7,5V17.5a5.5,5.5,0,0,0,11,0V6Z"
        transform="translate(-7 -1)"
        fill="#fff"></Path>
    </Svg>
  );
};

//usage not found

//usage not found
const Error: React.FC<Props> = ({width, height}) => {
  return (
    <Svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20">
      <Path
        d="M10 0a10 10 0 1010 10A10 10 0 0010 0zm1 15H9v-2h2zm0-4H9V5h2z"
        fill="#ff4e4e"></Path>
    </Svg>
  );
};

//usage not found
const ErrorOutLine: React.FC<Props> = ({width, height}) => {
  return (
    <Svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24">
      <Path d="M0 0h24v24H0z" fill="none"></Path>
      <Path
        d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5A10 10 0 1022 12 10 10 0 0011.99 2zM12 20a8 8 0 118-8 8 8 0 01-8 8z"
        fill="#ff4e4e"></Path>
    </Svg>
  );
};

//usage not found
const Success: React.FC<Props> = ({width, height}) => {
  return (
    <Svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20">
      <Path
        d="M10 0a10 10 0 1010 10A10 10 0 0010 0zM8 15l-5-5 1.41-1.41L8 12.17l7.59-7.59L17 6z"
        fill="#259b1b"></Path>
    </Svg>
  );
};

//added
const ShareIcon: React.FC<Props> = ({width, height, color}) => {
  return (
    <Svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20">
      <Path d="M0 0h20v20H0z" fill="none"></Path>
      <Path
        d="M15.254 13.512a2.577 2.577 0 00-1.717.662l-6.244-3.562a2.764 2.764 0 00.079-.6 2.764 2.764 0 00-.079-.6l6.175-3.532a2.643 2.643 0 001.787.7 2.579 2.579 0 10-2.628-2.59 2.764 2.764 0 00.079.6L6.531 8.124a2.643 2.643 0 00-1.787-.7 2.579 2.579 0 100 5.157 2.643 2.643 0 001.787-.7l6.236 3.575a2.382 2.382 0 00-.07.559 2.558 2.558 0 102.557-2.51z"
        fill={color ? color : '#fff'}></Path>
    </Svg>
  );
};

//added
const List: React.FC<Props> = ({width, height, color}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 26.297 20.453">
      <Path
        d="M0 0v20.453h26.3V0zm5.844 2.922v2.922H2.922V2.922zm-2.922 8.766V8.766h2.922v2.922zm0 2.922h2.922v2.922H2.922zm20.453 2.922H8.766v-2.923h14.609zm0-5.844H8.766V8.766h14.609zm0-5.844H8.766V2.922h14.609z"
        fill={color ? color : '#fff'}></Path>
    </Svg>
  );
};

//usage not found
const Engine: React.FC<Props> = ({width, height}) => {
  return (
    <Svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 31.342 21.915">
      <G fill="#bababa">
        <Path d="M30.883 13.386a.459.459 0 00.459-.459v-2.115a1.439 1.439 0 00-2.877 0v.509h-1.072V9.734a1.281 1.281 0 00-.461-.986l-5.06-4.227a1.284 1.284 0 00-.822-.3h-4.739V2.877h3.275a1.439 1.439 0 000-2.877H13.7a.459.459 0 100 .918h5.888a.52.52 0 110 1.041h-9.3a.52.52 0 110-1.041h1.458a.459.459 0 100-.918h-1.465a1.439 1.439 0 100 2.877h3.275v1.347H8.324a1.277 1.277 0 00-.72.222l-3.093 2.1a1.283 1.283 0 00-.562 1.063v2.9H2.877V7.376a1.439 1.439 0 00-2.877 0v9.3a1.439 1.439 0 002.877 0v-3.413h1.071V16.1a1.277 1.277 0 00.71 1.149l9.063 4.531a1.288 1.288 0 00.573.135h1.377a.459.459 0 000-.918h-1.377a.365.365 0 01-.163-.038l-9.062-4.532a.364.364 0 01-.2-.328v-8.49a.366.366 0 01.16-.3l3.093-2.1a.362.362 0 01.2-.063H21.05a.365.365 0 01.233.085l5.06 4.227a.365.365 0 01.131.281v10.9a.366.366 0 01-.364.361h-8.476a.459.459 0 100 .918h8.476a1.285 1.285 0 001.283-1.284v-1.026h1.071v.509a1.439 1.439 0 002.877 0v-5.231a.459.459 0 10-.918 0v5.23a.52.52 0 01-1.041 0v-9.3a.52.52 0 011.041 0v2.115a.459.459 0 00.459.459zM1.959 16.681a.52.52 0 01-1.041 0v-9.3a.52.52 0 011.041 0zm.918-4.336v-.918h1.071v.918zm11.6-8.121V2.877h.918v1.347zM27.393 18.69v-6.451h1.071v6.451h-1.071z"></Path>
        <Path d="M13.15 17.138a.663.663 0 00.773.017l4.663-3.148a.67.67 0 00.116-1.011l-1.272-1.37.943-2.765a.67.67 0 00-1.024-.761l-4.413 3.157a.67.67 0 00-.091 1.011l1.007 1.04-.945 3.1a.662.662 0 00.243.734zm.555-5.3l3.55-2.539-.741 2.173a.669.669 0 00.143.672l1.176 1.266-3.842 2.593.783-2.565a.67.67 0 00-.16-.662z"></Path>
      </G>
    </Svg>
  );
};

<svg
  xmlns="http://www.w3.org/2000/svg"
  width="12"
  height="12"
  viewBox="0 0 12 12">
  <circle
    id="Ellipse_3299"
    data-name="Ellipse 3299"
    cx="6"
    cy="6"
    r="6"
    fill="#ff4e4e"
  />
</svg>;

//added
const Garage: React.FC<Props> = ({width, height}) => {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 16.367 16"
      xmlns="http://www.w3.org/2000/svg">
      <G fill="#fff">
        <Path d="M2.371 11.787h11.626v1.717H2.371zm0-2.373h11.626v1.717H2.371zm0 4.747h11.626V16H2.371z"></Path>
        <Path d="M8.183 0L0 4.55V16h1.719V6.723a.326.326 0 01.314-.339h12.3a.326.326 0 01.314.339V16h1.719V4.55z"></Path>
        <Path d="M2.371 7.04h11.626v1.717H2.371z"></Path>
      </G>
    </Svg>
  );
};

//added
const Switch: React.FC<Props> = ({width, height, color}) => {
  return (
    <Svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 29.008 20.547">
      <Path
        d="M1.209 6.648h23.673l-2.167 2.167a1.208 1.208 0 101.709 1.709l4.23-4.23a1.208 1.208 0 000-1.709l-4.23-4.23a1.208 1.208 0 10-1.709 1.709l2.167 2.167H1.209a1.209 1.209 0 000 2.417zM27.8 13.899H4.126l2.167-2.167a1.208 1.208 0 00-1.709-1.709l-4.23 4.23a1.208 1.208 0 000 1.709l4.23 4.23a1.208 1.208 0 001.709-1.709l-2.167-2.167H27.8a1.209 1.209 0 000-2.417z"
        fill={color ? color : '#fff'}></Path>
    </Svg>
  );
};

//added
const Uploadsignature: React.FC<Props> = ({width, height}) => {
  return (
    <Svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 34.5 34.5">
      <Path
        d="M34.5 30.667V3.833A3.845 3.845 0 0030.667 0H3.833A3.845 3.845 0 000 3.833v26.834A3.845 3.845 0 003.833 34.5h26.834a3.845 3.845 0 003.833-3.833zM10.542 20.125l4.792 5.769 6.708-8.644 8.625 11.5H3.833z"
        fill="white"></Path>
    </Svg>
  );
};

//usage not found
const Opendigisign: React.FC<Props> = ({width, height}) => {
  return (
    <Svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 23.825 37.466">
      <Path
        d="M20.419.017L3.39 0A3.4 3.4 0 000 3.406V34.06a3.4 3.4 0 003.39 3.406h17.03a3.416 3.416 0 003.406-3.406V3.406A3.4 3.4 0 0020.419.017zm0 30.637H3.39V6.812h17.03zm-7.153-9.843v2.98l5.45-5.092-5.45-5.075v2.9c-5.3.732-7.408 4.36-8.174 8 1.89-2.555 4.398-3.713 8.175-3.713z"
        fill="white"></Path>
    </Svg>
  );
};

//usage not found
const Bin: React.FC<Props> = ({width, height}) => {
  return (
    <Svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 14 18">
      <Path
        d="M1 16a2.006 2.006 0 002 2h8a2.006 2.006 0 002-2V4H1zM14 1h-3.5l-1-1h-5l-1 1H0v2h14z"
        fill="#fff"></Path>
    </Svg>
  );
};

//added
const Google: React.FC<Props> = ({width, height}) => {
  return (
    <Svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 49.009 49.998">
      <Path
        d="M49.009 25.574a29.4 29.4 0 00-.432-5.08H24.998v9.626h13.5a11.571 11.571 0 01-5 7.6v6.246h8.056c4.736-4.357 7.455-10.787 7.455-18.392z"
        fill="#4285f4"></Path>
      <Path
        d="M24.998 49.998a23.93 23.93 0 0016.571-6.035l-8.056-6.246a15.162 15.162 0 01-22.541-7.927H2.659v6.439a25 25 0 0022.339 13.769z"
        fill="#34a853"></Path>
      <Path
        d="M10.963 29.79a14.973 14.973 0 010-9.571V13.78h-8.3a25.02 25.02 0 000 22.449z"
        fill="#fbbc04"></Path>
      <Path
        d="M24.998 9.894a13.584 13.584 0 019.59 3.748l7.137-7.137a24.026 24.026 0 00-16.727-6.5A24.993 24.993 0 002.659 13.78l8.3 6.438A14.952 14.952 0 0124.998 9.894z"
        fill="#ea4335"></Path>
    </Svg>
  );
};

//added
const Twitter: React.FC<Props> = ({width, height}) => {
  return (
    <Svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 231.104 231.104">
      <Path
        d="M4.453 173.33c9.763-1.192 19.663.092 29.426-1.512 4.904-.779 9.396-2.429 13.842-4.171-11-7.058-20.901-15.125-30.113-24.796-3.3-3.438-.917-9.213 3.896-9.35a46.097 46.097 0 0011.55-.917c-9.58-12.146-17.005-25.209-22.78-39.876-1.558-3.942 3.025-7.929 6.738-6.738 2.154.871 4.354 1.467 6.6 1.925-6.829-16.409-8.25-32.955-4.446-51.106.871-4.171 6.371-5.179 9.167-2.429 21.909 21.541 49.593 31.9 79.202 36.85-2.613-20.259 11.78-41.801 30.663-48.86 15.676-5.821 36.714-1.833 47.256 11.367 7.059-4.446 16.821-5.913 24.659-7.288 4.125-.688 8.113 3.346 5.684 7.425-2.842 4.767-5.546 9.854-8.525 14.713 6.05-1.788 12.284-2.888 18.517-3.667 4.492-.596 7.196 6.325 3.759 9.075-7.288 5.821-14.53 12.467-22.276 17.784-.229 51.472-15.263 94.649-61.235 123.937-38.319 24.477-109.546 20.352-142.867-12.97h-.046c-1.467-.367-2.246-1.467-2.521-2.658-1.283-1.925-.367-4.308 1.329-5.225.642-.78 1.467-1.376 2.521-1.513z"
        fill="#3fa9f5"></Path>
    </Svg>
  );
};

//added
const Facebook: React.FC<Props> = ({width, height}) => {
  return (
    <Svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512">
      <Path
        d="M134.941 272.691h56.123v231.051a8.256 8.256 0 008.258 8.258h95.159a8.256 8.256 0 008.258-8.258V273.78h64.519a8.26 8.26 0 008.204-7.315l9.799-85.061a8.259 8.259 0 00-8.202-9.203h-74.316V118.88c0-16.073 8.654-24.224 25.726-24.224h48.59a8.258 8.258 0 008.258-8.258V8.319a8.256 8.256 0 00-8.258-8.258h-66.965A65.863 65.863 0 00307.027 0c-11.619 0-52.006 2.281-83.909 31.63-35.348 32.524-30.434 71.465-29.26 78.217v62.352H134.94a8.256 8.256 0 00-8.258 8.258v83.975a8.26 8.26 0 008.259 8.259z"
        fill="#1b80e4"></Path>
    </Svg>
  );
};

//not found
const MarketPlaceIcon: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill={color}
      {...props}>
      <G id="storefront-24px" transform="translate(0 -0.34)">
        <G id="Group_434" data-name="Group 434" transform="translate(0 0.001)">
          <Rect
            id="Rectangle_4705"
            data-name="Rectangle 4705"
            width="24"
            height="24"
            transform="translate(0 0.34)"
            fill="none"
          />
        </G>
        <G
          id="Group_436"
          data-name="Group 436"
          transform="translate(2.005 3.456)">
          <G id="Group_435" data-name="Group 435">
            <Path
              id="Path_655"
              data-name="Path 655"
              d="M21.9,8.89,20.85,4.52A1.964,1.964,0,0,0,18.94,3H5.05a1.964,1.964,0,0,0-1.9,1.52L2.1,8.89a3.375,3.375,0,0,0,.62,2.88,3.834,3.834,0,0,0,.28.29V19a2.006,2.006,0,0,0,2,2H19a2.006,2.006,0,0,0,2-2V12.06a3.7,3.7,0,0,0,.28-.28A3.364,3.364,0,0,0,21.9,8.89Zm-2.99-3.9,1.05,4.37a1.356,1.356,0,0,1-.25,1.17,1.173,1.173,0,0,1-.94.47,1.25,1.25,0,0,1-1.21-1.14L16.98,5ZM13,5h1.96l.54,4.52a1.344,1.344,0,0,1-.33,1.07,1.193,1.193,0,0,1-.95.41A1.272,1.272,0,0,1,13,9.69ZM8.49,9.52,9.04,5H11V9.69A1.285,1.285,0,0,1,9.71,11a1.2,1.2,0,0,1-.89-.41A1.421,1.421,0,0,1,8.49,9.52ZM4.04,9.36,5.05,5H7.02L6.44,9.86A1.257,1.257,0,0,1,5.23,11a1.151,1.151,0,0,1-.93-.47A1.322,1.322,0,0,1,4.04,9.36ZM5,19V12.97a1.81,1.81,0,0,0,.23.03,3.129,3.129,0,0,0,2.24-.95A3.216,3.216,0,0,0,9.78,13a3.17,3.17,0,0,0,2.23-.93A3.278,3.278,0,0,0,14.3,13a3.175,3.175,0,0,0,2.24-.95,3.129,3.129,0,0,0,2.24.95,1.81,1.81,0,0,0,.23-.03V19Z"
              transform="translate(-2.005 -3)"
              fill={color}
            />
          </G>
        </G>
      </G>
    </Svg>
  );
};

//added
const Info: React.FC<Props> = ({width, height, color, style, ...props}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      {...props}>
      <Path d="M0 0h24v24H0z" fill="none" />
      <Path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
    </Svg>
  );
};

//added
const Flat: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 19.969 20.114"
      id="flat"
      {...props}>
      <Path
        d="M19.348 10.057l.621-1.212-.891-1.03.312-1.325-1.113-.79-.015-1.362-1.269-.5-.34-1.319-1.35-.179-.644-1.2-1.354.149-.914-1.01-1.278.471L9.984 0 8.855.761 7.577.29 6.663 1.3l-1.354-.149-.644 1.2-1.35.179-.34 1.319-1.269.5-.015 1.362-1.113.785.312 1.325-.891 1.03.621 1.212-.621 1.212.891 1.03-.312 1.325 1.113.785.015 1.362 1.269.5.34 1.319 1.35.179.644 1.2 1.354-.149.914 1.01 1.278-.471 1.129.761 1.129-.761 1.278.471.914-1.01 1.354.149.644-1.2 1.35-.179.34-1.319 1.269-.5.015-1.362 1.113-.785-.312-1.33.891-1.03z"
        fill="#b8a0fc"
      />
      <Path
        d="M7.891 14.691a1.094 1.094 0 01-.776-.321l-2.194-2.194a1.1 1.1 0 111.552-1.552l1.419 1.418 5.259-5.259a1.1 1.1 0 111.552 1.552l-6.035 6.034a1.093 1.093 0 01-.776.321z"
        fill="#fff"
      />
    </Svg>
  );
};
const ArrowBack: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      {...props}>
      <Path
        id="Path_1801"
        data-name="Path 1801"
        d="M0,0H24V24H0Z"
        fill="none"
      />
      <Path
        path
        id="Path_1802"
        data-name="Path 1802"
        d="M20,11H7.83l5.59-5.59L12,4,4,12l8,8,1.41-1.41L7.83,13H20Z"
        transform="rotate(120deg)"
        fill={color}
      />
      {/* <Path id="Path_1801" data-name="Path 1801" d="M0,0H24V24H0Z" fill="none" /> */}
    </Svg>
  );
};

//added
const WhiteValidation: React.FC<Props> = ({width, height}) => {
  return (
    <Svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 11.386 12"
      id="Path 246">
      <Path
        d="M5.693 0A5.87 5.87 0 000 6a5.87 5.87 0 005.693 6 5.87 5.87 0 005.693-6 5.87 5.87 0 00-5.693-6zm.783 9.15H4.91V7.725h1.637V9.15zm.071-5.55L6.12 6.9h-.854l-.427-3.3v-.75h1.779v.75z"
        fill="#bababa"></Path>
    </Svg>
  );
};

//added
const TickWhite: React.FC<Props> = ({width, height, color}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 10.27 7.819"
      id="Path 1333">
      <Path
        d="M3.268 6.185L.817 3.734 0 4.551l3.268 3.268 7-7L9.453 0z"
        fill="#fff"></Path>
    </Svg>
  );
};

//added
const FeedBack: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      xmln="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      {...props}>
      <Path d="M481.5 74.7H152.7c-13 0-13.1 20.3 0 20.3h328.9c5.6 0 10.2 4.6 10.2 10.2v240c0 5.6-4.6 10.2-10.2 10.2H303.7c-3.1 0-6 1.4-8 3.9l-41 51.9-43.4-52.2c-1.9-2.3-4.8-3.7-7.8-3.7h-173c-5.6 0-10.2-4.6-10.2-10.2v-240c0-5.6 4.6-10.2 10.2-10.2h38.6c13 0 13.1-20.3 0-20.3H30.5C13.7 74.7 0 88.4 0 105.2v240c0 16.8 13.7 30.5 30.5 30.5h168.3l48.4 58.1c4.1 4.9 11.8 4.8 15.8-.2l45.7-57.9h172.9c16.8 0 30.5-13.7 30.5-30.5v-240c-.1-16.8-13.8-30.5-30.6-30.5z" />
      <Path d="M56.2 205.4c-1.1 3.3-.4 6.9 1.8 9.6l19.8 23.9-2 30.9c-1.5 24.2 34.8-1.5 42.7-1.3 7.9.2 44.2 25.3 42.7 1.3l-2-30.9L179 215c4.6-5.6 1.8-14.5-5.3-16.3l-30-7.7-16.6-26.2c-3.9-6.1-13.3-6.2-17.2 0L93.4 191l-30 7.7c-3.4.8-6.1 3.3-7.2 6.7zm46.2 4.2c7.5-1.9 12.5-14.5 16.2-20.5 3.7 5.9 8.8 18.6 16.2 20.5l18.4 4.7-12.1 14.7c-1.7 2-2.5 4.5-2.3 7.1l1.2 19-17.7-7c-2.4-1-5.1-1-7.5 0l-17.7 7 1.2-19c.2-2.6-.7-5.1-2.3-7.1l-12.1-14.6 18.5-4.8zM317.3 205.4c-1.1-3.3-3.8-5.8-7.1-6.7l-30-7.7-16.6-26.2c-3.9-6.1-13.3-6.2-17.2 0L229.8 191l-30 7.7c-3.4.9-6.1 3.4-7.1 6.7-1.1 3.3-.4 6.9 1.8 9.6l19.8 23.9-2 30.9c-1.5 24.2 34.8-1.5 42.7-1.3 7.9.2 44.2 25.3 42.7 1.3l-2-30.9 19.8-23.9c2.2-2.7 2.9-6.3 1.8-9.6zM277.5 229c-1.7 2-2.5 4.5-2.3 7.1l1.2 19c-6.3-2.5-14.4-7.7-21.4-7.7-6.9 0-15.1 5.2-21.4 7.7l1.2-19c.2-2.6-.7-5.1-2.3-7.1l-12.1-14.6 18.4-4.7c7.5-1.9 12.5-14.5 16.2-20.5 3.7 5.9 8.8 18.6 16.2 20.5l18.4 4.7-12.1 14.6zM453.7 205.4c-1.1-3.3-3.8-5.8-7.1-6.7l-30-7.7-16.6-26.2c-3.9-6.1-13.3-6.2-17.2 0L366.2 191l-30 7.7c-7 1.8-9.9 10.7-5.3 16.3l19.8 23.9-2 30.9c-1.5 24.2 34.8-1.5 42.7-1.3 7.9.2 44.2 25.3 42.7 1.3l-2-30.9 19.8-23.9c2.2-2.7 2.9-6.3 1.8-9.6zM413.9 229c-1.7 2-2.5 4.5-2.3 7.1l1.2 19-17.7-7c-2.5-1-5-1-7.5 0l-17.7 7 1.2-19c.2-2.6-.7-5.1-2.3-7.1l-12.1-14.6 18.4-4.7c7.5-1.9 12.5-14.5 16.2-20.5 3.7 5.9 8.8 18.6 16.2 20.5l18.4 4.7-12 14.6zM105.5 93.3c7.6 5.2 17.9-2.4 15.4-11.1-1.2-4.2-4.9-7.2-9.3-7.4-4.3-.2-8.4 2.5-10 6.5-1.6 4.2 0 9.4 3.9 12z" />
      <Path d="M54.5 74.7h119.3V95H54.5z" />
    </Svg>
  );
};

//added
const Calendar: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      {...props}>
      <Path d="M446 40h-46V16c0-8.836-7.163-16-16-16s-16 7.164-16 16v24H144V16c0-8.836-7.163-16-16-16s-16 7.164-16 16v24H66C29.607 40 0 69.607 0 106v340c0 36.393 29.607 66 66 66h380c36.393 0 66-29.607 66-66V106c0-36.393-29.607-66-66-66zm34 406c0 18.778-15.222 34-34 34H66c-18.778 0-34-15.222-34-34V181a5 5 0 015-5h438a5 5 0 015 5z" />
    </Svg>
  );
};

//added
const EquiFax: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      data-name="Layer 1"
      viewBox="0 0 275.4 51.61"
      {...props}>
      <Path d="M271.51 3.23a3.91 3.91 0 013.89 4 3.92 3.92 0 11-7.84 0 3.94 3.94 0 013.93-4zm0 .62a3.27 3.27 0 00-3.17 3.35 3.18 3.18 0 106.36 0 3.26 3.26 0 00-3.17-3.37zm-.74 5.66H270V5.08a7.9 7.9 0 011.25-.1 2.33 2.33 0 011.37.33 1.06 1.06 0 01.41.92 1.1 1.1 0 01-.86 1.08c.39.07.65.42.74 1.07a3.74 3.74 0 00.28 1.09h-.74a3.32 3.32 0 01-.3-1.13.82.82 0 00-.95-.78h-.49zm0-2.45h.51c.58 0 1.08-.21 1.08-.76 0-.39-.28-.78-1.08-.78a3.51 3.51 0 00-.51 0zM0 38.97L8.79 0h34.76l-1.62 7.86H22.81l-1.44 6.58h16.68l-1.71 7.77H19.63l-1.84 8.49h19.66l-1.73 8.27H0zM42.2 16.12C45.76 2.34 55.26 2.46 66.54 2.7c7.73.16 19.71.24 17.58 12.35 0 0-.48 3.44-1.26 7.17H70.69l24.45 29.27H78.91L68.32 38.8A30.82 30.82 0 0157.87 40c-6.41-.24-18.29 0-17.81-11.17a72.06 72.06 0 012.14-12.7m15-1.9a72.76 72.76 0 00-3.37 13.17c-.83 4.63 2.49 6.29 5.7 6.29 2.62 0 6.32-1.55 7.48-4.75a75.42 75.42 0 003.33-13.3c1.18-7.36-5.7-6.29-5.7-6.29-5.51-.37-7.48 4.87-7.48 4.87" />
      <Path d="M90.51 4.36h14.18s-4.54 20-5.52 24.88a4.29 4.29 0 004.48 4.11s5.67.88 6.82-3.78l5.67-25.21h14.4s-5.45 24.94-6.4 28-5.7 7.25-16.51 7.84a52.81 52.81 0 01-8.79-.48L85.9 24.43s3.47-16 4.61-20.07M135.89 4.36h14.49l-7.82 34.54H128.4l7.49-34.54zM162.53 38.9h-14.29l7.52-34.54h31.18l-1.65 6.76h-16.42l-1.56 6.36h14l-1.47 6.63h-13.86l-3.45 14.79zM182.11 38.9h-10l24.35-34.54h17.32l3.45 28 11.64-10.66-11.42-17.34h18.36l5.53 8.79 8.94-8.79h14.07l-18.26 16L258 38.9h-17.7l-6-10.31-9.9 10.31H203l-.67-7.55h-15.11zm10-15.06h9.09l-1.12-11.4z" />
    </Svg>
  );
};

//added

//not used
const hand: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 42.962 78"
      id="foam-hand">
      <Path d="M144.248 61.851a1.524 1.524 0 00-1.523-1.523h-3.047v-7.617a1.524 1.524 0 00-1.52-1.524h-4.57a1.524 1.524 0 100 3.047h3.047v6.094h-3.047a1.524 1.524 0 100 3.047h9.141a1.523 1.523 0 001.519-1.524z" />
      <Path d="M145.009 78h6.855a1.524 1.524 0 001.523-1.523V65.089a12.243 12.243 0 011.286-5.451l1.676-3.351a15.3 15.3 0 001.608-6.814V29.762a6.089 6.089 0 00-9.465-5.068 6.091 6.091 0 00-8.83-2.369 6.087 6.087 0 00-9.126-2.151V6.094a6.094 6.094 0 10-12.187 0v24.989a6.023 6.023 0 00-.82 1.87q-.012.046-.02.094L115.268 45.3a15.2 15.2 0 004.187 13.618 12.048 12.048 0 013.464 8.607v8.952A1.524 1.524 0 00124.443 78h6.857a1.524 1.524 0 000-3.047h-5.332v-7.428a15.075 15.075 0 00-4.357-10.762 12.165 12.165 0 01-3.346-10.9l2.235-12.217a3.042 3.042 0 012.944-2.264h10.143a3.047 3.047 0 110 6.094h-4.57a1.523 1.523 0 00-1.445 2 5.709 5.709 0 01-3.607 7.214 1.524 1.524 0 00.963 2.891 8.767 8.767 0 005.951-9.064h2.517a6.094 6.094 0 009.465 5.194 6.094 6.094 0 0011.339-1.125l.71-2.65v7.538a12.243 12.243 0 01-1.286 5.451l-1.676 3.351a15.3 15.3 0 00-1.608 6.814v9.864h-5.332a1.524 1.524 0 100 3.047zM121.4 28.687V6.094a3.047 3.047 0 016.094 0v20.458l-.477 1.784h-3.577a6.107 6.107 0 00-2.044.351zm8.77-.351l1.1-4.091a3.047 3.047 0 015.887 1.577l-.845 3.152a6.076 6.076 0 00-2.72-.638h-3.417zm8.53 15.249a3.043 3.043 0 01-2.153-3.731l.031-.115a6.09 6.09 0 002.253-8.411l1.265-4.717a3.047 3.047 0 015.885 1.577l-3.548 13.243a3.045 3.045 0 01-3.733 2.154zm16.11-13.031L151.259 43.8a3.047 3.047 0 01-5.887-1.577l3.548-13.243a3.047 3.047 0 115.887 1.577z" />
    </Svg>
  );
};

//added
const Edit: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24">
      <Path d="M0 0h24v24H0z" fill="none" />
      <Path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 000-1.41l-2.34-2.34a.996.996 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
    </Svg>
  );
};

//added
const RecievedReviews: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 14 14"
      {...props}>
      <Path data-name="Path 1278" d="M0 0h14v14H0z" fill="none" />
      <Path
        data-name="Path 1279"
        d="M11.083 1.75H2.917A1.17 1.17 0 001.75 2.917v8.167a1.166 1.166 0 001.167 1.166h8.167a1.17 1.17 0 001.166-1.167V2.917a1.17 1.17 0 00-1.167-1.167zm0 9.333H2.917v-1.75h2.076a2.319 2.319 0 004.025 0h2.065zm0-2.917H8.172a1.167 1.167 0 11-2.333 0H2.917V2.917h8.167z"
        fill={color ? color : '#bababa'}
      />
    </Svg>
  );
};

//usage not found

//added
const SendReviews: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 14 14"
      {...props}>
      <Path data-name="Path 1276" d="M0 0h14v14H0z" fill="none" />
      <Path
        data-name="Path 1277"
        d="M1.173 12.25L13.417 7 1.173 1.75l-.006 4.083L9.917 7l-8.75 1.167z"
        fill="#fff"
      />
    </Svg>
  );
};

//not found in xd
const CloseEye: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 469.44 469.44"
      {...props}>
      <Path d="M231.147 160.373l67.2 67.2.32-3.52c0-35.307-28.693-64-64-64l-3.52.32z"></Path>
      <Path d="M234.667 117.387c58.88 0 106.667 47.787 106.667 106.667 0 13.76-2.773 26.88-7.573 38.933l62.4 62.4c32.213-26.88 57.6-61.653 73.28-101.333-37.013-93.653-128-160-234.773-160-29.867 0-58.453 5.333-85.013 14.933l46.08 45.973c12.052-4.693 25.172-7.573 38.932-7.573zM21.333 59.253l48.64 48.64 9.707 9.707C44.48 145.12 16.64 181.707 0 224.053c36.907 93.653 128 160 234.667 160 33.067 0 64.64-6.4 93.547-18.027l9.067 9.067 62.187 62.293 27.2-27.093L48.533 32.053l-27.2 27.2zM139.307 177.12l32.96 32.96c-.96 4.587-1.6 9.173-1.6 13.973 0 35.307 28.693 64 64 64 4.8 0 9.387-.64 13.867-1.6l32.96 32.96c-14.187 7.04-29.973 11.307-46.827 11.307-58.88 0-106.667-47.787-106.667-106.667 0-16.853 4.267-32.64 11.307-46.933z"></Path>
    </Svg>
  );
};
const MessageOpen: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16.663 15.83"
      {...props}>
      <Path
        d="M18.655,6.832a1.651,1.651,0,0,0-.783-1.416L10.332,1,2.792,5.416A1.659,1.659,0,0,0,2,6.832v8.332A1.671,1.671,0,0,0,3.666,16.83H17a1.671,1.671,0,0,0,1.666-1.666ZM10.332,11,3.45,6.7l6.882-4.033L17.214,6.7Z"
        transform="translate(-2 -1)"
        fill={color}></Path>
    </Svg>
  );
};

const ChannelClosed: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 14.997 14.997"
      {...props}>
      <Path
        d="M17.614,4.858l-1.158-1.4A1.209,1.209,0,0,0,15.5,3H5.5a1.238,1.238,0,0,0-.966.458l-1.15,1.4A1.631,1.631,0,0,0,3,5.916V16.331A1.671,1.671,0,0,0,4.666,18H16.331A1.671,1.671,0,0,0,18,16.331V5.916A1.631,1.631,0,0,0,17.614,4.858ZM10.5,15.081,5.916,10.5H8.832V8.832h3.333V10.5h2.916ZM4.766,4.666l.675-.833h10l.783.833Z"
        transform="translate(-3 -3)"
        fill={color}></Path>
    </Svg>
  );
};

//added
const Instagram: React.FC<Props> = ({width, height}) => {
  return (
    <Svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 551.034 551.034">
      <LinearGradient
        id="a"
        gradientUnits="userSpaceOnUse"
        x1="275.517"
        y1="4.571"
        x2="275.517"
        y2="549.72"
        gradientTransform="matrix(1 0 0 -1 0 554)">
        <Stop offset="0.4" stopColor="#C42B65"></Stop>
        <Stop offset=".9" stopColor="#C42B65"></Stop>
        <Stop offset=".6" stopColor="#DC8E3F"></Stop>
        <Stop offset="1" stopColor="#7024c4"></Stop>
      </LinearGradient>
      <Path
        d="M386.878 0H164.156C73.64 0 0 73.64 0 164.156v222.722c0 90.516 73.64 164.156 164.156 164.156h222.722c90.516 0 164.156-73.64 164.156-164.156V164.156C551.033 73.64 477.393 0 386.878 0zM495.6 386.878c0 60.045-48.677 108.722-108.722 108.722H164.156c-60.045 0-108.722-48.677-108.722-108.722V164.156c0-60.046 48.677-108.722 108.722-108.722h222.722c60.045 0 108.722 48.676 108.722 108.722v222.722z"
        fill="url(#a)"></Path>
      <LinearGradient
        id="b"
        gradientUnits="userSpaceOnUse"
        x1="275.517"
        y1="4.571"
        x2="275.517"
        y2="549.72"
        gradientTransform="matrix(1 0 0 -1 0 554)">
        <Stop offset="0.4" stopColor="#C42B65"></Stop>
        <Stop offset=".9" stopColor="#C42B65"></Stop>
        <Stop offset=".6" stopColor="#DC8E3F"></Stop>
        <Stop offset="1" stopColor="#7024c4"></Stop>
      </LinearGradient>
      <Path
        d="M275.517 133C196.933 133 133 196.933 133 275.516s63.933 142.517 142.517 142.517S418.034 354.1 418.034 275.516 354.101 133 275.517 133zm0 229.6c-48.095 0-87.083-38.988-87.083-87.083s38.989-87.083 87.083-87.083c48.095 0 87.083 38.988 87.083 87.083 0 48.094-38.989 87.083-87.083 87.083z"
        fill="url(#b)"></Path>
      <LinearGradient
        id="c"
        gradientUnits="userSpaceOnUse"
        x1="418.306"
        y1="4.571"
        x2="418.306"
        y2="549.72"
        gradientTransform="matrix(1 0 0 -1 0 554)">
        <Stop offset="0.4" stopColor="#C42B65"></Stop>
        <Stop offset=".9" stopColor="#C42B65"></Stop>
        <Stop offset=".6" stopColor="#DC8E3F"></Stop>
        <Stop offset="1" stopColor="#7024c4"></Stop>
      </LinearGradient>
      <Circle cx="418.306" cy="134.072" r="34.149" fill="url(#c)"></Circle>
    </Svg>
  );
};

const Arrows: React.FC<Props> = ({width, height, color, ...props}) => {
  return (
    <Svg
      width={width}
      height={height}
      color={color}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 77.998 64.665"
      {...props}>
      <Path
        d="M16.3,25,3,38.332,16.3,51.665v-10H39.665V35H16.3ZM63,18.333,49.7,5V15H26.332v6.666H49.7v10Z"
        transform="translate(6 1)"
        fill="#fff"></Path>
    </Svg>
  );
};

// const Flinks: React.FC<Props> = ({ width, height, color, ...props }) => {
//   return (
//     <Svg
//       xmlns="http://www.w3.org/2000/svg"
//       width="84.001"
//       height="31.276"
//       viewBox="0 0 84.001 31.276">
//       <G id="flinks-1" transform="translate(-13.386 0.001)">
//         <Path
//           id="Path_2007"
//           data-name="Path 2007"
//           d="M0,372.278v-2.436H2.012c.018-3.3,1.483-4.942,4.413-4.942a5.451,5.451,0,0,1,1.165.124v2.259a5.635,5.635,0,0,0-.635-.053,2.05,2.05,0,0,0-1.589.53,3.191,3.191,0,0,0-.494,2.065H7.59v2.436H4.854v9.391H2.012v-9.391H0Zm10.326,9.391V365.341h2.842v16.328Zm5.878,0V369.842h2.842v11.827Zm0-13.662v-2.718h2.842v2.718Zm6.037,13.662V370.955a12,12,0,0,1,5.419-1.289,5.414,5.414,0,0,1,3.866,1.289,4.67,4.67,0,0,1,1.394,3.619v7.1H30.078v-7.343a3.293,3.293,0,0,0-.088-.794,1.9,1.9,0,0,0-.353-.671,1.546,1.546,0,0,0-.847-.512,5.187,5.187,0,0,0-1.518-.177,12.059,12.059,0,0,0-2.189.212v9.285H22.241Zm13.539,0V365.412h2.842v8.773l3.972-4.342h3.777l-5.154,5.26,5.684,6.566H43.3l-3.919-4.66-.794.794v3.866H35.78Zm12.109-8.314a3.254,3.254,0,0,1,1.253-2.736,4.988,4.988,0,0,1,3.124-.953,6.4,6.4,0,0,1,3.23.847v2.171a6.421,6.421,0,0,0-2.736-.565c-1.359,0-2.03.335-2.03,1.006a.846.846,0,0,0,.583.777,7.263,7.263,0,0,0,1.412.494,10.333,10.333,0,0,1,1.659.583,3.349,3.349,0,0,1,1.412,1.236,3.931,3.931,0,0,1,.582,2.224,2.994,2.994,0,0,1-1.218,2.454,4.928,4.928,0,0,1-3.195.971,7.35,7.35,0,0,1-3.742-.971v-2.524a5.953,5.953,0,0,0,3.336,1.041,2.877,2.877,0,0,0,1.589-.282,1.013,1.013,0,0,0,.371-.847.952.952,0,0,0-.582-.847,7.119,7.119,0,0,0-1.412-.565c-.547-.159-1.112-.353-1.659-.565a3.335,3.335,0,0,1-1.412-1.077,3.1,3.1,0,0,1-.565-1.871Z"
//           transform="translate(41.008 -357.745)"
//           fill="#fff"
//         />
//         <Path
//           id="Path_2008"
//           data-name="Path 2008"
//           d="M67.23,14.253a43.155,43.155,0,0,0-3.213-3.618c2.274-2.283,4.231-4.26,4.27-4.29A1.363,1.363,0,0,0,66.35,4.427c-.04.04-1.977,2-4.231,4.251-.692-.7-1.4-1.423-2.105-2.125,1.71-1.69,3.282-3.232,4.3-4.211a1.363,1.363,0,1,0-1.9-1.957c-.188.178-2.046,1.977-4.33,4.251C55.793,2.361,53.945.572,53.757.384a1.363,1.363,0,1,0-1.9,1.957c1.018.988,2.59,2.521,4.3,4.211-.7.7-1.414,1.423-2.105,2.125-2.264-2.254-4.2-4.211-4.241-4.251a1.363,1.363,0,0,0-1.937,1.918c.04.04,2,2.017,4.27,4.29a45.223,45.223,0,0,0-3.222,3.618A10.234,10.234,0,0,0,46.986,20.2,11.1,11.1,0,0,0,58.057,31.275h.04A11.1,11.1,0,0,0,69.168,20.2,10.316,10.316,0,0,0,67.23,14.253ZM58.077,8.48c.712.722,1.423,1.433,2.115,2.135-.731.731-1.453,1.453-2.115,2.105-.652-.652-1.374-1.374-2.115-2.105C56.643,9.913,57.355,9.192,58.077,8.48Zm.287,8.353c1.957,1.9,2.066,3.341,2.066,3.341a2.353,2.353,0,0,1-4.705.03c0-.02.1-1.463,2.066-3.371.089-.089.188-.178.287-.277.1.1.2.188.287.277Zm8.076,3.262v.079a8.363,8.363,0,1,1-16.725,0V20.1a7.582,7.582,0,0,1,1.433-4.26,41.355,41.355,0,0,1,2.926-3.272c.722.722,1.423,1.423,2.076,2.066-.089.089-.168.168-.247.237-2.827,2.738-2.9,5.051-2.9,5.3a5.107,5.107,0,0,0,5.051,5.091h.059a5.092,5.092,0,0,0,5.051-5.081c0-.257-.069-2.56-2.9-5.3-.079-.069-.158-.158-.247-.237.643-.643,1.354-1.344,2.076-2.066a43.54,43.54,0,0,1,2.926,3.272A7.514,7.514,0,0,1,66.439,20.095Z"
//           transform="translate(-33.598 0)"
//           fill="#b9e5fb"
//         />
//         <G
//           id="Repeat_Grid_1"
//           data-name="Repeat Grid 1"
//           transform="translate(13.386 -0.001)"
//           clip-path="url(#clip-path)">
//           <G id="Group_2467" data-name="Group 2467" transform="translate(0 0)">
//             <Path
//               id="Path_2009"
//               data-name="Path 2009"
//               d="M141.347,141.244h0Zm0,6.01ZM143.69,136.153Zm-2.363,5.091Zm.01-8.709c.514-.494,1.186-1.166,1.937-1.918-.5-.494-1.176-1.157-1.937-1.918-.761.751-1.433,1.423-1.937,1.918C140.161,131.369,140.833,132.031,141.337,132.535Zm1.374,7.344a1.367,1.367,0,0,0-1.364-1.364h-.02a1.364,1.364,0,0,0-.02,2.728h.059A1.369,1.369,0,0,0,142.711,139.88Z"
//               transform="translate(-130.265 -115.978)"
//               fill="#00ace4"
//               opacity="0.8"
//             />
//             <Path
//               id="Path_2010"
//               data-name="Path 2010"
//               d="M148.659,148.337c-.079-.069-.158-.158-.247-.237-.761.751-1.423,1.414-1.937,1.918.1.1.2.2.287.277,1.957,1.9,2.066,3.341,2.066,3.341A2.373,2.373,0,0,1,146.474,156h-.01a1.364,1.364,0,0,0-.02,2.728h.059a5.092,5.092,0,0,0,5.051-5.081C151.555,153.388,151.486,151.085,148.659,148.337Z"
//               transform="translate(-135.401 -133.46)"
//               fill="#00ace4"
//               opacity="0.9"
//             />
//             <Path
//               id="Path_2011"
//               data-name="Path 2011"
//               d="M60.291,47.327c-.672.682-1.315,1.344-1.9,1.957.722.722,1.423,1.423,2.076,2.066.5-.494,1.176-1.157,1.937-1.918C61.744,48.78,61.022,48.058,60.291,47.327Zm-8.086-6.2a1.36,1.36,0,0,0-.01,1.928c.04.04,2,2.017,4.27,4.3.593-.623,1.236-1.285,1.9-1.957-2.254-2.264-4.191-4.221-4.231-4.26A1.369,1.369,0,0,0,52.2,41.129Z"
//               transform="translate(-51.324 -36.71)"
//               fill="#00ace4"
//               opacity="0.8"
//             />
//             <Path
//               id="Path_2012"
//               data-name="Path 2012"
//               d="M102.825,89.828,100.9,87.9c-.662.672-1.3,1.334-1.9,1.957l1.928,1.928C101.511,91.172,102.153,90.51,102.825,89.828Zm2.1,20.66Z"
//               transform="translate(-93.858 -79.211)"
//               fill="#00ace4"
//               opacity="0.8"
//             />
//             <G
//               id="Group_2466"
//               data-name="Group 2466"
//               transform="translate(4.43)"
//               opacity="0.95">
//               <Path
//                 id="Path_2013"
//                 data-name="Path 2013"
//                 d="M94.112.384a1.363,1.363,0,0,0-1.9,1.957c1.018.988,2.59,2.521,4.3,4.211.662-.662,1.315-1.3,1.928-1.928C96.158,2.361,94.3.562,94.112.384Zm8.373,8.3c-.692-.7-1.4-1.423-2.105-2.125-.633.623-1.285,1.275-1.928,1.928.712.722,1.423,1.433,2.115,2.135C101.2,9.973,101.852,9.31,102.484,8.688Z"
//                 transform="translate(-91.799 0.001)"
//                 fill="#00ace4"
//                 opacity="0.95"
//               />
//             </G>
//             <Path
//               id="Path_2014"
//               data-name="Path 2014"
//               d="M182.3,91.785l1.928-1.928c-.593-.623-1.236-1.285-1.9-1.957L180.4,89.828C181.072,90.51,181.715,91.172,182.3,91.785Z"
//               transform="translate(-167.212 -79.211)"
//               fill="#00ace4"
//               opacity="0.8"
//             />
//             <G
//               id="Repeat_Grid_2"
//               data-name="Repeat Grid 2"
//               transform="translate(5.981 4.023)"
//               clip-path="url(#clip-path-2)">
//               <G transform="translate(-5.981 -4.023)">
//                 <Path
//                   id="Path_2015"
//                   data-name="Path 2015"
//                   d="M122.782,41.1a1.36,1.36,0,0,0-1.928.01c-.04.04-1.977,2-4.231,4.251L114.7,47.283c-.731.731-1.453,1.453-2.115,2.105-.761.751-1.433,1.423-1.937,1.918-.089.089-.168.168-.247.237-2.827,2.738-2.9,5.051-2.9,5.3a5.107,5.107,0,0,0,5.051,5.091,1.364,1.364,0,0,1,.02-2.728h.01a2.367,2.367,0,0,1-2.353-2.333c0-.02.1-1.463,2.066-3.371.089-.089.188-.178.287-.277.514-.494,1.186-1.166,1.937-1.918.643-.643,1.354-1.344,2.076-2.066l1.928-1.928c2.274-2.283,4.231-4.26,4.27-4.29a1.352,1.352,0,0,0-.01-1.928Zm-10.191,4.063,1.928-1.928c-.662-.662-1.315-1.3-1.928-1.928-.623.613-1.275,1.265-1.928,1.928C111.3,43.863,111.948,44.505,112.591,45.158Z"
//                   transform="translate(-101.519 -36.677)"
//                   fill="#00ace4"
//                   opacity="0.8"
//                 />
//               </G>
//             </G>
//             <Path
//               id="Path_2016"
//               data-name="Path 2016"
//               d="M64.325.414A1.36,1.36,0,0,0,62.4.384c-.188.178-2.046,1.977-4.33,4.251-.623.613-1.275,1.265-1.928,1.928-.7.7-1.414,1.423-2.105,2.125-.662.672-1.3,1.334-1.9,1.957a43.157,43.157,0,0,0-3.213,3.618A10.311,10.311,0,0,0,46.987,20.2,11.1,11.1,0,0,0,58.058,31.275h.04a1.364,1.364,0,0,0-.01-2.728h-.01a8.38,8.38,0,0,1-8.363-8.373V20.1a7.582,7.582,0,0,1,1.433-4.26,41.356,41.356,0,0,1,2.926-3.272c.583-.613,1.226-1.275,1.9-1.957.682-.7,1.394-1.414,2.115-2.135l1.928-1.928c1.71-1.69,3.282-3.232,4.3-4.211a1.388,1.388,0,0,0,.01-1.928Z"
//               transform="translate(-46.986 0.001)"
//               fill="#00ace4"
//               opacity="0.8"
//             />
//             <Path
//               id="Path_2017"
//               data-name="Path 2017"
//               d="M155.718,111.218A43.152,43.152,0,0,0,152.5,107.6l-1.928,1.928A41.346,41.346,0,0,1,153.5,112.8a7.58,7.58,0,0,1,1.433,4.251v.079a8.38,8.38,0,0,1-8.363,8.373h-.01a1.364,1.364,0,0,0-.01,2.728h.04a11.1,11.1,0,0,0,11.071-11.071A10.275,10.275,0,0,0,155.718,111.218Z"
//               transform="translate(-135.492 -96.964)"
//               fill="#00ace4"
//               opacity="0.95"
//             />
//           </G>
//         </G>
//       </G>
//     </Svg>
//   );
// };

export {
  FACodeVerificationIcon,
  InvertedArrow,
  GetPreQualified,
  CarfaxIcon,
  Shield,
  Tick_goldbg,
  TestDriveIcon,
  MultiPointIcon,
  TapIcon,
  Arrows,
  Wrong,
  ReLoad,
  MessageOpen,
  ChannelClosed,
  CameraUpload,
  GreenTick,
  Refresh,
  ArrowBack,
  BackLicense,
  Send,
  EditIcon,
  EditCustom,
  PlusInCircle,
  DotsSmall,
  LineSmall,
  Locations,
  Names,
  SellCross,
  WhiteLock,
  Notifications,
  Camera,
  Plus,
  IGot,
  Gas,
  FilterIcon,
  Search,
  DriveType,
  SettingIcon,
  Vin,
  NumberPlate,
  LocationSpecifaction,
  Transmission,
  CarPaint,
  Seat,
  Favorite,
  FillFavorite,
  Arrow,
  CheckGreen,
  CashIcon,
  WhiteValidation,
  BellIcon,
  Flat,
  Add,
  EquiMain,
  Close,
  Hamburger,
  Star,
  Checked,
  TickWhite,
  UnChecked,
  Error,
  Success,
  Uploadsignature,
  Opendigisign,
  Bin,
  hand,
  Google,
  Twitter,
  Instagram,
  Facebook,
  Tick,
  PipelineFiltr,
  // Garage,
  GarageIcon,
  ShareIcon,
  Live,
  List,
  PinkTick,
  Searchw,
  CrackedFavorite,
  Engine,
  Switch,
  MarketPlaceIcon,
  Signature,
  Person,
  Lock,
  Location,
  Eye,
  Upload,
  ErrorOutLine,
  Listing,
  Cross,
  Edit,
  EquiFax,
  FeedBack,
  Info,
  TestDriveSuccessIcon,
  Calendar,
  RecievedReviews,
  ShowFullScreen,
  PersonImage,
  DeliveryIcon,
  CloseEye,
  MUVLogo,
  SendReviews,
  EquifaxLogo,
  CarEngine,
  Phone,
  Chat,
  BellWhite,
  MUVLogoCircle,
  Pickup,
  Dropoff,
  Home,
  Calender,
  Dashboard,
  MasterClass,
  Pipeline,
  Settings,
  Logout,
  Dice,
  DoneIcon,
  Hand,
  Edit1,
  AddCircle,
  Profile,
  Mycar,
  Chat1,
  MarketPlace,
  Check,
  Bell,
  Next,
  Forward,
  UnCheck,
  Favorite1,
  PlusFull,
  MuvologistChat,
  FilterMuv,
  Delete,
  Undo,
  PendingCheck,
  ArrowRight,
  OpenNew,
  ArrowWhite,
  UnLocked,
  Locked,
  Truck,
  SpeedoMeter,
  Line,
  Favorite24,
  PlayIcon,
  dolarSign,
  Lookingpurchase,
  Timer,
  Communicated,
  Sell,
  Purchase,
  Logo,
  ReviewIcon,
  Attachment,
  GoldenTick,
  SharedDocument,
  CrosswithCircle,
  LocationPin,
  NoteIcon,
  Flinks,
  Range,
  Onfidos,
  CalenderInfo,
  Reminder,
  PaymentReminder,
  ListingInfo,
  ExpiryDate,
  DecideLater,
  crossToast,
  errorToast,
  warningToast,
  successToast,
  infoToast,
  SimpleLock,
  redDot,
  redArrowUp,
  greenArrowUp,
  dolar,
  CustomerSupport,
  VersionsUpdate,
  shieldLicenseSell,
  RatingStar,
  home,
  joinedIcon,
  languageSpeech,
  VenddorVerified,
  GarageEmptyIcon,
  FavouriteEmptyIcon,
  TransactionEmptyIcon,
  ListingEmptyIcon,
  EmptyIcon,
  YesWhite,
  InfoGray,
};
