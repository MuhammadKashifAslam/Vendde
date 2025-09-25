import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  GradientButton,
  NotificationSwitch,
  PaymentDetail,
  PaymentEditComp,
} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {FunnelActions, VehicleActions} from '../../Constants/ActionNames';
import {Colors, Fonts} from '../../Themes';
import {
  catchError,
  checkIfEmpty,
  getCommaSeparatedValue,
} from '../../Utilities';
import ReviewsLoader from '../Loader/ReviewLoader';

export interface Props {
  item: any;
  Tabs: any;
}

const VehiclePayment: React.FC<Props> = ({item, Tabs}) => {
  const dispatch = useDispatch();
  const vehicleHistory = useSelector(
    (state: IState) => state.vehicle.vehicleHistory
  );
  const addGaragePayment = useSelector(
    (state: IState) => state.vehicle.addGaragePayment
  );
  const getGarageDisclousure = useSelector(
    (state: IState) => state.vehicle.getGarageDisclousure
  );
  const [isVehicleFullyPaid, setIsVehicleFullyPaid] = useState(false);
  const [isEdit, setisEdit] = useState(false);
  const [isEditIcon, setisEditIcon] = useState(true);
  const [isChecked, setisChecked] = useState(false);
  const [isTick, setIsTick] = useState(false);
  const isDataChanged = useRef(false);
  const addGarageItem = useSelector(
    (state: IState) => state.vehicle.addGarageItem
  );
  const [disclosureData, setDisclosureData] = useState({
    purchaseDate: new Date(),
    purchasePrice: 0,
    purchaseFrom: '',
    paymentFrequency: '',
    paymentAmount: 0,
    financeRate: 0,
    garageId: item?.garageId,
    garageDisclosureId: 0,
    lienAmount: 0,
    vehicleFullyPaid: false,
    isPaymentTabEditing: true,
  });
  const [paymentFrequency, setPaymentFrequency] = useState([
    {
      id: 0,
      name: 'MONTHLY',
    },
    {
      id: 1,
      name: 'WEEKLY',
    },
    {
      id: 2,
      name: 'Bi-WEEKLY',
    },
  ]);
  const [financeRate, setFinanceRate] = useState([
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
  ]);
  useEffect(() => {
    setisEditIcon(true);
    setIsTick(false);
    setisEdit(false);
    setisChecked(false);
    let DATA = {
      garageId: item?.garageId,
      addedById: item?.addedById,
    };
    dispatch(FunnelActions.getDocumentByGarageIdRequest(DATA));
  }, [item]);
  useEffect(() => {
    if (Tabs === 3) {
      dispatch(VehicleActions.getGarageDisclousureRequest(item?.garageId));
    }
  }, [item]);
  const getChecked = () => {
    return getGarageDisclousure.loading || addGaragePayment.loading;
  };
  const onCheckBoxPressed = () => {
    if (isEditIcon === false) {
      setIsVehicleFullyPaid(!isVehicleFullyPaid);
      setisChecked(!isChecked);
      isDataChanged.current = true;
      if (!isChecked) {
        let data = {
          lienAmount: 0,
          vehicleFullyPaid: !isVehicleFullyPaid,
        };
        isDataChanged.current = true;
        setDisclosureData({...disclosureData, ...data});
        return;
      } else if (isChecked) {
        let data = {
          vehicleFullyPaid: !isVehicleFullyPaid,
        };
        isDataChanged.current = true;
        setDisclosureData({...disclosureData, ...data});
        return;
      }
    }
  };
  useEffect(() => {
    if (getGarageDisclousure?.data?.result) {
      if (getGarageDisclousure?.data?.result?.vehicleFullyPaid === null) {
        setisChecked(false);
        setIsVehicleFullyPaid(false);
      } else {
        setisChecked(getGarageDisclousure?.data?.result?.vehicleFullyPaid);
        setIsVehicleFullyPaid(
          getGarageDisclousure?.data?.result?.vehicleFullyPaid
        );
      }

      let data = {
        ...(getGarageDisclousure?.data?.result?.purchaseDate
          ? {
              purchaseDate: getGarageDisclousure?.data?.result?.purchaseDate,
            }
          : null),
        purchasePrice: getCommaSeparatedValue(
          getGarageDisclousure?.data?.result?.purchasePrice
        ),
        purchaseFrom: getGarageDisclousure?.data?.result?.purchaseFrom,
        paymentFrequency: getGarageDisclousure?.data?.result?.paymentFrequency,
        paymentAmount: getCommaSeparatedValue(
          getGarageDisclousure?.data?.result?.paymentAmount
        ),
        financeRate: getGarageDisclousure?.data?.result?.financeRate,
        garageId: item?.garageId,
        lienAmount: getCommaSeparatedValue(
          getGarageDisclousure?.data?.result?.lienAmount
        ),
        vehicleFullyPaid:
          getGarageDisclousure?.data?.result?.vehicleFullyPaid === null
            ? false
            : getGarageDisclousure?.data?.result?.vehicleFullyPaid,
        garageDisclosureId:
          getGarageDisclousure?.data?.result?.garageDisclosureId,
        isPaymentTabEditing: true,
      };

      setDisclosureData(data);
    } else {
      let data = {
        purchaseDate: null,
        purchasePrice: 0,
        purchaseFrom: '',
        paymentFrequency: '',
        paymentAmount: 0,
        financeRate: 0,
        garageId: item?.garageId,
        garageDisclosureId: 0,
        lienAmount: 0,
        vehicleFullyPaid: false,
        isPaymentTabEditing: true,
      };
      setIsVehicleFullyPaid(false);
      setisChecked(false);
      setDisclosureData(data);
    }
  }, [getGarageDisclousure?.data, item]);
  const [lienAmount, setLienAmount] = useState({
    lienAmount: 0,
  });

  const onChangeValue = (text, id) => {
    if (id === 1) {
      isDataChanged.current = true;

      let data = {
        purchaseDate: text,
      };

      setDisclosureData({...disclosureData, ...data});
      return;
    } else if (id === 2) {
      isDataChanged.current = true;
      let data = {
        purchasePrice: `${text}`,
      };
      onChangeData(data);
      return;
    } else if (id === 3) {
      isDataChanged.current = true;
      let data = {
        purchaseFrom: text,
      };
      onChangeData(data);
      return;
    } else if (id === 4) {
      isDataChanged.current = true;
      let data = {
        paymentAmount: text,
      };
      onChangeData(data);
      return;
    } else if (id === 5) {
      isDataChanged.current = true;
      let data = {
        paymentFrequency: text,
      };
      onChangeData(data);
      return;
    } else if (id === 6) {
      isDataChanged.current = true;
      let data = {
        financeRate: text,
      };
      onChangeData(data);
      return;
    } else if (id === 7) {
      isDataChanged.current = true;
      let data = {
        lienAmount: text,
      };
      onChangeData(data);
      return;
    } else {
      return null;
    }
  };
  const onChangeData = (data) => {
    isDataChanged.current = true;
    setDisclosureData({...disclosureData, ...data});
  };
  const addFieldToData = (key, value) => {
    let data = {};
    data[key] = value;
    onChangeData(data);
  };

  const OnEditPress = () => {
    setisEdit(!isEdit);
    setisEditIcon(!isEditIcon);
    setIsTick(!isTick);
  };
  const onFinanceRateChanged = (text) => {
    text = text?.replace(/\%/gi, '').replace(/^\s+|\s+$/g, '');
    try {
      if (text?.replace(/^\s+|\s+$/g, '') === '') {
        isDataChanged.current = true;
        let data = {
          financeRate: text,
        };
        onChangeData(data);

        return;
      } else if (text[text.length - 1] === '.') {
        let length = text.split('.').length;
        if (length < 3) {
          isDataChanged.current = true;
          let data = {
            financeRate: text,
          };
          onChangeData(data);
        }
        return;
      }

      let testText = parseFloat(text);

      if (!isNaN(testText)) {
        isDataChanged.current = true;
        let data = {
          financeRate: text,
        };
        onChangeData(data);
      }
    } catch (e) {}

    //    setfinanceRate(text);

    // onNumberChange(text, setfinanceRate, Standards.price);
  };

  const onDonePress = () => {
    if (!isVehicleFullyPaid) {
      if (
        checkIfEmpty(
          disclosureData?.paymentAmount,
          'Payment amount is Required'
        )
      ) {
        return;
      }
      if (
        ('' + disclosureData?.paymentAmount).replace(/^\s+|\s+$/g, '') === '0'
      ) {
        catchError(
          "Payment amount  can't be zero. Please input Payment amount!"
        );
        return;
      }
      if (
        ('' + disclosureData?.paymentAmount).replace(/^\s+|\s+$/g, '') === '0'
      ) {
        catchError(
          "Payment amount  can't be zero. Please input Payment amount!"
        );
        return;
      }
      if (
        checkIfEmpty(
          disclosureData?.paymentFrequency,
          'Payment Frequency is Required'
        )
      ) {
        return;
      }
      if (checkIfEmpty(disclosureData?.financeRate, 'Finance is Required')) {
        return;
      }
      if (
        ('' + disclosureData?.financeRate).replace(/^\s+|\s+$/g, '') === '0'
      ) {
        catchError("Finance Rate can't be zero. Please input Finance Rate!");
        return;
      }

      if (
        checkIfEmpty(
          disclosureData?.financeRate >= 50
            ? 0
            : disclosureData?.financeRate > 50,
          'Finance rate must be less then 50'
        )
      ) {
        return;
      }

      if (
        checkIfEmpty(disclosureData?.lienAmount, 'Amount owing is Required')
      ) {
        return;
      }

      if (('' + disclosureData?.lienAmount).replace(/^\s+|\s+$/g, '') === '0') {
        catchError("Amount owing can't be zero");
        return;
      }
    }
    isDataChanged.current === false;
    let data;
    if (!isVehicleFullyPaid) {
      data = {
        paymentAmount: parseInt(
          disclosureData?.paymentAmount?.replace(/,/g, '')
        ),
        lienAmount: parseInt(disclosureData?.lienAmount?.replace(/,/g, '')),
      };
    } else {
      data = {
        ...(disclosureData?.purchasePrice
          ? {
              purchasePrice: disclosureData?.purchasePrice?.replace(/,/g, ''),
            }
          : null),
      };
    }
    let finalData = {...disclosureData, ...data};
    if (!finalData?.purchaseDate) {
      delete finalData?.purchaseDate;
    }

    if (!finalData?.purchasePrice) {
      delete finalData?.purchasePrice;
    }

    if (!finalData?.purchaseFrom) {
      delete finalData?.purchaseFrom;
    }
    dispatch(VehicleActions.addGaragePaymentRequest(finalData));
    setisEdit(!isEdit);
    setisEditIcon(!isEditIcon);
    setIsTick(!isTick);
  };

  return (
    <View style={styles.mainViewOfEdit}>
      {isEdit === true ? (
        <>
          <NotificationSwitch
            titleStyle={styles.checkBox}
            onSwitchValueChange={onCheckBoxPressed}
            switchValue={isChecked}
            item={{title: 'Vehicle is fully paid for'}}
          />
        </>
      ) : (
        //   {/* <CheckBox
        //     style={styles.checkBox}
        //     checked={isChecked}
        //     boxdesign={'new'}
        //     onPress={onCheckBoxPressed}
        //     checkboxStyle={styles.checkBoxStyle}
        //     labelStyle={styles.labelStyle}
        //     title={'Vehicle is fully paid for'}
        //   />
        // </> */}
        // <View style={styles.ViewOfCheckBox}>
        //   <Text style={styles.fullyPaid}>Vehicle is fully paid for</Text>
        //   <CheckBox
        //     checkboxStyle={styles?.checkStyle}
        //     disabled={true}
        //     checked={isVehicleFullyPaid ? true : false}
        //     onPress={onCheckBoxPressed}
        //   />

        //   {/* <Text style={styles.valueStyle}>
        //     {isVehicleFullyPaid ? 'YES' : 'NO'}
        //   </Text> */}
        // </View>
        <NotificationSwitch
          style={styles.switch}
          titleStyle={styles.checkBox}
          onSwitchValueChange={onCheckBoxPressed}
          switchValue={isChecked}
          item={{title: 'Vehicle is fully paid for'}}
          disabled={true}
        />
      )}
      {isEdit === false && isVehicleFullyPaid === false ? (
        getChecked() ? (
          <ReviewsLoader
            Length={7}
            type={'payment'}
            containerStyle={styles.containerStyle}
          />
        ) : (
          <PaymentDetail
            item={disclosureData}
            AmountOwing={lienAmount.lienAmount + ''}
            isChecked={isVehicleFullyPaid}
          />
        )
      ) : isTick === true ? (
        <PaymentEditComp
          onChangeValue={onChangeValue}
          item={disclosureData}
          disclosureData={disclosureData}
          AmountOwing={lienAmount.lienAmount + ''}
          enable={isTick}
          paymentFrequency={paymentFrequency}
          addFieldToData={addFieldToData}
          vehicleFullyPaid={isVehicleFullyPaid}
          financeRate={financeRate}
          onFinanceRateChanged={onFinanceRateChanged}
        />
      ) : isEdit === false && isVehicleFullyPaid ? (
        <PaymentDetail
          item={disclosureData}
          AmountOwing={lienAmount.lienAmount + ''}
          isChecked={isVehicleFullyPaid}
        />
      ) : null}

      {isEditIcon === true ? (
        // <TouchableOpacity
        //   disabled={item?.garageValuation || item?.orderFunnel?.isCompleted}
        //   style={
        //     (item?.garageValuation && styles.opacity) ||
        //     item?.orderFunnel?.isCompleted
        //       ? styles.opacity
        //       : styles.EditView
        //   }
        //   onPress={OnEditPress}>
        //   <Text style={styles.EditStyle}>Edit</Text>
        // </TouchableOpacity>
        <GradientButton
          disabled={item?.garageValuation || item?.orderFunnel?.isCompleted}
          onPress={OnEditPress}
          title={'Edit'}
          style={
            (item?.garageValuation && styles.opacity) ||
            item?.orderFunnel?.isCompleted
              ? styles.opacity
              : styles.EditView
          }
          titleStyle={styles.EditStyle}
          color={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.1)']} //TODO: change it
        />
      ) : isChecked === false || isTick === true ? (
        <GradientButton
          onPress={onDonePress}
          title={'Done'}
          style={styles.DoneView}
          titleStyle={styles.EditStyle}
          color={['#9F78F4', '#7700ED']}
        />
      ) : null}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  mainViewOfEdit: {
    padding: responsiveWidth(4),
    backgroundColor: Colors?.blackLight,
  },
  fullyPaid: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
  },
  switch: {
    alignContent: 'center',
    justifyContent: 'center',
    // backgroundColor: 'red',
    paddingBottom: responsiveFontSize(0),
  },
  checkStyle: {
    borderColor: Colors?.dimWhite,
    borderWidth: responsiveFontSize(0.1),
    marginLeft: responsiveWidth(15),
    backgroundColor: Colors?.skeletonBackground,
    bottom: responsiveHeight(0.5),
  },
  valueStyle: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    marginLeft: responsiveWidth(15),
  },

  opacity: {
    opacity: 0.5,
    flex: 0.1,
    marginTop: responsiveHeight(3),
    alignSelf: 'flex-end',
    height: responsiveHeight(5),
  },
  checkBox: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    // marginTop: responsiveHeight(2),
    flex: 1,
    fontFamily: Fonts.bold,
  },
  containerStyle: {
    marginTop: responsiveHeight(0.5),
    margin: responsiveWidth(2),
    // backgroundColor: Colors?.optionsView,
    flex: 1,
    width: '100%',
  },

  EditView: {
    flex: 0.1,
    marginTop: responsiveHeight(3),
    alignSelf: 'flex-end',
    borderRadius: responsiveFontSize(1),
    height: responsiveHeight(5),
  },

  DoneView: {
    flex: 0.1,
    marginTop: responsiveHeight(3),
    alignSelf: 'flex-end',
    borderRadius: responsiveFontSize(1),
    height: responsiveHeight(5),
  },

  EditStyle: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
  },

  labelStyle: {
    fontSize: responsiveFontSize(1.6),
    fontFamily: Fonts.bold,
    marginLeft: -responsiveWidth(3),
  },
  checkBoxStyle: {
    marginLeft: responsiveWidth(10),
    backgroundColor: 'black',
  },
  ViewOfCheckBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default VehiclePayment;
