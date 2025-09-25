import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {GradientButton, Header} from '../../Components';
import {FONT_SIZE, ICON_SIZE, navigation} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {TestDriveSuccessIcon} from '../../Images/SVGIcons/SvgIcons';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import colors from '../../Themes/Colors';
import {ROLES} from '../../Utilities';
import {ROUTE} from '../../Navigation/RouteNames';
interface Props {
  route?: any;
}

const TestDriveSuccess: React.FC<Props> = ({route}) => {
  const data = route?.params?.data;

  const onGoBack = () => {
    navigation?.navigate(ROUTE?.ListingVehicleDetails);
  };
  return (
    <View style={styles.container}>
      <Header
        // type={'Setting_Header'}
        isNestedTitle={data?.garageName}
        title={'Book A Test Drive'}
        onBackPress={onGoBack}
      />

      <View style={styles.subContainer}>
        <View style={styles?.mainView}>
          <TestDriveSuccessIcon
            width={ICON_SIZE.x8Large}
            height={ICON_SIZE.x7Large}
            color={Colors.white}
          />
        </View>
        <Text style={styles.Heading}>Success!</Text>
        <Text style={styles.description}>
          Your test drive preferences have been received. A Vendde
          representative will reach out to you shortly to confirm.
        </Text>
        <GradientButton
          title="Close"
          onPress={onGoBack}
          style={styles?.testDriveStyle}
          color={[Colors.newNotSelectedPrimary, Colors.newNotSelectedPrimary]}
        />
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors?.blackLight,
  },
  subContainer: {
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(5),
  },
  Heading: {
    fontSize: FONT_SIZE.x5Large,
    fontFamily: Fonts.bold,
    color: colors.white,
    alignSelf: 'center',
    paddingBottom: responsiveHeight(2),
  },
  mainView: {
    paddingVertical: responsiveHeight(5),
  },
  description: {
    color: colors.white,
    lineHeight: responsiveHeight(2),
    paddingHorizontal: responsiveWidth(3),
    textAlign: 'center',
    fontSize: FONT_SIZE.small,
  },
  testDriveStyle: {
    width: '100%',
    alignSelf: 'center',
    marginTop: responsiveHeight(10),
    borderRadius: responsiveFontSize(2),
  },
});

export default TestDriveSuccess;
