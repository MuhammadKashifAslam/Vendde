import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  Button,
  CrossButton,
  GradientButton,
  Image,
  MiddleText,
  TextInput,
} from '../../../../Components';
import {FONT_SIZE, PlaceHolders} from '../../../../Constants';
import {Colors, Fonts} from '../../../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  PICKERBORDERRADIUS,
} from '../../../../Themes/Helpers';

export interface Props {
  closeModal?(): void;
  vehicleData?: string;
  title?: any;
  subTitle?: any;
  onPressYes?(): void;
  LeftButtonTitle?: string;
  RightButtonTitle?: string;
  type?: any;
  setPassword?(value): void;
  password?: any;
  venddorInfo?: any;
  titleStyle?: any;
}

const ConfirmationModal: React.FC<Props> = ({
  closeModal,
  vehicleData,
  title,
  subTitle,
  titleStyle,
  onPressYes,
  LeftButtonTitle,
  RightButtonTitle,
  type,
  setPassword,
  password,
  venddorInfo,
}) => {
  const onPressClose = () => {
    setPassword(null), closeModal();
  };
  return type === 'passwordConfirmation' ? (
    <View style={[styles.container]}>
      {/* <Text style={[styles.textStyle, titleStyle]}>{title}</Text> */}
      <TextInput
        placeholder={PlaceHolders?.password}
        containerStyle={{marginVertical: responsiveHeight(3)}}
        titleStyle={styles?.passwordStyle}
        placeholderTextColor={Colors.dimWhite}
        title={title}
        style={styles.textInputView}
        onChangeText={(text) => {
          setPassword(text);
          // setdrivingLicence(text), check(text, 'drivingLicence');
        }}
        // value={drivingLicence}
        secureTextEntry={true}
        selectTextOnFocus
      />
      {subTitle ? <Text style={styles.description}>{subTitle}</Text> : null}
      <View style={styles.buttonWrapper}>
        <Button
          onPress={onPressClose}
          title={RightButtonTitle ? RightButtonTitle : 'NO'}
          style={styles.button}
          titleStyle={styles.searchButtonTitle}
        />

        <GradientButton
          disabled={password ? false : true}
          onPress={onPressYes}
          title={LeftButtonTitle ? LeftButtonTitle : 'Yes'}
          style={[styles.button, password || styles.disabledSearchButton]}
          titleStyle={styles.searchButtonTitle}
        />
      </View>
    </View>
  ) : type === 'unMatchVenddor' ? (
    <View style={styles.container}>
      <CrossButton style={styles?.crossBtnStyle} onPress={closeModal} />

      <Text style={styles.description}>
        You might have ongoing transactions!
      </Text>

      <Text style={styles.textStyle}>{title}</Text>
      <View style={styles.cardContainer}>
        <View style={styles.cardImageview}>
          <Image
            placeHolderType={'User'}
            style={styles.cardImage}
            source={{uri: venddorInfo?.imageUrl}}
          />
        </View>

        <Text style={styles.cardName}>
          {venddorInfo?.firstName + ' ' + venddorInfo?.lastName}
        </Text>
      </View>
      <Text style={styles.description}>{subTitle}</Text>
      <View style={styles.buttonWrapper}>
        <Button
          onPress={closeModal}
          title={RightButtonTitle ? RightButtonTitle : 'NO'}
          style={[styles.noButton]}
          titleStyle={styles.searchButtonTitle}
        />
        <Button
          onPress={onPressYes}
          title={LeftButtonTitle ? LeftButtonTitle : 'Yes'}
          style={styles.searchButton}
          titleStyle={styles.searchButtonTitle}
        />
      </View>
    </View>
  ) : (
    <View style={styles.container}>
      {title ? <Text style={styles.title}>{title}</Text> : null}

      {subTitle ? <Text style={styles.description}>{subTitle}</Text> : null}
      <View style={styles.buttonWrapper}>
        <Button
          onPress={closeModal}
          title={RightButtonTitle ? RightButtonTitle : 'NO'}
          style={styles.button}
          titleStyle={styles.searchButtonTitle}
        />
        <GradientButton
          onPress={onPressYes}
          title={LeftButtonTitle ? LeftButtonTitle : 'Yes'}
          style={styles.button}
          titleStyle={styles.searchButtonTitle}
        />
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors?.garageRow,
    width: responsiveWidth(90),
    borderRadius: responsiveFontSize(2),
    padding: '5%',
  },
  textInputView: {
    ...PICKERBORDERRADIUS,
    fontSize: responsiveFontSize(1.6),
    fontFamily: Fonts.bold,
    backgroundColor: Colors?.pickerNewColor,
    paddingHorizontal: responsiveWidth(4),
    height: responsiveHeight(6),
    width: '100%',

    borderColor: Colors.optionsView,
    borderWidth: responsiveFontSize(0.1),
  },
  crossBtnStyle: {
    alignSelf: 'flex-start',
    bottom: responsiveHeight(2),
  },
  buttonWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',

    marginTop: responsiveHeight(5),
  },
  button: {
    width: '49%',
    height: responsiveHeight(6.5),
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    ...BORDERRADIUSNew,
  },
  searchButton: {
    width: responsiveHeight(19),
    height: responsiveHeight(6),
    margin: '2%',
    ...BORDERRADIUSNew,
  },
  disabledSearchButton: {
    // backgroundColor: '#363636',
    // borderWidth: responsiveHeight(0.25),
    // borderColor: Colors?.primaryBorderColor,
    height: responsiveHeight(6.5),
  },
  noButton: {
    width: responsiveHeight(19),
    borderWidth: responsiveHeight(0.25),
    borderColor: Colors.primaryButton,
    backgroundColor: '#363636',
    borderRadius: 5,
    margin: '2%',
  },
  searchButtonTitle: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
  },
  title: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.x1Large,
    marginBottom: '3%',
    alignSelf: 'flex-start',
  },
  cartextStyle: {
    color: Colors.white,
    // backgroundColor: '#000',
    marginVertical: '2%',
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(2.5),
    // lineHeight: 25,
  },
  description: {
    color: Colors.darkText,
    marginVertical: responsiveHeight(2),
    fontSize: FONT_SIZE.small,
    lineHeight: FONT_SIZE.x1Large,
  },
  textStyle: {
    color: Colors?.white,
    textAlign: 'center',
  },
  cardContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    // flex: 1,
    marginTop: responsiveHeight(5),
    marginBottom: responsiveWidth(1),
  },
  passwordStyle: {
    fontSize: FONT_SIZE?.medium,
    fontFamily: Fonts?.bold,
    paddingLeft: responsiveWidth(2),
  },
  cardImageview: {
    height: responsiveFontSize(15),
    width: responsiveFontSize(15),
    borderRadius: responsiveFontSize(15) / 2,
    overflow: 'hidden',
    margin: responsiveFontSize(1),
  },
  cardImage: {
    height: '100%',
    width: '100%',
  },
  mainView: {
    backgroundColor: Colors?.settingHeader,
  },
  cardName: {
    fontSize: FONT_SIZE.extraSmall,
    color: 'white',
    paddingTop: '5%',
    fontFamily: Fonts.regular,
    textTransform: 'uppercase',
  },
});

export default ConfirmationModal;
