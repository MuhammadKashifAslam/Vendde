import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {newDateFormat} from '../../Constants';
import {Colors, Fonts} from '../../Themes';

export interface Props {
  items: any;
  isChecked: Boolean;
  isEditIcon: boolean;
  date: any;
  price: any;
  frequency: any;
  Amount: any;
  Finance: any;
  AmountOwing: any;
  vehicleFullyPaid: any;
}

const PaymentDetail = ({
  date,
  item,
  isChecked,
  isEditIcon,
  onchangeValue,
  price,
  frequency,
  Amount,
  Finance,
  AmountOwing,
  vehicleFullyPaid,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.ViewforTitleAndInputField}>
        <Text style={styles.TextStyle}>Purchase Date</Text>
        <View style={styles?.viewStyle}>
          <Text style={styles.mainViewOfText}>
            {item?.purchaseDate ? newDateFormat(item?.purchaseDate) : 'N/A'}
          </Text>
        </View>
      </View>
      <View style={styles.ViewforTitleAndInputField}>
        <Text style={styles.TextStyle}>Purchase Price</Text>

        <View style={styles?.viewStyle}>
          <Text style={[styles.mainViewOfText]}>
            {parseInt(item?.purchasePrice) > 0
              ? `$ ${item?.purchasePrice}`
              : 'N/A'}
          </Text>
        </View>
      </View>

      <View style={styles.ViewforTitleAndInputField}>
        <Text style={styles.TextStyle}>Purchase From</Text>

        <View style={styles?.viewStyle}>
          <Text style={styles.mainViewOfText}>
            {item?.purchaseFrom ? item?.purchaseFrom : 'N/A'}
          </Text>
        </View>
      </View>
      <View style={styles.ViewforTitleAndInputField}>
        <Text style={isChecked ? styles.ischeckedTrue : styles.TextStyle}>
          Payment Frequency
        </Text>

        <View style={styles?.viewStyle}>
          <Text
            style={[
              isChecked ? styles.ischeckedTrueValue : styles.mainViewOfText,
            ]}>
            {isChecked
              ? 'N/A'
              : item?.paymentFrequency
              ? item?.paymentFrequency
              : 'N/A'}
          </Text>
        </View>
      </View>

      <View style={styles.ViewforTitleAndInputField}>
        <Text style={isChecked ? styles.ischeckedTrue : styles.TextStyle}>
          Payment Amount
        </Text>

        <View style={styles?.viewStyle}>
          <Text
            style={[
              isChecked ? styles.ischeckedTrueValue : styles.mainViewOfText,
            ]}>
            {isChecked
              ? 'N/A'
              : parseInt(item?.paymentAmount) > 0
              ? `$ ${item?.paymentAmount}`
              : 'N/A'}
          </Text>
        </View>
      </View>
      <View style={styles.ViewforTitleAndInputField}>
        <Text style={isChecked ? styles.ischeckedTrue : styles.TextStyle}>
          Finance Rate
        </Text>

        <View style={styles?.viewStyle}>
          <Text
            style={[
              isChecked ? styles.ischeckedTrueValue : styles.mainViewOfText,
            ]}>
            {isChecked
              ? 'N/A'
              : item?.financeRate
              ? `${item?.financeRate} %`
              : 'N/A'}
          </Text>
        </View>
      </View>
      <View style={styles.ViewforTitleAndInputField}>
        <Text style={isChecked ? styles.ischeckedTrue : styles.TextStyle}>
          Amount Owing On Vehicle
        </Text>

        <View style={styles?.viewStyle}>
          <Text
            style={[
              isChecked ? styles.ischeckedTrueValue : styles.mainViewOfText,
            ]}>
            {isChecked
              ? 'N/A'
              : parseInt(item?.lienAmount) > 0
              ? `$ ${item?.lienAmount}`
              : 'N/A'}
          </Text>
        </View>
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  TextStyle: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.7),
    flex: 1,
    // backgroundColor: 'red',
    paddingVertical: responsiveHeight(2),
  },
  viewStyle: {flex: 1},

  mainViewOfText: {
    marginLeft: responsiveWidth(3),
    color: Colors.white,
    fontSize: responsiveFontSize(1.6),
  },
  ischeckedTrue: {
    color: Colors.dimWhite,
    fontFamily: Fonts.light,
    fontSize: responsiveFontSize(1.7),
    flex: 1,

    paddingVertical: responsiveHeight(2),
  },
  ischeckedTrueValue: {
    marginLeft: responsiveWidth(5.5),
    color: Colors.dimWhite,
    fontFamily: Fonts.light,
    fontSize: responsiveFontSize(1.7),
    flex: 1,
  },
  ViewforTitleAndInputField: {
    justifyContent: 'space-between',
    // flexDirection: 'row',
    flex: 1,
    marginTop: '2%',
  },
});

export default PaymentDetail;
