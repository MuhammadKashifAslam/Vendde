import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  DatePicker,
  ImageBackground,
  PickerCustom,
  TextInput,
} from '../../Components';
import {
  dateFormat,
  FONT_SIZE,
  Standards,
  VEHICLE_FIELDS,
} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  PICKERBORDERRADIUS,
  PICKER_STYLE,
} from '../../Themes/Helpers';
import {onNumberChange, PICKER_TITLES} from '../../Utilities';
import AddVehiclePicker from '../Picker/AddVehiclePicker';
export interface Props {
  items: any;
  date: any;
  price: any;
  frequency: any;
  Amount: any;
  Finance: any;
  enable: any;
  paymentFrequency: any;
  vehicleFullyPaid: any;
  onFinanceRateChanged?(): void;
}

const PaymentEditComp = ({
  item,
  onChangeValue,
  paymentFrequency,
  addFieldToData,
  vehicleFullyPaid,
  financeRate,
  disclosureData,
  onFinanceRateChanged,
}) => {
  const [currentOpenPicker, setcurrentOpenPicker] = useState('');
  const purchaseFromFocus = useRef('');
  const paymentAmountFocus = useRef('');
  const AmountOwingFocus = useRef('');
  const [selectedDate, setSelectedDate]: any = useState('');
  const onFocusChange = (name) => {
    return; //dont remove,it will cause crash
    if (name === 'price') {
      purchaseFromFocus.current.focus();
    } else if (name === 'from') {
      paymentAmountFocus.current.focus();
    } else if (name === 'Amount') {
      AmountOwingFocus.current.focus();
    }
  };
  useEffect(() => {
    if (disclosureData?.purchaseDate) {
      setSelectedDate(new Date(disclosureData?.purchaseDate));
    }
  }, []);
  const onSelectDate = async (date) => {
    setSelectedDate(date);
    onChangeValue(date, 1);
  };
  const isChange = (res, type) => {
    if (type === 2) {
      onChangeValue(res, 2);
    } else if (type === 4) {
      onChangeValue(res, 4);
    } else {
      onChangeValue(res, 7);
    }
  };
  const onPurchasePriceChange = (text, type) => {
    onNumberChange(
      text,
      (res) => {
        isChange(res, type);
      },
      Standards.price
    );
  };

  return (
    <View style={styles?.container}>
      <DatePicker
        placeHolder={'12/02/2020'}
        itemContainerStyle={styles.textInputContainer}
        itemStyle={styles.textInputView}
        titleStyle={styles.textInputTitle}
        selectedDate={selectedDate}
        onPressSave={onSelectDate}
        maximumDate={new Date()}
        title={'Purchase date'}
      />
      <TextInput
        containerStyle={styles.textInputContainer}
        titleStyle={styles.titleStyle}
        title={'Purchase Price'}
        type={'PriceInput'}
        keyboardType={'numeric'}
        numeric
        onChangeText={(text) => onPurchasePriceChange(text, 2)}
        placeholder={'$2345'}
        value={parseInt(item?.purchasePrice) > 0 ? item?.purchasePrice + '' : 0}
        placeholderTextColor={Colors.placeHolder}
        style={[styles.textInputView]}
        onSubmitEditing={() => onFocusChange('price')}
      />
      <TextInput
        titleStyle={styles.titleStyle}
        ref={purchaseFromFocus}
        containerStyle={styles.textInputContainer}
        title={'Purchase From'}
        onChangeText={(text) => {
          onChangeValue(text, 3);
        }}
        placeholder={'ex.vendde'}
        value={item?.purchaseFrom && item?.purchaseFrom + ''}
        placeholderTextColor={Colors.placeHolder}
        style={styles.textInputView}
        onSubmitEditing={() => onFocusChange('from')}
      />

      <View style={styles.MainViewofPayment}>
        <Text
          style={[styles.TextStyle, vehicleFullyPaid && styles.textOpacity]}>
          Payment Amount
        </Text>

        <TextInput
          ref={paymentAmountFocus}
          type={'PriceInput'}
          editable={!vehicleFullyPaid}
          value={
            parseInt(item?.paymentAmount) > 0 ? item?.paymentAmount + '' : 0
          }
          onChangeText={(text) => onPurchasePriceChange(text, 4)}
          keyboardType={'number-pad'}
          placeholder={'ex. $175'}
          placeholderTextColor={Colors?.optionsView}
          style={[styles.textInputView, vehicleFullyPaid && styles.opacity]}
          onSubmitEditing={() => onFocusChange('Amount')}
        />
      </View>

      <AddVehiclePicker
        editable={!vehicleFullyPaid}
        currentOpenPicker={currentOpenPicker}
        // disable={isFullyPaid}
        setcurrentOpenPicker={setcurrentOpenPicker}
        optionsContainer={styles?.optionContainerStyle}
        style={styles.pickerStyle}
        titleStyle={[
          vehicleFullyPaid ? styles.opacity : null,
          styles.titleStylePicker,
        ]}
        optionsView={[
          vehicleFullyPaid ? styles.optionViewChange : null,
          styles.pickerCOntainerStyle,
        ]}
        title={PICKER_TITLES.VAl_PAYMENT_FREQUENCY}
        value={vehicleFullyPaid ? 0 : item?.paymentFrequency}
        options={paymentFrequency}
        onOptionSelect={(option) => {
          if (item?.paymentFrequency === option.name) {
            setcurrentOpenPicker('');
          } else {
            addFieldToData(VEHICLE_FIELDS.paymentFrequency, option.name);
            setcurrentOpenPicker('');
          }
        }}
      />
      <TextInput
        disabled={vehicleFullyPaid}
        editable={!vehicleFullyPaid}
        containerStyle={[styles.textInputContainer]}
        titleStyle={[styles?.titleStyle, vehicleFullyPaid && styles.opacity]}
        type={'PercentageInput'}
        title={'Finance Rate'}
        keyboardType={'decimal-pad'}
        placeholder={'0'}
        value={
          vehicleFullyPaid ? 0 : item?.financeRate ? item?.financeRate + '' : ''
        }
        onChangeText={onFinanceRateChanged}
        placeholderTextColor={Colors.placeHolder}
        style={[styles.textInputView, vehicleFullyPaid && styles.opacity]}
        onSubmitEditing={() => onFocusChange('Amount')}
      />

      <View style={styles.MainViewofPayment}>
        <Text
          style={[
            styles.titleStyle,
            vehicleFullyPaid ? styles.textOpacity : null,
            styles.marginBottom,
          ]}>
          Amount Owing On Vehicle
        </Text>

        <TextInput
          editable={!vehicleFullyPaid}
          value={
            vehicleFullyPaid ? 0 : item?.lienAmount ? item?.lienAmount + '' : ''
          }
          type={'PriceInput'}
          keyboardType={'number-pad'}
          onChangeText={(text) => onPurchasePriceChange(text, 7)}
          placeholderTextColor={Colors?.optionsView}
          style={[
            styles.textInputView,
            vehicleFullyPaid ? styles.opacity : null,
          ]}
        />
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    marginTop: responsiveHeight(2),
  },
  TextStyle: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.8),
    marginTop: responsiveHeight(2),
    marginLeft: responsiveHeight(1),
    // marginBottom: responsiveHeight(1.5),
    flex: 1.4,
    paddingBottom: responsiveHeight(0.6),
  },
  titleStyle: {
    marginLeft: responsiveHeight(1),
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.8),
    marginTop: responsiveHeight(2),
    paddingVertical: responsiveHeight(0.8),

    flex: 1.4,
  },
  // pickerStyle: {marginTop: responsiveHeight(1)},
  optionContainerStyle: {
    top: responsiveHeight(9.7),
    right: 0,
  },

  titleStylePicker: {
    marginLeft: responsiveHeight(1),
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.8),
    marginTop: responsiveHeight(1.5),
    flex: 1.4,
  },
  marginBottom: {},
  textInputTitle: {
    fontFamily: Fonts.bold,
    marginLeft: responsiveHeight(1),
    color: Colors.white,
    // marginBottom: responsiveHeight(1),
  },
  textInputContainer: {
    // flexDirection: 'row',
    justifyContent: 'space-between',
    // alignItems: 'center',
  },
  picker: {
    marginVertical: '1%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: responsiveWidth(92),
    height: PICKER_STYLE.height,
  },
  optionViewChange: {
    backgroundColor: Colors.pickerNewColor,
    opacity: 0.3,
    // borderColor: Colors.greyText,
    // width: responsiveWidth(45),
  },
  textOpacity: {
    // marginLeft: 0,
    opacity: 0.3,
  },
  titleContainer: {
    fontSize: FONT_SIZE.small,
  },
  optionsView: {
    // backgroundColor: Colors?.darkBlack,
    // borderColor: Colors.greyText,
    // width: responsiveWidth(90),
    // borderRadius: 0,
    // borderTopLeftRadius: 0,
    // borderBottomLeftRadius: 0,
    borderWidth: 0,
  },
  pickerCOntainerStyle: {borderWidth: 0, width: '96%'},
  textInputView: {
    // borderWidth: 1,
    // marginTop: responsiveHeight(0.5),
    // borderColor: Colors?.optionsView,
    // borderRadius: 3,
    // height: responsiveHeight(5.5),
    // fontSize: responsiveFontSize(1.6),
    // color: Colors?.white,
    width: '100%',
    // backgroundColor: Colors.darkBlack,
    ...PICKERBORDERRADIUS,
    fontSize: responsiveFontSize(1.6),
    fontFamily: Fonts.bold,
    backgroundColor: Colors?.pickerNewColor,
    paddingHorizontal: responsiveWidth(4),
    height: responsiveHeight(5.5),

    borderColor: Colors.optionsView,
    borderWidth: responsiveFontSize(0.1),
  },
  opacity: {
    opacity: 0.35,
  },

  MainViewofPayment: {
    justifyContent: 'space-between',
    // flexDirection: 'row',
  },
  pickerTextStyle: {
    fontFamily: Fonts?.regular,
    fontSize: FONT_SIZE.small,
  },
});

export default PaymentEditComp;
