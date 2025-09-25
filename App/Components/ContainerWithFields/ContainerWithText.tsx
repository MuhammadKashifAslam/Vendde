import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors} from '../../Themes';
import {getCommaSeparatedValue} from '../../Utilities';
export interface Props {
  firstText: any;
  MiddleText: any;
  LastText: any;
  firstPrice: any;
  MiddlePrice: any;
  LastPrice: any;
}

const ContainerWithFields: React.FC<Props> = ({
  firstPrice,
  MiddlePrice,
  LastPrice,
  firstText,
  MiddleText,
  LastText,
}) => {
  return (
    <View style={styles.mainView}>
      <View style={styles.viewOfText}>
        <Text style={styles.priceTextStyle}>
          {getCommaSeparatedValue(firstPrice || 0) || 0}
        </Text>
        <Text style={styles.styleOfFirstText}>{firstText}</Text>
      </View>
      <View style={styles.viewOfText}>
        <Text style={styles.priceTextStyle}>
          {getCommaSeparatedValue(MiddlePrice || 0) || 0}
        </Text>
        <Text style={styles.styleOfFirstText}>{MiddleText}</Text>
      </View>
      <View style={styles.viewOfText}>
        <Text style={styles.priceTextStyle}>
          {getCommaSeparatedValue(LastPrice || 0) || 0}
        </Text>
        <Text style={styles.styleOfFirstText}>{LastText}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainView: {
    width: '100%',
    flexDirection: 'row',
    flex: 1,
    borderRadius: 5,
    borderColor: Colors.primaryBorderColor,
    borderWidth: 2,
    marginTop: '5%',
    height: responsiveHeight(14),
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors?.optionsView,
  },
  viewOfText: {
    flex: 1,
    marginTop: responsiveHeight(2),
  },
  priceTextStyle: {
    color: Colors?.white,
    fontSize: responsiveFontSize(2.2),
    fontWeight: 'bold',
    textAlign: 'center',
  },
  styleOfFirstText: {
    color: Colors?.white,
    textAlign: 'center',
    height: responsiveHeight(5),
    marginTop: responsiveHeight(2),
    width: responsiveWidth(25),
    alignSelf: 'center',
    fontSize: responsiveFontSize(1.3),
    fontWeight: 'bold',
  },
});

export default ContainerWithFields;
