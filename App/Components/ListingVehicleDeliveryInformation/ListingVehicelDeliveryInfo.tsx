import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {
  EditAddressModal,
  Modal,
  PriceAnalysis,
  ToolTipComponent,
} from '../../Components';
import {FONT_SIZE, toolTipTypes} from '../../Constants';
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {
  cloneDeep,
  getCommaSeparatedValue,
  isEmptyObject,
} from '../../Utilities';
import colors from '../../Themes/Colors';

export interface Props {
  data: any;
  getMarketPlaceDetailByGarageId: any;
  user?: any;
}

const ListingVehicleDeliveryInfo: React.FC<Props> = ({
  data,
  getMarketPlaceDetailByGarageId,
  user,
}) => {
  const [visible, setvisible] = useState(false);
  const adduseraddress = useSelector(
    (state: IState) => state?.user?.userdetail
  );
  const [selectedAddressForEdit, setselectedAddressForEdit] = useState({});
  const [tooltipList, setToolTipList] = useState([
    {
      id: 1,
      title: 'Estimated Payment - $',
      value: `${getCommaSeparatedValue(Math.ceil(data || 0))}/month`,
      toolTipType: toolTipTypes?.estimatedPaymentMarketPlace,
    },
    {
      id: 3,
      title: 'Time of delivery - Under 2 weeks',
      value: null,
      toolTipType: toolTipTypes?.costOfDelivery,
    },
  ]);

  const addEstimatedPayment = (list) => {
    if (list && list?.length) {
      list[0].value = `${getCommaSeparatedValue(Math.ceil(data || 0))}/month`;

      let distance = user?.userAddresses[0]?.distance;

      if (distance < 100 && user?.userAddresses[0]?.userAddressId) {
        distance = 100;
      }

      (list[3].getAQuote = !user?.userAddresses[0]?.userAddressId
        ? 'GET A QUOTE'
        : null),
        (list[3].value = distance
          ? getCommaSeparatedValue(Math.ceil(distance * 1))
          : '1/KM');
    }
    return list;
  };

  useEffect(() => {
    if (
      getMarketPlaceDetailByGarageId?.data &&
      !isEmptyObject(getMarketPlaceDetailByGarageId?.data)
    ) {
      let newList = cloneDeep([...tooltipList]);
      const found = newList.find((item, index) => {
        return (
          item?.toolTipType === toolTipTypes?.aboveAverage ||
          item?.toolTipType === null
        );
      });

      if (found) {
        newList = addEstimatedPayment(newList);
        setToolTipList([...newList]);
        return;
      } else {
        if (
          getMarketPlaceDetailByGarageId?.data
            ?.marketCheckListingPriceComaprison >= 0
        ) {
          let data = {
            toolTipType: toolTipTypes?.aboveAverage,
            Icon: true,
            title: `${
              getMarketPlaceDetailByGarageId?.data
                ?.marketCheckListingPriceComaprison
            }% ${
              getMarketPlaceDetailByGarageId?.data?.aboveAverage
                ? 'above average'
                : 'below average'
            }`,
          };
          data.component = <PriceAnalysis />;
          newList.splice(1, 0, data);
        }

        let distance = user?.userAddresses[0]?.distance;

        if (distance < 100 && user?.userAddresses[0]?.userAddressId) {
          distance = 100;
        }

        let data = {
          title: 'Cost of delivery - $',

          getAQuote: !user?.userAddresses[0]?.userAddressId
            ? 'GET A QUOTE'
            : null,
          value: distance
            ? getCommaSeparatedValue(Math.ceil(distance * 1))
            : '1/KM',
        };
        newList.splice(3, 0, data);

        setToolTipList([...newList]);
      }
    }
  }, [
    getMarketPlaceDetailByGarageId?.data,
    data,
    user?.userAddresses,
    adduseraddress,
  ]);

  const onPressGetAQuote = (item) => {
    setselectedAddressForEdit(user?.userAddresses[0]);
    setvisible(!visible);
  };

  const closeListingModal = () => {
    setvisible(false);
  };

  const getDotColor = () => {
    let garageDetails = getMarketPlaceDetailByGarageId?.data;

    let marketCheckListingPriceComaprison =
      garageDetails?.marketCheckListingPriceComaprison;
    let aboveAverage = garageDetails?.aboveAverage;

    // let garageValuationMarketcheckPrice =
    //   garageDetails?.garageValuation?.marketcheckPrice;
    //It was used before not we are not using it

    let dotStyle = {};

    if (marketCheckListingPriceComaprison > 9 && aboveAverage) {
      dotStyle = styles.redDot;
    } else if (marketCheckListingPriceComaprison > 4 && !aboveAverage) {
      dotStyle = styles.dot;
    } else if (
      marketCheckListingPriceComaprison < 10 &&
      marketCheckListingPriceComaprison >= 0 &&
      aboveAverage
    ) {
      dotStyle = styles.yellowDot;
    } else if (
      marketCheckListingPriceComaprison < 5 &&
      marketCheckListingPriceComaprison >= 0 &&
      !aboveAverage
    ) {
      dotStyle = styles.yellowDot;
    }

    return dotStyle;
  };

  const VehicleOrderInfo = (item: any) => {
    return (
      <View style={styles.toolTipWrapper}>
        <Text style={styles.additionalInfoStyle}>
          {item?.title}
          {item?.value}
        </Text>
        {item?.Icon && <View style={[getDotColor()]} />}
        {item?.getAQuote ? (
          <TouchableOpacity onPress={onPressGetAQuote}>
            <Text style={[styles.additionalInfoStyle, styles.underLineText]}>
              {item?.getAQuote}
            </Text>
          </TouchableOpacity>
        ) : null}
        {item?.toolTipType ? (
          <ToolTipComponent
            size={6}
            type={item?.toolTipType}
            infoStyle={styles.infoWrapper}
          />
        ) : null}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {tooltipList.map(VehicleOrderInfo)}
      <Modal visible={visible}>
        <EditAddressModal
          type="withGoogleField"
          // onPressForEdit={onPressForEdit}
          closeModal={closeListingModal}
          title={'ALTERNATE ADDRESS'}
          selectedAddress={selectedAddressForEdit}
        />
      </Modal>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: responsiveHeight(3),
  },
  toolTipWrapper: {
    backgroundColor: 'rgba(128, 128, 128, 0.1)',
    width: responsiveWidth(90),
    alignSelf: 'center',
    height: responsiveHeight(7),
    flexDirection: 'row',
    alignItems: 'center',
    ...BORDERRADIUS,
    justifyContent: 'space-between',
    marginTop: responsiveHeight(0.2),
    paddingRight: responsiveWidth(4),
    bottom: responsiveHeight(1),
  },
  additionalInfoStyle: {
    color: Colors.white,
    marginLeft: responsiveWidth(3),
    lineHeight: responsiveHeight(2.5),
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
  },
  dot: {
    color: Colors.lightText,
    backgroundColor: Colors.lightGreen,
    // marginTop: responsiveFontSize(1),
    width: responsiveFontSize(2),
    height: responsiveFontSize(2),
    borderRadius: responsiveFontSize(3),
    marginHorizontal: responsiveWidth(2),
  },
  redDot: {
    color: Colors.lightText,
    backgroundColor: Colors.ErrorColor,
    // marginTop: responsiveFontSize(1),
    width: responsiveFontSize(2),
    height: responsiveFontSize(2),
    borderRadius: responsiveFontSize(3),
    marginHorizontal: responsiveWidth(2),
  },
  yellowDot: {
    backgroundColor: Colors.yellow,
    color: Colors.lightText,
    // marginTop: responsiveFontSize(1),
    width: responsiveFontSize(2),
    height: responsiveFontSize(2),
    borderRadius: responsiveFontSize(3),
    marginHorizontal: responsiveWidth(2),
  },

  underLineText: {
    fontSize: FONT_SIZE.small,
    color: Colors.white,
    fontFamily: Fonts.bold,
    textDecorationLine: 'underline',
  },
  infoWrapper: {margin: -responsiveHeight(1.5)},
});

export default ListingVehicleDeliveryInfo;
