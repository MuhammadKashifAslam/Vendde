import React, {useEffect, useRef, useState} from 'react';
import {
  FlatList,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  ArrowButton,
  CancelOrderRequest,
  GradientButton,
  Modal,
  VehcilesList,
} from '..';
import {ConfirmationSheet, Loader} from '../../Components';
import {FONT_SIZE, FunnelTypes, ICON_SIZE} from '../../Constants';
import {FunnelActions, VehicleActions} from '../../Constants/ActionNames';
import useSafeAreaStyle from '../../CustomHooks/safeAreaStyle';
import {SimpleLock} from '../../Images/SVGIcons/SvgIcons';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUSNew,
  PADDINGBOTTOMNAVIGATIONBAR,
  ROW,
} from '../../Themes/Helpers';
import {
  funnelStatus,
  getCommaSeparatedValue,
  keyExtractor,
} from '../../Utilities';
import Button from '../Button/Button';
export interface Props {
  price?: any;
  translucent?: boolean;
  step?: any;
  stepStyle?: any;
  onPressArrow?: any;
  navigation?: any;
  item?: any;
  firstItem?: any;
  secondItem?: any;
  style?: StyleProp<ViewStyle>;

  stepList?: any;
  headerTitle?: string;
  withHeader?: boolean;
  goBack?(): void;
  isTrade?: boolean;
  type?: boolean;
  from?: any;
  firstItemLoader?: any;
  secondItemLoader?: any;
}

const FunnelHeader: React.FC<Props> = ({
  price,
  step,
  navigation,
  stepStyle,
  firstItem,
  secondItem,
  stepList,
  style,
  headerTitle,
  withHeader,
  goBack,
  isTrade,
  type,
  from,
  firstItemLoader,
  secondItemLoader,
}) => {
  const dispatch = useDispatch();
  const refRBSheett = useRef<RBSheet>();
  const [stepNumber, setStepNumber] = useState(0);
  const selectedItem = useRef(null);
  const cancelSheetRef = useRef(false);
  const cancelOrderResponse = useSelector(
    (state: IState) => state?.funnel?.cancelOrderFunnel
  );
  const [modalVisible, setmodalVisible] = useState(false);
  const roleId = useSelector((state: IState) => state?.user?.user?.roleId);
  const cancelOrderFunnel = useSelector(
    (state: IState) => state?.funnel?.cancelOrderFunnel
  );
  useEffect(() => {
    stepList.map((item, index) => {
      if (item?.name === step) {
        setStepNumber(item?.id);
      }
      return item;
    });
  });

  const safeAreaStyle = useSafeAreaStyle();
  const PRICE = isTrade
    ? price !== undefined
      ? `${getCommaSeparatedValue(price)}`
      : 0
    : price === 'NaN'
    ? 0
    : price;

  const onArrowPress = () => {
    setlistshow(!listshow);
  };

  const [listshow, setlistshow] = useState(false);

  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        disabled={item.name !== step}
        onPress={onArrowPress}
        style={[
          styles.stepListItem,
          item.name === step ? styles.selectedItemColor : null,
        ]}>
        <Text
          style={[
            styles.stepListItemText,
            stepNumber >= index + 1 ? styles.darkText : {},
          ]}>
          {item.name}
        </Text>
        {item.name !== step && item?.id < stepNumber ? (
          <SimpleLock
            width={ICON_SIZE.s}
            height={ICON_SIZE.s}
            color={Colors.lightText}
          />
        ) : null}
      </TouchableOpacity>
    );
  };
  const OpenCloseCancelSheet = () => {
    cancelSheetRef.current = !cancelSheetRef.current;
  };

  const openRequestToSubmitModal = () => {
    selectedItem.current = secondItem ? secondItem : firstItem;

    setmodalVisible(true);
  };

  const cancelOrder = () => {
    if (cancelSheetRef.current !== true) {
      refRBSheett.current.open();
    }
  };

  const closeRemoveSheet = () => {
    cancelSheetRef.current = !cancelSheetRef.current;
    if (cancelSheetRef.current !== false) {
      refRBSheett.current.close();
    }
    cancelSheetRef.current = !cancelSheetRef.current;
  };
  const onSuccess = () => {
    selectedItem.current = null;
    refRBSheett.current.close();

    // navigation.goBack();
    firstItem
      ? secondItem?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase ||
        firstItem?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase
        ? navigation.navigate(ROUTE.MYCARS, {screen: ROUTE.MyFavouriteVehicles})
        : navigation.navigate(ROUTE.MYCARS, {screen: ROUTE.Garage})
      : //navigation.navigate(ROUTE.MYCARS)
        navigation.navigate(ROUTE.MYCARS, {screen: ROUTE.MyFavouriteVehicles});

    dispatch(VehicleActions.addVehicleFromRequest(''));
  };
  const onPressCancel = () => {
    // setshowCancelOrderSheet(false);

    if (!selectedItem.current?.orderFunnel) {
      selectedItem.current = secondItem?.orderFunnel ? secondItem : firstItem;
    }
    let payload = {
      id: selectedItem.current?.orderFunnel?.orderFunnelId,
    };
    let garageId = {garageId: selectedItem.current?.garageId};

    dispatch(
      FunnelActions.cancelOrderFunnelRequest(payload, garageId, onSuccess)
    );
  };

  const closeModal = () => {
    setmodalVisible(false);
  };
  const getCancelButtonTitle = () => {
    return secondItem
      ? secondItem?.orderFunnel?.isCompleted
        ? 'Request to cancel'
        : 'Cancel order'
      : firstItem?.orderFunnel?.isCompleted
      ? 'Request to cancel'
      : 'Cancel order';
  };

  const backToButtonTitle = () => {
    return firstItem
      ? funnelStatus(firstItem?.agreement, 'FromHeader')
        ? 'Back to garage'
        : 'Save and close'
      : secondItem
      ? funnelStatus(secondItem?.agreement, 'FromHeader')
        ? 'Back to garage'
        : 'Save and close'
      : 'Save and close';
  };
  const checkConditionalApprove = (agreement) => {
    return (
      !agreement?.isSellerApproved &&
      !agreement?.isBuyerApproved &&
      !agreement?.isDealerApproved
    );
  };
  const checkCancelButtonDisable = () => {
    return secondItem
      ? secondItem?.orderFunnel
        ? secondItem?.orderFunnel?.isCompleted && secondItem?.agreement
          ? checkConditionalApprove(secondItem?.agreement)
            ? true
            : funnelStatus(secondItem?.agreement, 'FromHeader')
          : false
        : firstItem?.orderFunnel
        ? firstItem?.orderFunnel?.isCompleted && firstItem?.agreement
          ? checkConditionalApprove(firstItem?.agreement)
            ? true
            : funnelStatus(firstItem?.agreement, 'FromHeader')
          : false
        : true
      : firstItem?.orderFunnel
      ? firstItem?.orderFunnel?.isCompleted && firstItem?.agreement
        ? checkConditionalApprove(firstItem?.agreement)
          ? true
          : funnelStatus(firstItem?.agreement, 'FromHeader')
        : false
      : true;
  };

  const onPressCancelButton = () => {
    return secondItem
      ? secondItem?.orderFunnel?.isCompleted
        ? openRequestToSubmitModal
        : //openRequestToSubmitModal
          cancelOrder
      : // cancelOrder
      firstItem?.orderFunnel?.isCompleted
      ? openRequestToSubmitModal
      : // openRequestToSubmitModal
        cancelOrder;

    // cancelOrder;
  };
  return (
    <View
      style={[
        styles.container,
        safeAreaStyle,
        listshow ? {height: responsiveHeight(120)} : {},
      ]}>
      <>
        <Modal closeModal={closeModal} visible={modalVisible}>
          <CancelOrderRequest
            orderFunnelId={selectedItem?.current?.orderFunnel?.orderFunnelId}
            closeModal={closeModal}
            roleId={roleId}
            navigation={navigation}
            selectedItem={selectedItem?.current}
            orderDetailType={
              selectedItem?.current?.orderFunnel?.orderFunnelTypeId
            }
            agreement={selectedItem?.current?.agreement}
          />
        </Modal>
        <TouchableOpacity
          style={[styles.subheadercontainer, style]}
          onPress={onArrowPress}>
          <View>
            <Text style={styles.Text}>
              {headerTitle}{' '}
              {stepNumber > 0
                ? `- step ${stepNumber}/${stepList.length}`
                : null}
            </Text>
            <Text style={[styles.sellText, stepStyle]}>{step}</Text>
          </View>

          <View style={styles.viewWithArrowText}>
            <ArrowButton
              type={listshow ? 'up' : 'down'}
              size={responsiveFontSize(3.5)}
              color={Colors.lightText}
            />
          </View>
        </TouchableOpacity>

        {listshow && (
          <ScrollView
            style={styles.listContainer}
            contentContainerStyle={styles.contentContainer}>
            <View style={styles.upperContainer}>
              <View>
                {!firstItem && firstItemLoader ? (
                  <Loader loading={true} />
                ) : (
                  firstItem && (
                    <VehcilesList
                      item={firstItem}
                      isTrade={isTrade}
                      price={PRICE}
                      from={from}
                    />
                  )
                )}

                {!secondItem && secondItemLoader ? (
                  <Loader loading={true} />
                ) : (
                  secondItem !== [] &&
                  secondItem && (
                    <VehcilesList
                      item={secondItem}
                      tradeWith
                      isTrade={isTrade}
                    />
                  )
                )}
              </View>

              {cancelOrderFunnel?.loading ? (
                <Loader loading={true} />
              ) : stepNumber > 0 ? (
                //TODO: Create seperate component for this
                <FlatList
                  showsVerticalScrollIndicator={false}
                  data={stepList}
                  bounces={false}
                  keyExtractor={keyExtractor}
                  renderItem={renderItem}
                />
              ) : null}
            </View>
            <View style={styles.lowerBox}>
              <GradientButton
                onPress={onSuccess}
                title={backToButtonTitle()}
                style={styles.button}
                titleStyle={styles.buttonTitle}
              />
              <GradientButton
                color={Colors.dimWhiteGradient}
                disabled={checkCancelButtonDisable()}
                onPress={onPressCancelButton()}
                title={getCancelButtonTitle()}
                style={styles.button}
                titleStyle={styles.buttonTitle}
              />
            </View>
          </ScrollView>
        )}
      </>
      <ConfirmationSheet
        sheetHeight={responsiveHeight(3)}
        openSheet={true}
        loading={cancelOrderResponse?.loading}
        refRBSheet={refRBSheett}
        data={'Are you sure you want to cancel your order?'}
        closeModal={closeRemoveSheet}
        OkPressed={onPressCancel}
        onOpenClose={OpenCloseCancelSheet}
        type={undefined}
        checkBoxPresser={undefined}
        checkBoxValue={undefined}
      />
    </View>
  );
};

export default FunnelHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
  },
  headercontainer: {
    paddingHorizontal: responsiveFontSize(2),
    backgroundColor: Colors.darkBlack,
    ...ROW,
  },

  listContainer: {
    height: responsiveHeight(90),
    ...PADDINGBOTTOMNAVIGATIONBAR,
  },
  selectedItemColor: {backgroundColor: 'rgba(255, 255, 255, 0.05)'},

  stepListItem: {
    paddingVertical: responsiveHeight(2.5),
    paddingHorizontal: '3%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignSelf: 'center',
    ...BORDERRADIUSNew,
  },
  stepListItemText: {
    color: Colors.lightText,
    fontSize: FONT_SIZE.medium,
    textTransform: 'capitalize',
  },
  darkText: {
    color: Colors.darkText,
  },
  viewWithArrowText: {
    // flexDirection: 'row',
    // // alignSelf: 'center',
    // flex: 1,
    // justifyContent: 'flex-end',
  },
  subheadercontainer: {
    paddingHorizontal: responsiveFontSize(2),
    paddingVertical: responsiveHeight(2),
    backgroundColor: Colors.settingHeader,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    // height: responsiveFontSize(6),
    // backgroundColor: Colors.favorite
  },

  sellText: {
    color: Colors.darkText,
    fontFamily: Fonts.light,
    textTransform: 'capitalize',
    fontSize: FONT_SIZE.small,
    // paddingTop: responsiveHeight(1),

    // textAlign: 'right',    // flex: 1,
  },
  Text: {
    color: Colors.darkText,
    fontFamily: Fonts.bold,
    textTransform: 'capitalize',
    fontSize: FONT_SIZE.medium,
  },
  searchButtonTitle: {
    color: Colors.white,
    fontFamily: Fonts.bold,
  },
  button: {
    width: '90%',
    marginTop: '2%',
  },
  buttonTitle: {
    textTransform: 'none',
  },
  TradeButton: {
    width: responsiveWidth(90),
    alignSelf: 'center',
  },
  saveTradeButton: {
    marginVertical: '2%',
    // backgroundColor: Colors.black,
    // marginTop: '3%',
    // paddingVertical: '1%',
    // bottom: -responsiveHeight(30),
    borderRadius: 5, // justifyContent: 'flex-end',
    alignSelf: 'center',
    width: responsiveWidth(90),
  },
  contentContainer: {
    flex: 1,
    // justifyContent: 'space-between',
    // backgroundColor: 'red',
  },
  upperContainer: {flex: 1.5, paddingTop: '2%', paddingHorizontal: '1%'},
  lowerBox: {flex: 1},
});
