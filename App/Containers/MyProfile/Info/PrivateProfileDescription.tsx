import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  dateFormat,
  DatePlaceHolder,
  FONT_SIZE,
  UserRole,
} from '../../../Constants';
import {CloseEye, Eye} from '../../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../../Themes';
import {BORDERRADIUS} from '../../../Themes/Helpers';
import {getTimeDifference} from '../../../Utilities';

interface Props {
  profileData: any;
  user: any;
  previousData: any;
  hideDl: any;
  confirmUserPassword: any;
  hideSin: any;
  onDLEyePressed(): void;
  onSINEyePressed(): void;
  isShowSin: any;
}
const LINE_HEIGHT = responsiveHeight(3);
const PrivateProfileDescription: React.FC<Props> = ({
  profileData,
  previousData,
  user,
  hideDl,
  confirmUserPassword,
  hideSin,
  onDLEyePressed,
  onSINEyePressed,
  isShowSin,
}) => {
  const VenddorLanguages = (item: any, index: any) => {
    return (
      <Text
        style={[
          styles.textInput,
          !item?.language?.name && styles.disabledTextInput,
        ]}>
        {(index ? ', ' : '') + item?.language?.name}
      </Text>
    );
  };
  return (
    <View>
      <View style={styles.blockContainer}>
        <View style={styles.leftView}>
          <Text style={styles.smallText}>Cell</Text>
          <Text style={styles.smallText}>Email</Text>

          {__DEV__ ? <Text style={styles.smallText}>UserId</Text> : null}
          <Text style={styles.smallText}>Address</Text>
        </View>
        <View style={[styles.middleView]}>
          <Text
            style={[
              styles.textInput,
              !profileData?.cellNumber && styles.disabledTextInput,
            ]}>
            {profileData?.cellNumber || 'Cell Number'}
          </Text>
          <Text
            numberOfLines={1}
            style={[
              styles.textInput,
              !profileData?.email && styles.disabledTextInput,
            ]}>
            {profileData?.email || 'Email Address'}
          </Text>
          {__DEV__ ? (
            <Text numberOfLines={1} style={styles.textInput}>
              {profileData?.userId || 'userIdfordev'}
            </Text>
          ) : null}

          <Text
            style={[
              styles.textInput,
              !profileData?.addressLine1 && styles.disabledTextInput,
            ]}>
            {profileData?.addressLine1 || 'Street'}
          </Text>

          <Text
            style={[
              styles.textInput,
              !profileData?.addressLine2 && styles.disabledTextInput,
            ]}>
            {profileData?.addressLine2 || 'City'}
          </Text>

          <Text
            style={[
              styles.textInput,
              !profileData?.addressLine3 && styles.disabledTextInput,
            ]}>
            {profileData?.addressLine3 || 'Province'}
          </Text>
        </View>
      </View>
      <View style={styles.blockContainer}>
        <View style={styles.leftView}>
          <Text style={styles.smallText}>D.O.B</Text>
          <Text style={styles.smallText}>DL#</Text>
          <Text style={styles.smallText}>SIN</Text>
        </View>

        <View style={[styles.middleView]}>
          <Text
            numberOfLines={1}
            style={[
              styles.textInput,
              !profileData?.dob && styles.disabledTextInput,
            ]}>
            {dateFormat(profileData?.dob) || DatePlaceHolder}
          </Text>
          <Text
            numberOfLines={1}
            style={[
              styles.textInput,
              (!profileData?.drivingLicence ||
                (previousData && !profileData?.isPrivate)) &&
                styles.disabledTextInput,
            ]}>
            {profileData?.drivingLicence
              ? (previousData && !profileData?.isPrivate) ||
                (!previousData && hideDl)
                ? 'xxxxxxxxxxxxxxx'
                : confirmUserPassword?.DL || profileData?.drivingLicence
              : 'N/A'}
          </Text>
          <Text
            numberOfLines={1}
            style={[
              styles.textInput,
              (!profileData?.sin ||
                (previousData && !profileData?.isPrivate)) &&
                styles.disabledTextInput,
            ]}>
            {profileData?.sin
              ? (!previousData && hideSin) ||
                (previousData && !profileData?.isPrivate)
                ? 'xxxxxxxxxx'
                : confirmUserPassword?.Sin || profileData?.sin
              : 'N/A'}
          </Text>
          {/* {user?.roleId === UserRole?.member ? ( sarrfraz said to hide this one.
            <Text style={[styles.textInput, styles.checkBoxLabel]}>
              I allow my connected Venddor and Venddealers to see my Social
              Insurance Number and Driver License Number
            </Text>
          ) : null} */}
        </View>
        <View style={styles.rightView}>
          <Text style={styles.smallText}> </Text>
          {profileData?.drivingLicence ? (
            <TouchableOpacity
              disabled={previousData ? true : false}
              style={styles.toggleButton}
              onPress={onDLEyePressed}>
              {(!previousData && hideDl) ||
              (previousData && !profileData?.isPrivate) ? (
                <CloseEye
                  width={FONT_SIZE.large}
                  height={FONT_SIZE.large}
                  fill={Colors.lightText}
                />
              ) : (
                <Eye
                  width={FONT_SIZE.large}
                  height={FONT_SIZE.large}
                  fill={Colors.lightText}
                />
              )}
            </TouchableOpacity>
          ) : (
            <View style={styles.toggleButton} />
          )}
          {profileData?.sin ? (
            <TouchableOpacity
              disabled={previousData ? true : false}
              style={styles.toggleButton}
              onPress={onSINEyePressed}>
              {(!previousData && hideSin) ||
              (previousData && !profileData?.isPrivate) ? (
                <CloseEye
                  width={FONT_SIZE.large}
                  height={FONT_SIZE.large}
                  fill={Colors.lightText}
                />
              ) : (
                <Eye
                  width={FONT_SIZE.large}
                  height={FONT_SIZE.large}
                  fill={Colors.lightText}
                />
              )}
            </TouchableOpacity>
          ) : (
            <View style={styles.toggleButton} />
          )}
          {/* {user?.roleId === UserRole?.member ? (
            <CheckBox
              // onRightSmall
              disabled={true}
              boxdesign={'new'}
              checked={isShowSin}
              textTransform={'none'}
              style={styles.checkBoxContainer}
            />
          ) : null} */}
        </View>
      </View>

      <View style={styles.blockContainer}>
        <View style={styles.leftView}>
          <Text style={styles.smallText}>Member Since</Text>
          {/* <Text style={styles.smallText}>Never Contact</Text> */}
          <Text style={styles.smallText}>Account Status</Text>
          <Text style={styles.smallText}>Account Type</Text>
          <Text style={styles.smallText}>Last Active</Text>
          <Text style={styles.smallText}>Account #</Text>
        </View>

        <View style={[styles.middleView]}>
          <Text
            numberOfLines={1}
            style={[
              styles.textInput,
              !profileData?.joinedDate && styles.disabledTextInput,
            ]}>
            {dateFormat(profileData?.joinedDate) || 'N/A'}
          </Text>
          {/* <Text
            numberOfLines={1}
            style={[styles.textInput, styles.disabledTextInput]}>
            From - To
          </Text> */}
          <Text
            numberOfLines={1}
            style={[
              styles.textInput,
              !profileData?.accountStatus && styles.disabledTextInput,
            ]}>
            {profileData?.accountStatus || 'Active Status'}
          </Text>

          <Text
            numberOfLines={1}
            style={[
              styles.textInput,
              !profileData?.userTypeName && styles.disabledTextInput,
            ]}>
            {profileData?.userTypeName || 'Your Role'}
          </Text>
          {/* <Text
            numberOfLines={1}
            style={[styles.textInput, !data?.sin && styles.disabledTextInput]}>
            {data?.sin}
          </Text> */}
          <Text
            numberOfLines={1}
            style={[
              styles.textInput,
              !profileData?.lastLoginDate && styles.disabledTextInput,
            ]}>
            {getTimeDifference(profileData?.lastLoginDate) || 'Last Active'}
          </Text>

          <Text
            numberOfLines={1}
            style={[
              styles.textInput,
              !profileData?.accountId && styles.disabledTextInput,
            ]}>
            {profileData?.accountId || 'Account Number'}
          </Text>
        </View>
      </View>
      <View style={styles?.languageView}>
        <Text style={styles.smallText}>Language</Text>
        {user?.roleId === UserRole.venddor &&
        user &&
        !previousData &&
        user?.userLanguages?.length > 0 ? (
          <View style={styles?.VenddorlanguageView}>
            {user?.userLanguages.map(VenddorLanguages)}
          </View>
        ) : (
          <Text
            numberOfLines={1}
            style={[
              styles.textInput,
              styles.memberLanguageStyle,
              !profileData?.languages && styles.disabledTextInput,
            ]}>
            {profileData?.languages || 'N/A'}
          </Text>
        )}
      </View>
      <View style={styles?.languageView}>
        <Text style={styles.smallText}>Occupation</Text>
        <Text
          numberOfLines={1}
          style={[
            styles.textInput,
            styles?.occuptionStyle,
            !profileData?.occupation && styles.disabledTextInput,
          ]}>
          {profileData?.occupation || 'N/A'}
        </Text>
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  blockContainer: {
    flexDirection: 'row',
    marginBottom: '4%',
    zIndex: 5,
    paddingRight: '5%',
  },
  leftView: {
    width: '35%',
    marginTop: responsiveHeight(2),
  },
  smallText: {
    color: Colors.lightText,
    fontSize: FONT_SIZE.medium,
    lineHeight: LINE_HEIGHT,
    fontFamily: Fonts.regular,
  },
  VenddorlanguageView: {
    flexDirection: 'row',
    marginLeft: responsiveWidth(11),
  },
  occuptionStyle: {
    marginLeft: responsiveWidth(8.4),
    width: '70%',
  },
  rightView: {
    marginRight: '3%',
    paddingHorizontal: '2%',
    marginTop: responsiveHeight(1.8),
    paddingBottom: '1%',
    ...BORDERRADIUS,
    zIndex: 5,
  },
  textInput: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    color: Colors.white,
    lineHeight: LINE_HEIGHT,
  },
  disabledTextInput: {
    color: Colors.dimWhite,
  },
  middleView: {
    marginRight: '3%',
    paddingHorizontal: '1%',
    paddingBottom: '1%',
    ...BORDERRADIUS,
    zIndex: 5,
    flex: 1,
    marginTop: responsiveHeight(2),
  },
  checkBoxLabel: {
    fontSize: FONT_SIZE.extraSmall,
    marginVertical: responsiveHeight(2),
  },
  checkBoxContainer: {
    marginVertical: responsiveHeight(2),
  },
  toggleButton: {
    height: LINE_HEIGHT,
    width: LINE_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },

  languageView: {
    flexDirection: 'row',
    flex: 1,
  },
  memberLanguageStyle: {
    marginLeft: responsiveWidth(11.5),
  },
});

export default PrivateProfileDescription;
