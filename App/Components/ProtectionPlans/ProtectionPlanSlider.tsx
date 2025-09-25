import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {cloneDeep} from '../../Utilities';
import {useDispatch, useSelector} from 'react-redux';
import {ArrowButton, Button, PlanDetail, Loader, Modal} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {ProtectionPlanActions} from '../../Constants/ActionNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {getCommaSeparatedValue} from '../../Utilities';
import BundlesProducts from './BundlesProducts';
// eslint-disable-next-line
import {IState} from '../../Models';

export interface Props {
  type: 'Bundles' | 'BUILD YOUR OWN';
  list: any;
  openFullMenu?(): void;
  payload: any;
  from: any;
}
const ProtectionPlanSlider: React.FC<Props> = ({
  type,
  list,
  openFullMenu,
  payload,
  from,
}) => {
  const price = useSelector((state: IState) => state.plans.totalPrice);
  const products = useSelector((state: IState) => state?.plans?.products);
  const bundles = useSelector((state: IState) => state?.plans?.bundles);
  const [currentIndex, setcurrentIndex] = useState(0);
  const [swap, setSwap] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [modal, setModal] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    setSwap(list[currentIndex]?.isPlanSelected);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list[currentIndex]?.isPlanSelected]);
  const onLeftPress = () => {
    if (currentIndex > 0) {
      setcurrentIndex((p) => p - 1);
    }
  };

  const onRightPress = () => {
    if (currentIndex < list?.length - 1) {
      setcurrentIndex((p) => p + 1);
    }
  };

  const arrow = (isLeft: any) => {
    let visible = false;
    if (isLeft) {
      visible = currentIndex !== 0;
    } else {
      visible = currentIndex < list?.length - 1;
    }
    return visible ? (
      <ArrowButton
        style={styles.arrowButtonWrapper}
        onPress={isLeft ? onLeftPress : onRightPress}
        size={responsiveFontSize(5)}
        type={isLeft ? 'left' : 'right'}
        color={Colors.white}
      />
    ) : (
      <Text style={styles.arrowButtonWrapper} />
    );
  };

  const onPressBtn = () => {
    let selected = type === 'Bundles' ? 1 : 2;
    let data1 = cloneDeep(
      selected === 1 ? bundles : selected === 2 && products
    );

    setDisabled(true);
    data1[currentIndex].isPlanSelected = data1[currentIndex].isPlanSelected
      ? false
      : true;
    let payloadNew = {
      orderFunnelId: payload.OrderFunnelId,
      garageId: payload.garageId,
      calculatedDate: new Date(),
      vehicleProtectionPlanDetailList: [
        {
          isIndividualRecord: true,
          protectionPlanId: list[currentIndex]?.id,
          price: list[currentIndex]?.price,
        },
      ],
    };

    let data2 = {
      type: selected,
      price: list[currentIndex].isPlanSelected
        ? price - list[currentIndex]?.price
        : price + list[currentIndex]?.price,
    };
    if (from === 'TradePurchase') {
      dispatch(
        ProtectionPlanActions.setProtectionPlanRequest(
          payloadNew,
          '',
          onSuccess
        )
      );
    } else {
      dispatch(
        ProtectionPlanActions.setProtectionPlanRequest(data1, data2, onSuccess)
      );
      setDisabled(false);
    }
  };

  const onSuccess = () => {
    setTimeout(() => {
      setDisabled(false);
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <Modal visible={modal}>
        <PlanDetail
          onPress={onPressBtn}
          setModal={() => setModal(false)}
          list={list}
          currentIndex={currentIndex}
          disabled={disabled}
          swap={swap}
        />
      </Modal>
      {list ? (
        <View style={styles.title}>
          <Text style={styles.heading2}>{`${type} (${list?.length}) `}</Text>
          <TouchableOpacity onPress={openFullMenu}>
            <Text style={[styles.heading2, styles.heading3]}>
              {'Open full menu'}
            </Text>
          </TouchableOpacity>
        </View>
      ) : null}
      <View style={styles.headerView}>
        {arrow(true)}
        <Text numberOfLines={1} style={styles.vehicleName}>
          {(list && list[currentIndex]?.name) || 'N/A'}
        </Text>
        {arrow(false)}
      </View>

      <View style={styles.middleView}>
        {type === 'Bundles' ? (
          list && (
            <View style={styles.topTextView}>
              <Text style={styles.topText}>Includes</Text>
              <Text style={styles.topText}>{`+ $ ${
                getCommaSeparatedValue(list[currentIndex]?.price || 0) || 'N/A'
              } Monthly (Save 25%)`}</Text>
            </View>
          )
        ) : (
          <>
            {list && (
              <Text style={[styles.topText, styles.productPrice]}>
                {'$ ' +
                  getCommaSeparatedValue(list[currentIndex]?.price || 0) ||
                  'N/A'}{' '}
                Monthly
              </Text>
            )}

            <Text style={[styles.productName, styles.description]}>
              {list && list[currentIndex]?.description}
            </Text>
          </>
        )}

        <BundlesProducts
          list={list?.length ? list[currentIndex]?.productsList : []}
        />
      </View>
      <View style={styles.buttonView}>
        {disabled ? (
          <Loader loading={disabled} />
        ) : (
          <Button
            disabled={disabled}
            title={
              list[currentIndex]?.isPlanSelected && swap ? '- Remove' : '+ Add'
            }
            onPress={onPressBtn}
            style={styles.button}
          />
        )}
        <Button
          title={'Details'}
          onPress={() => setModal(true)}
          style={[styles.button, styles.detailsButton]}
        />
      </View>
    </View>
  );
};

export default ProtectionPlanSlider;

const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(95),
    alignSelf: 'center',
    justifyContent: 'space-between',
    ...BORDERRADIUS,
    marginVertical: '5%',
  },

  title: {
    flexDirection: 'row',
    padding: '5%',
    paddingTop: 0,
  },
  productName: {
    fontSize: FONT_SIZE.small,
    color: Colors.white,
    marginLeft: '3%',
  },

  description: {
    marginVertical: '2%',
  },
  topTextView: {
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'space-between',
    marginTop: responsiveHeight(5),
    flexDirection: 'row',
    paddingBottom: '3%',
  },
  topText: {
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
    color: Colors.white,
  },
  productPrice: {
    alignSelf: 'flex-end',
    padding: '5%',
  },
  button: {
    borderColor: Colors?.dimWhite,
    height: '100%',
    width: '50%',
    borderRadius: 0,
    flexDirection: 'row-reverse',
    backgroundColor: Colors.primaryButton,
  },
  detailsButton: {
    backgroundColor: Colors.primaryButtonDark,
  },
  vehicleName: {
    color: Colors.white,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    fontSize: FONT_SIZE.medium,
    flex: 1,
    textAlign: 'center',
  },
  price: {
    marginLeft: responsiveWidth(5),
  },
  headerView: {
    width: '100%',
    backgroundColor: Colors.primaryBorderColor,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowButtonWrapper: {
    justifyContent: 'center',
    height: responsiveFontSize(8),
    width: responsiveFontSize(10),
    alignItems: 'center',
  },
  middleView: {
    backgroundColor: Colors.optionsView,
    alignSelf: 'center',
    width: '100%',
    height: responsiveHeight(35),
    paddingHorizontal: '2%',
  },
  buttonView: {
    alignSelf: 'center',
    flexDirection: 'row',
    width: '100%',
    backgroundColor: Colors.optionsView,
    height: responsiveHeight(8.5),
  },
  heading2: {
    color: Colors.white,
    textTransform: 'uppercase',
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.ls,
    marginTop: responsiveHeight(2),
  },
  heading3: {
    color: Colors.golden,
  },
});
