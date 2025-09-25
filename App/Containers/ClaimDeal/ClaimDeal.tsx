import React, {useState} from 'react';
import {ScrollView, StyleSheet, Switch, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  ConfirmationModel,
  DatePicker,
  Header,
  Image,
  Loader,
  Modal,
  TextInput,
} from '../../Components';
import {
  dateFormat,
  FONT_SIZE,
  FunnelTypes,
  NotificationType,
  PipeLineType,
  Toast_Types,
} from '../../Constants';
import {setNotificationPayload} from '../../Utilities/notification-handler';

import LinearGradient from 'react-native-linear-gradient';
import {PipeLineActions, VehicleActions} from '../../Constants/ActionNames';
import {getWebBaseUrl} from '../../Constants/BaseUrl';
import {ERROR_MESSAGE} from '../../Constants/ErrorMessages';
//eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {catchError, getCommaSeparatedValue} from '../../Utilities';

export interface Props {
  navigation?: any;
  route?: any;
}

const ClaimDeal: React.FC<Props> = ({navigation, route}) => {
  const selectedPipelineMember = useSelector(
    (state: IState) => state?.pipeline?.selectedPipelineMember
  );
  const pipeLineDetailInProcess = useSelector(
    (state: IState) => state?.pipeline?.pipeLineDetailInProcess
  );

  const listingToggle = useSelector(
    (state: IState) => state?.pipeline?.listingToggle?.loading
  );
  const user = useSelector((state: IState) => state?.user?.user);

  const payload = useSelector(
    (state: IState) => state?.pipeline?.pipeLineOverView?.payload
  );

  const {
    pipelineItem,
    dealType,
    isList,
    userId,
    isValidDate,
    isDelist,
    apiPayload,
    price,
  } = route?.params;
  let item = pipelineItem?.garageItem;
  let venddor = pipelineItem?.assignedUser;
  const memberEmail = useSelector(
    (state: IState) =>
      state?.pipeline?.pipeLineOverViewDetails?.data?.member?.email
  );
  const [listingModalVisible, setListingModel] = useState(false);
  const [lisitngExpired, setListingExpired] = useState(!isValidDate);
  const [isAlert, setIsAlert] = useState(!lisitngExpired);
  const [listingStartDate, setlistingStartDate] = useState();
  const [listingEndDate, setlistingEndDate] = useState();
  const [loader, setLoader] = useState(false);
  const [inprocess, setInprocess] = useState(
    pipelineItem?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase ||
      pipelineItem?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade
  );
  const [isVenddeVember, setisVenddeVember] = useState(
    memberEmail === 'venddemember@gmail.com' ||
      memberEmail === 'garage@vendde.com'
  );
  const dispatch = useDispatch();

  const closeListingModal = () => {
    setListingModel(false);
  };
  const Row = ({image, name, title}: any) => {
    return (
      <View style={styles.rowView}>
        <Image
          circular
          placeHolderType={'User'}
          loaderType={'ActivityIndicator'}
          source={{uri: image}}
        />
        <Text style={styles.name}>{name}</Text>
        <Text style={[styles.title]}>{title}</Text>
      </View>
    );
  };

  const submitDeal = () => {
    if (pipelineItem?.pipeLineDealStatus?.garagePipelineStatusId <= 3) {
      setListingModel(false);
      setLoader(true);
      let newData = {...pipelineItem};
      newData.dealerId = newData?.dealerId ? null : userId;
      newData.inProcess = dealType === PipeLineType.Garage ? false : true;
      let notification = setNotificationPayload(
        user,
        pipeLineDetailInProcess?.data?.member,
        newData,
        NotificationType?.TradePurcchaseVenddealerClaim,
        true
      );
      dispatch(
        PipeLineActions.setDealRequest(
          {pipeLineDetailId: pipelineItem?.id},
          newData,
          onSuccess,
          pipelineItem?.dealerId ? {} : notification
        )
      );
    } else {
      dispatch(PipeLineActions.pipeLineOverViewRequest(payload, false));
      catchError(
        `The deal cannot be ${
          pipelineItem?.dealerId ? 'released' : 'claimed'
        } at this stage`
      );
    }
  };

  const isVehicleListed = () => {
    return pipelineItem?.listedVehicle?.vehicleStatus === 3;
  };
  const onSuccess = (id = 0) => {
    if (isDelist) {
      //dont remove this other wise list/delist alert will show on claim deal
      onSuccessList(isVehicleListed());
      catchError(
        !isList
          ? 'You have successfully delisted this vehicle.'
          : 'You have successfully listed this vehicle.',
        Toast_Types?.success
      );
      dispatch(VehicleActions?.onReloadMarketPlace());
    }

    if (id === 1) {
      navigation.goBack();
    } else {
      dispatch(PipeLineActions?.pipeLineOverViewRequest(payload, false));
      navigation.navigate(ROUTE.MUVERPIPELINEGARAGE);
    }
  };
  const generateSharedLink = (garage: any, listingId: any) => {
    let url = '';
    let baseUrl = getWebBaseUrl();
    url = baseUrl + 'marketPlace/';
    let link =
      url +
      listingId +
      '-' +
      garage?.year +
      '-' +
      garage?.makeName +
      '-' +
      garage?.modelName;
    return link;
  };
  /**
   * On api succcess of List Vehicle send mail to member
   */
  const onSuccessList = (listVehicle: any) => {
    let link = generateSharedLink(
      pipelineItem?.garageItem,
      pipelineItem?.listedVehicle?.listingId
    );
    let emailPayload = {
      garageId: pipelineItem?.garageId,
      navLink: link,
      yearMakeModel:
        pipelineItem?.garageItem?.year +
        '-' +
        pipelineItem?.garageItem?.makeName +
        '-' +
        pipelineItem?.garageItem?.modelName,
      listedBy: pipelineItem?.garageId?.listedById,
      toUserEmail: memberEmail,
      isListVehicle: !listVehicle,
    };
    dispatch(PipeLineActions.sendEmailRequest(emailPayload));
  };
  const selectedDate = (started: any, ended: any) => {
    return (
      <View style={styles?.dateView}>
        <Text style={styles?.dateStyle}>{started}</Text>
        <Text style={styles?.dateStyle}>{ended}</Text>
      </View>
    );
  };
  const lisitingDuration = () => {
    return (
      <View style={styles?.lisitingDuration}>
        <View style={styles?.lisitngDuration}>
          <Text style={styles?.textStyle}>Listing Duration</Text>
        </View>
        {selectedDate('Started Date', 'Ended Date')}
        {selectedDate(
          dateFormat(pipelineItem?.listedVehicle?.listingStartDate),
          dateFormat(pipelineItem?.listedVehicle?.listingEndDate)
        )}
      </View>
    );
  };

  const expiredDuration = () => {
    return (
      <View style={styles?.durationExpired}>
        <Text style={styles?.durationTextExpired}>
          Listing Duration has been expired and vehicle has been delisted.
          Please select a new listing duration to list the vehicle.
        </Text>
      </View>
    );
  };

  const toggleIsAlertsSwitch = () => {
    setIsAlert(!isAlert);
  };

  const startDate = (val: any) => {
    setlistingStartDate(val);
  };

  const endDate = (val: any) => {
    setlistingEndDate(val);
  };

  ///ToDo ///  remove input from
  const EditDates = () => {
    return (
      <View style={styles?.textInputViewStyle}>
        <DatePicker
          selectedDate={
            lisitngExpired
              ? new Date()
              : new Date(
                  listingStartDate
                    ? listingStartDate
                    : pipelineItem?.listedVehicle?.listingStartDate
                )
          }
          disabled={isAlert || isVenddeVember}
          style={[styles.datePicker]}
          onPressSave={startDate}
          minimumDate={new Date()}>
          <TextInput
            containerStyle={styles.textInputContainer}
            title={'Start Date  '}
            keyboardType={'numeric'}
            placeholder={dateFormat(
              listingStartDate
                ? listingStartDate
                : pipelineItem?.listedVehicle?.listingStartDate
            )}
            disabled={true}
            placeholderTextColor={Colors.placeHolder}
            style={styles.textInputView}
          />
        </DatePicker>
        <DatePicker
          selectedDate={
            lisitngExpired
              ? new Date()
              : new Date(
                  listingEndDate
                    ? listingEndDate
                    : pipelineItem?.listedVehicle?.listingEndDate
                )
          }
          style={[styles.datePicker]}
          onPressSave={endDate}
          disabled={isAlert || isVenddeVember}
          minimumDate={new Date()}>
          <TextInput
            containerStyle={[styles.textInputContainer]}
            title={'End Date  '}
            disabled={true}
            keyboardType={'numeric'}
            placeholder={dateFormat(
              listingEndDate
                ? listingEndDate
                : pipelineItem?.listedVehicle?.listingEndDate
            )}
            placeholderTextColor={Colors.placeHolder}
            style={styles.textInputView}
          />
        </DatePicker>
      </View>
    );
  };
  const continueWithListingDuration = () => {
    return (
      <View style={styles?.switchViewStyle}>
        <Text style={styles?.exitingListingTextStyle}>
          continue with existing listing duration.
        </Text>
        <Switch
          style={styles?.switch}
          trackColor={{
            false: Colors.switch_track_false,
            true: Colors.lightOrange,
          }}
          disabled={isVenddeVember}
          thumbColor={Colors.switch_thumnail}
          ios_backgroundColor={Colors.ios_switchBackground}
          onValueChange={toggleIsAlertsSwitch}
          value={isAlert}
        />
      </View>
    );
  };
  const _MS_PER_DAY = 1000 * 60 * 60 * 24;

  // a and b are javascript Date objects
  function dateDiffInDays(a: any, b: any) {
    // Discard the time and time-zone information.
    const utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    const utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
    return Math.floor((utc2 - utc1) / _MS_PER_DAY);
  }

  const onToggleListing = () => {
    let listedVehicle = {
      ...pipelineItem?.listedVehicle,
      vehicleStatus: isValidDate
        ? pipelineItem?.listedVehicle?.vehicleStatus === 3
          ? 4
          : 3
        : 3,
      listingStartDate: listingStartDate
        ? listingStartDate
        : pipelineItem?.listedVehicle?.listingStartDate,
      listingEndDate: listingEndDate
        ? listingEndDate
        : pipelineItem?.listedVehicle?.listingEndDate,
    };
    const a = new Date(listedVehicle.listingStartDate),
      b = new Date(listedVehicle.listingEndDate),
      difference = dateDiffInDays(a, b);
    let newPayload = {
      ...pipelineItem,
      listedVehicle: listedVehicle,
    };

    if (!isList) {
      dispatch(
        PipeLineActions.listingToggleRequest(newPayload, apiPayload, onSuccess)
      );
      return;
    }
    if (isList || lisitngExpired) {
      if (
        new Date(listedVehicle?.listingEndDate).getTime() >=
        new Date(listedVehicle?.listingStartDate).getTime()
      ) {
        if (
          new Date(listedVehicle?.listingEndDate).getTime() >=
          new Date().getTime()
        ) {
          if (isVenddeVember) {
            dispatch(
              PipeLineActions.listingToggleRequest(
                newPayload,
                apiPayload,
                onSuccess
              )
            );
          } else {
            if (difference <= 30) {
              dispatch(
                PipeLineActions.listingToggleRequest(
                  newPayload,
                  apiPayload,
                  onSuccess
                )
              );
            } else {
              catchError(ERROR_MESSAGE.DATE_LIMIT_EXCEEDS, Toast_Types.error);
            }
          }
        } else {
          catchError(ERROR_MESSAGE.INVALID_DATE, Toast_Types.error);
        }
      } else {
        catchError(ERROR_MESSAGE.START_DATE_LIMIT, Toast_Types.error);
      }
    } else {
      dispatch(
        PipeLineActions.listingToggleRequest(newPayload, apiPayload, onSuccess)
      );
    }
  };
  const rightComponent = () => {
    return (
      <View style={styles?.nestedTitleView}>
        <Text style={styles.text1}>
          ${getCommaSeparatedValue(price || 0, true, 2)}
        </Text>
        <Text style={styles.text2}>
          {getCommaSeparatedValue(item?.milage || '') || 0} Km
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header
        style={styles?.headerStyle}
        type={'Setting_Header'}
        title={item.year + ' ' + item.makeName + ' ' + item.modelName}
        titleStyle={styles?.titleStyle}
        isNestedTitle={item?.trimName}
        rightComponent={rightComponent()}
        onBackPress={navigation.goBack}
      />
      <ScrollView
        contentContainerStyle={styles.contentContainerStyle}
        style={styles.container}
        keyboardShouldPersistTaps={'handled'}>
        <Loader fullScreen loading={listingToggle} />
        <Image
          style={styles.topImage}
          placeHolderType={'User'}
          loaderType={'ActivityIndicator'}
          source={{uri: item.singleImagePath}}
        />
        <LinearGradient colors={[Colors.skeletonBackground, Colors.darkBlack]}>
          {!isDelist ? (
            <View
              style={{
                height: responsiveHeight(40),
                padding: responsiveFontSize(3),
              }}>
              <Text style={[styles.heading, {paddingLeft: responsiveWidth(1)}]}>
                {'Parties Involved'}
              </Text>
              <Row
                image={selectedPipelineMember?.profilePicture}
                name={selectedPipelineMember.name}
                title={inprocess ? 'Purchasing Member' : 'Selling Member'}
              />
              {venddor.firstName && (
                <Row
                  image={venddor?.imageUrl}
                  name={venddor?.firstName + ' ' + venddor?.lastName}
                  title={
                    inprocess
                      ? 'Listing / Purchasing Venddor'
                      : 'Listing / Selling Venddor'
                  }
                />
              )}
            </View>
          ) : (
            <View style={styles.middleView}>
              {lisitingDuration()}
              {lisitngExpired ? (
                <View>
                  {expiredDuration()}
                  {EditDates()}
                </View>
              ) : (
                isList && (
                  <View style={[isVenddeVember ? styles.disableLayout : null]}>
                    {continueWithListingDuration()}
                    {EditDates()}
                  </View>
                )
              )}
            </View>
          )}
          <View style={styles.questionView}>
            {isDelist ? (
              <Text style={styles.question}>
                {'Do you want to ' +
                  (isList ? 'List' : 'Delist') +
                  ' this Vehicle?'}
              </Text>
            ) : (
              <Text style={styles.question}>
                {'Do you want to ' +
                  (pipelineItem?.dealerId ? 'Release' : 'Claim') +
                  ' this deal?'}
              </Text>
            )}
          </View>
        </LinearGradient>
        <View style={styles.bottomView}>
          <Button
            loading={loader}
            title={'YES'}
            onPress={() => {
              isDelist ? onToggleListing() : submitDeal();
              // setListingModel(true);
            }}
            style={styles.bottomBtn}
            titleStyle={styles.buttonTitle}
          />
          <Button
            title={'NO'}
            onPress={navigation.goBack}
            style={styles.bottomBtn}
            titleStyle={styles.buttonTitle}
          />
        </View>
      </ScrollView>
      <Modal closeModal={closeListingModal} visible={listingModalVisible}>
        <ConfirmationModel
          type={
            isDelist
              ? isList
                ? 'List Vehicle'
                : 'Delist Vehicle'
              : pipelineItem?.dealerId
              ? 'Release deal'
              : 'Claim deal'
          }
          closeModal={closeListingModal}
          data={
            isDelist
              ? 'Are you sure you want to ' +
                (isList ? 'List this Vehicle' : 'Delist this Vehicle')
              : 'Are you sure you want to ' +
                (pipelineItem?.dealerId ? 'Release' : 'Claim') +
                ' this deal?'
          }
          OkPressed={isDelist ? onToggleListing : submitDeal}
        />
      </Modal>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
  contentContainerStyle: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
  headerStyle: {
    padding: responsiveHeight(1),
    backgroundColor: Colors.optionsView,
  },
  titleStyle: {
    fontSize: FONT_SIZE.large,
  },
  middleView: {minHeight: responsiveHeight(35), marginTop: responsiveHeight(4)},
  text1: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
  },
  text2: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.light,
  },
  buttonTitle: {
    fontFamily: Fonts.bold,
  },
  datePicker: {
    width: responsiveWidth(45),
    marginLeft: responsiveWidth(3),
  },
  bottomView: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: responsiveHeight(4),
  },
  bottomBtn: {
    width: responsiveWidth(50),
    borderRadius: 0,
    borderRightWidth: 1,
    backgroundColor: Colors.primaryBorderColor,
    borderColor: 'grey',
  },
  cross: {
    position: 'absolute',
    zIndex: 20,
    top: responsiveHeight(3),
    right: responsiveWidth(2),
    padding: responsiveWidth(5),
  },
  button: {
    marginTop: responsiveHeight(5),
  },
  heading: {
    paddingLeft: responsiveWidth(5),
    fontFamily: Fonts.bold,
    color: Colors.white,
    textTransform: 'capitalize',
    fontSize: FONT_SIZE.large,
  },
  nestedTitleView: {
    width: responsiveWidth(25),
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: '2%',
    marginRight: '30%',
  },
  rowView: {
    flexDirection: 'row',
    marginTop: responsiveHeight(2),
  },
  row: {
    flexDirection: 'row',
  },
  rowText: {
    paddingLeft: responsiveWidth(5),
    backgroundColor: Colors.optionsView,
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
  },

  title: {
    fontSize: FONT_SIZE.small,
    marginTop: responsiveHeight(1),
    textTransform: 'capitalize',
    width: responsiveWidth(50),
    color: Colors.halfWhite,
  },
  text: {
    width: responsiveWidth(40),
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    marginTop: responsiveHeight(1),
    textTransform: 'capitalize',
  },
  questionView: {
    height: responsiveHeight(6),

    width: responsiveWidth(100),
    alignItems: 'center',
    justifyContent: 'center',
  },
  question: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    textTransform: 'capitalize',
    textAlign: 'center',
  },
  name: {
    color: Colors.white,
    marginHorizontal: responsiveWidth(2),
    fontSize: FONT_SIZE.medium,
    maxWidth: responsiveWidth(37),
    fontFamily: Fonts.bold,
    marginTop: responsiveHeight(1),
    textTransform: 'capitalize',
  },
  topImage: {
    width: responsiveWidth(100),
    height: responsiveHeight(30),
  },
  lisitingDuration: {
    height: responsiveHeight(10),
    backgroundColor: Colors?.primaryBorderColor,
    marginTop: responsiveHeight(2),
    borderWidth: responsiveFontSize(0.3),
    width: responsiveWidth(95),
    alignSelf: 'center',
    borderColor: Colors?.primaryBorderColor,
    marginBottom: responsiveHeight(2),
    elevation: responsiveFontSize(2),
    flexDirection: 'row',
    justifyContent: 'center',
  },
  textStyle: {
    color: Colors?.white,
    textTransform: 'uppercase',
    fontFamily: Fonts.bold,
    paddingLeft: responsiveWidth(2),
  },
  dateStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.ls,
    marginTop: responsiveHeight(2),
  },
  dateView: {
    flex: 1,
    flexDirection: 'column',
  },
  lisitngDuration: {
    flex: 2,
    justifyContent: 'center',
  },
  durationExpired: {
    width: responsiveWidth(100),
    backgroundColor: Colors.ErrorColor,
    marginTop: responsiveHeight(2),
  },
  durationTextExpired: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
    textAlign: 'center',
    fontSize: FONT_SIZE.small,
    width: responsiveWidth(90),
    alignSelf: 'center',
  },

  textInputView: {
    borderWidth: 1,
    borderColor: Colors?.optionsView,
    borderRadius: 3,
    height: responsiveHeight(5),
    fontSize: responsiveFontSize(1.6),
    color: Colors?.white,
    backgroundColor: Colors.darkBlack,
    width: responsiveWidth(25),
  },
  textInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textInputViewStyle: {
    flexDirection: 'row',
    width: responsiveWidth(90),
    alignSelf: 'center',
    marginTop: responsiveHeight(3),
    marginBottom: responsiveHeight(5),
  },
  switch: {
    marginLeft: responsiveWidth(4),
    bottom: responsiveHeight(0.5),
  },
  switchViewStyle: {
    flexDirection: 'row',
    width: responsiveWidth(90),
    alignSelf: 'center',
    marginTop: responsiveHeight(2),
  },
  exitingListingTextStyle: {
    color: Colors?.white,
  },
  disableLayout: {
    opacity: 0.2,
  },
});

export default ClaimDeal;
