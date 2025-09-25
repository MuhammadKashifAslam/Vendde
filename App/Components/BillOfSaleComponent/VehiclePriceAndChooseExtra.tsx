import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {AggrementCardHeader, Loader, Separator} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {
  ProtectionPlanActions,
  VehicleActions,
} from '../../Constants/ActionNames';
import FUllScreenImageView from '../../Containers/Chat/chatComponents/FullScreenImageView';
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {getCommaSeparatedValue} from '../../Utilities';

export interface Props {
  vehicleForTrade: any;
  orderRequiredDetail: any;
}
const VehicelPriceAndChooseExtra: React.FC<Props> = ({
  vehicleForTrade,
  orderRequiredDetail,
}) => {
  const dispatch = useDispatch();
  const user = useSelector((state: IState) => state?.user?.user);

  const getProtectionPlanForBOS = useSelector(
    (state: IState) => state?.plans?.getProtectionPlanForBOS
  );
  const damageDeclarationToBeFixed = useSelector(
    (state: IState) => state.vehicle.damageDeclarationToBeFixed
  );

  useEffect(() => {
    let payload = {
      userId: user?.userId,
      garageId: vehicleForTrade?.garageId,
      OrderFunnelId: vehicleForTrade?.orderFunnel?.orderFunnelId,

      isForBOS: true,
    };

    dispatch(
      VehicleActions.damageDeclarationToBeFixedRequest(
        vehicleForTrade?.garageId
      )
    );
    dispatch(ProtectionPlanActions.getProtectionPlanForBOSRequest(payload));
  }, []);

  const [fullScreenView, setfullScreenView] = useState(false);
  const [selectedCosmeticImage, setselectedCosmeticImage] = useState('');

  // useEffect(() => {
  //   settotalPrice(
  //     (getProtectionPlanForBOS?.totalPrice || 0) +
  //       (damageDeclarationToBeFixed?.totalPrice || 0) +
  //       (orderRequiredDetail?.totalPrice
  //         ? orderRequiredDetail?.totalPrice
  //         : orderRequiredDetail?.totalPrice || 0)
  //   );
  // }, [
  //   getProtectionPlanForBOS?.totalPrice,
  //   damageDeclarationToBeFixed?.totalPrice,
  //   orderRequiredDetail?.totalPrice,
  // ]);

  const closeModal = () => {
    setfullScreenView(false);
  };
  const repeatStyle = (list) => {
    return (
      <View style={styles.sectionWrapper}>
        {list?.map((item, index) => (
          //TODO:
          <View style={styles.productWrapper}>
            <Text style={styles?.CompleteWarranty}>{item?.name}</Text>
            <View style={styles?.compeleteViewStyle}>
              <Text style={styles?.monthTextStyle}>{item?.description}</Text>
              <Text style={styles?.economyBundleValue}>
                $ {getCommaSeparatedValue(item?.price) || 0}
              </Text>
            </View>
          </View>
        ))}
      </View>
    );
  };
  //fullScreenView
  const onPressCosmeticRepair = (item) => {
    setselectedCosmeticImage(item?.imageUrl);
    setfullScreenView(true);
  };
  const CosmeticRepair = () => {
    return (
      <>
        {heading({
          name: 'Cosmetic Repair',
          price: damageDeclarationToBeFixed?.totalPrice,
        })}
        {damageDeclarationToBeFixed?.data &&
        damageDeclarationToBeFixed?.data.length > 0 ? (
          <View style={styles.sectionWrapper}>
            {damageDeclarationToBeFixed?.data.map((item, index) => (
              <View style={styles?.monthView}>
                <Text
                  style={styles?.monthTextStyle}
                  onPress={() => onPressCosmeticRepair(item)}>
                  {item?.name}
                </Text>
                <Text style={styles?.economyBundleValue}>
                  $ {getCommaSeparatedValue(item?.estimatedAmount) || 0}
                </Text>
              </View>
            ))}
          </View>
        ) : null}
      </>
    );
  };
  const heading = (item, customStyle) => {
    return (
      <View style={styles?.checkboxView}>
        <Text style={[styles?.textStyle, customStyle]}>{item?.name}</Text>
        <Text style={[styles?.planPrice, customStyle]}>
          $ {getCommaSeparatedValue(item?.price) || 0}
        </Text>
      </View>
    );
  };
  let firstItem = {
    name: 'Vendde Vehicle Price',
    price: orderRequiredDetail?.totalPrice,
  };
  const productsList = () => {
    return getProtectionPlanForBOS?.remainingProductList?.length > 0 ? (
      <View style={styles.productListWrapper}>
        {getProtectionPlanForBOS?.remainingProductList.map((item, index) => {
          return heading(item, styles.remainingProductListText);
        })}
      </View>
    ) : null;
  };
  const VehiclePrice = (item) => {
    return (
      <>
        {heading(item)}

        {repeatStyle(item?.productsList)}

        <View style={styles?.bundleDiscountView}>
          <Text style={styles?.bundleTextStyle}>Bundle Discount</Text>
          <Text style={[styles?.monthTextStyle, styles?.bundleValue]}>
            ${' '}
            {getCommaSeparatedValue(
              Math.floor(item?.bundleDiscount),
              false,
              0
            ) || 0}
          </Text>
        </View>
      </>
    );
  };
  return (
    <View style={styles.mainView}>
      <AggrementCardHeader
        title={'Vehicle Price & Chosen Extras'}
        headerStyle={styles?.headerStyle}
        titleStyle={styles.headerTitleStyle}
      />
      <View style={styles.container}>
        <View style={styles?.titleWrapper}>{heading(firstItem)}</View>
        {getProtectionPlanForBOS?.loading ? (
          <Loader loading={true} />
        ) : (
          <>
            {getProtectionPlanForBOS?.bundles?.map((item, index) => {
              return VehiclePrice(item);
            })}

            {productsList()}
          </>
        )}

        {damageDeclarationToBeFixed?.loading ? (
          <Loader loading={true} />
        ) : damageDeclarationToBeFixed?.data ? (
          CosmeticRepair()
        ) : null}

        <Separator style={styles.separator} />
        {heading({
          name: 'subTotal',
          price:
            orderRequiredDetail?.subTotal - orderRequiredDetail?.essentials,
        })}
      </View>
      <FUllScreenImageView
        closeModal={closeModal}
        visible={fullScreenView}
        imageSource={selectedCosmeticImage}
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    marginTop: responsiveHeight(1),
    paddingHorizontal: '3%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    ...BORDERRADIUSNew,
  },
  container: {
    paddingVertical: responsiveHeight(2),
  },
  productListWrapper: {
    marginTop: '5%',
    backgroundColor: 'rgba(255,255,255,0.04)',
    ...BORDERRADIUSNew,
    padding: '3%',
  },
  headerStyle: {
    flex: 0,
  },
  titleStyle: {
    fontSize: FONT_SIZE.x1Large,
    textTransform: 'uppercase',
    flex: 1,
  },
  headerTitleStyle: {},
  checkboxView: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: '3%',
    paddingVertical: responsiveHeight(1),
  },
  titleWrapper: {
    flex: 1,
    paddingVertical: responsiveHeight(4),
  },
  textStyle: {
    flex: 2,
    color: Colors?.white,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.large,
    textTransform: 'capitalize',
  },
  remainingProductListText: {
    color: Colors?.lightText,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.light,
    flex: 1,
    textTransform: 'uppercase',
  },
  planPrice: {
    flex: 1,
    color: Colors?.white,
    fontFamily: Fonts.bold,
    textAlign: 'right',
    fontSize: FONT_SIZE.large,
  },
  CompleteWarranty: {
    fontSize: FONT_SIZE.medium,
    color: Colors?.white,
    fontFamily: Fonts.bold,
    flex: 1,
    paddingVertical: responsiveHeight(0.5),
  },
  compeleteViewStyle: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
  },
  monthTextStyle: {
    color: Colors?.lightText,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.light,
    flex: 1,
    textTransform: 'uppercase',
  },
  monthView: {
    flexDirection: 'row',
    paddingTop: responsiveHeight(1),
  },
  economyBundleValue: {
    color: Colors?.lightText,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.light,
    textTransform: 'capitalize',
    flex: 0.5,
    textAlign: 'right',
  },
  bundleDiscountView: {
    flexDirection: 'row',
    paddingHorizontal: '3%',
    paddingTop: responsiveHeight(2),
  },
  bundleTextStyle: {
    fontSize: FONT_SIZE.large,
    color: '#7FC179', //add this in colors.tsx TODO:
    fontFamily: Fonts.regular,
    flex: 1,
  },
  bundleValue: {
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.regular,
    flex: 0.38,
    color: '#7FC179', //add this in colors.tsx TODO:
    textAlign: 'right',
  },
  separator: {
    flex: 1,
    width: responsiveWidth(88),
    backgroundColor: Colors.dimWhite,
    alignSelf: 'center',
    marginTop: responsiveHeight(4),
  },
  productWrapper: {
    marginBottom: '3%',
  },
  sectionWrapper: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    ...BORDERRADIUSNew,
    padding: '3%',
  },
});

export default VehicelPriceAndChooseExtra;
