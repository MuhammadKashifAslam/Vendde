import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {Button, GradientButton, Separator} from '..';
import {FONT_SIZE, newDateFormat, SIZE, currentDate} from '../../Constants';
//eslint-disable-next-line
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../Themes/Helpers';
import OnFido from '../OnFido/Onfido';

export interface Props {
  headerText?: string;
  name?: string;
  adoptSignature?(): void;
  Signature?: any;
  containerStyle?: any;
  buttonStyle?: any;
  signatureType?: string;
  NameType?: string;
  SeparatorStyle?: any;
  isButtonShow?: Boolean;
  nameStyle?: any;
  date?: any;
  isSignatureAvailable?: any;
  onfidoReport?: any;

  from?: any;
}

const AggrementSignature: React.FC<Props> = ({
  headerText,
  name,
  adoptSignature,
  Signature,
  containerStyle,
  buttonStyle,
  signatureType,
  NameType,
  SeparatorStyle,
  isButtonShow,
  nameStyle,
  date,
  isSignatureAvailable,
  onfidoReport,

  from,
}) => {
  const [isOnfido, setisOnfido] = useState(false);
  const getOnfidoStatus = useSelector(
    (state: IState) => state?.user?.getOnfidoStatus
  );

  useEffect(() => {
    if (!onfidoReport) {
      if (!getOnfidoStatus?.loading) {
        setTimeout(() => {
          setisOnfido(true);
        }, 2000);
      }
    }
  }, [onfidoReport, getOnfidoStatus]);

  return (
    <View style={[styles.container, containerStyle]}>
      {headerText ? <Text style={styles.headerText}>{headerText}</Text> : null}
      <View style={styles.upperContainer}>
        <Text style={[styles.nameText, styles?.memberTextStyle]}>{name}</Text>
        {Signature ? (
          <FastImage
            style={styles.imageStyle}
            resizeMode={'stretch'}
            tintColor={Colors?.darkText}
            source={{
              uri: Signature?.replace(/^\s+|\s+$/g, '') ? Signature : '',
            }}
          />
        ) : isButtonShow ? (
          !onfidoReport && isOnfido ? (
            <OnFido
              from={true}
              onfidoContainerStyle={styles?.onfidoContainerStyle}
            />
          ) : Signature ? null : (
            <GradientButton
              titleStyle={styles.buttonTitle}
              style={[styles.buttonForDigiSign, buttonStyle]}
              title={isSignatureAvailable ? 'Use Saved' : 'Sign'}
              onPress={adoptSignature}
            />
          )
        ) : null}
      </View>
      <Separator style={[styles.separator, SeparatorStyle]} />
      <View style={styles.lowerContainer}>
        <Text style={[styles.nameText, nameStyle]}>
          {NameType ? NameType : 'Name'}
        </Text>
        {from === 'listingAgreement' && (
          <Text style={styles.dateText}>
            {date && newDateFormat(currentDate())}{' '}
          </Text>
        )}
        <Text style={[styles.nameText, nameStyle]}>
          {signatureType ? signatureType : 'Signature'}{' '}
        </Text>
      </View>
      <View style={styles?.dateView}>
        {date && from !== 'listingAgreement' ? (
          <>
            <Text style={styles.dataStyle}>{date && date}</Text>

            <Text style={styles.dataStyle}>{date ? '' : 'Date'}</Text>
          </>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.optionsView,
    padding: responsiveFontSize(2),
    marginHorizontal: responsiveFontSize(1),
  },
  headerText: {
    color: Colors.white,
    marginBottom: responsiveFontSize(5),
    borderRadius: 2,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.regular,
  },
  upperContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // marginLeft: responsiveWidth(4),
    width: responsiveWidth(86),
  },
  lowerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // marginHorizontal: responsiveWidth(4),
    width: responsiveWidth(86),
  },
  separator: {
    flex: 1,
    width: responsiveWidth(86),
    alignSelf: 'center',
    backgroundColor: Colors.searchBarPlaceholder,
  },
  nameText: {
    color: Colors?.white,
    alignSelf: 'flex-end',
    textTransform: 'capitalize',
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.regular,
  },
  dateText: {
    color: Colors.white,
    alignSelf: 'flex-end',
    textTransform: 'capitalize',
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts?.regular,
  },
  buttonTitle: {
    fontSize: FONT_SIZE?.medium,
    fontFamily: Fonts?.bold,
  },
  buttonForDigiSign: {
    width: responsiveWidth(30),
    ...BORDERRADIUSNew,
    height: SIZE.medium,
    marginTop: responsiveFontSize(2),
    alignSelf: 'center',
    backgroundColor: 'red',
  },
  imageStyle: {
    height: responsiveFontSize(7),
    width: '50%',
    tintColor: Colors?.white,
  },
  dateView: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: responsiveFontSize(1),
    width: responsiveWidth(86),
    marginLeft: responsiveWidth(1),
  },
  dataStyle: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.regular,
    marginHorizontal: responsiveWidth(1),
  },
  memberTextStyle: {
    flex: 1,
    fontFamily: Fonts?.regular,
    fontSize: FONT_SIZE?.large,
  },
  onfidoContainerStyle: {
    width: responsiveWidth(25),
    height: responsiveHeight(6.5),
  },
});
export default AggrementSignature;
