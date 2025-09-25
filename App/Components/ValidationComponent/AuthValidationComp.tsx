import React, {useRef, useState} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {TextInput} from '../../Components';
import {PlaceHolders} from '../../Constants';
import {CloseEye, Eye} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import Validation from '../CheckValidation/Validation';

export interface Props {
  validateForEmail(): void;
  email: any;
  emailerror: any;
  iswrite: any;
  password: any;
  passworderror: any;
  validateForPassword(): void;
  isPassword: boolean;
  style: StyleProp<ViewStyle>;
}

const AuthValidationComp = ({
  email,
  emailerror,
  validateForEmail,
  password,
  passworderror,
  validateForPassword,
  isPassword,
  style,
}) => {
  const secondText = useRef('');
  const [hidePass, setHidePass] = useState(true);

  const onFocusChange = (event) => {
    secondText.current.focus();
  };

  return (
    <View style={[styles.container, style]}>
      {isPassword ? (
        <View style={[styles?.input, emailerror && styles.error]}>
          <TextInput
            // ref={secondText}
            value={password}
            placeholder={PlaceHolders?.password}
            placeholderTextColor={Colors?.lightText}
            maxLength={21}
            autoCapitalize={'none'}
            style={styles.TextinputView}
            onChangeText={validateForPassword}
            selectionColor={Colors?.white}
            caretHidden={false}
            secureTextEntry={hidePass ? true : false}
          />

          <TouchableOpacity
            style={styles?.PasswordPrewiewIcon}
            onPress={() => setHidePass((p) => !p)}>
            {hidePass ? (
              <CloseEye width={20} height={20} color={Colors?.white} />
            ) : (
              email &&
              password && <Eye width={20} height={20} color={Colors?.white} />
            )}
          </TouchableOpacity>
        </View>
      ) : (
        <View style={[styles?.input, emailerror && styles.error]}>
          <TextInput
            value={email}
            autoCapitalize={'none'}
            maxLength={50}
            placeholder={PlaceHolders?.email}
            style={styles.TextinputView}
            onChangeText={validateForEmail}
            placeholderTextColor={Colors?.lightText}
            // onSubmitEditing={(event) => {
            //   secondText.current.focus();
            // }}
          />
          {email ? <Validation EmailError={emailerror} /> : null}
        </View>
      )}
      {isPassword ? (
        <Text style={styles.ErrorStyle}>{passworderror}</Text>
      ) : (
        <Text style={styles.ErrorStyle}>{emailerror}</Text>
      )}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  viewOfPassword: {
    paddingLeft: responsiveWidth(2),
  },
  loginButtonStyle: {
    borderColor: Colors.darkBlue,
    backgroundColor: Colors.primaryButton,
  },
  EditView: {
    right: responsiveWidth(4),
    position: 'absolute',
    alignSelf: 'center',
  },

  TextinputView: {
    paddingRight: responsiveWidth(8),
    paddingLeft: responsiveWidth(5),
    width: responsiveWidth(85),
  },
  input: {
    borderColor: Colors.dimWhite,
    width: responsiveWidth(85),
    borderWidth: 0.5,
    //TODO: use this border radius BORDERRADIUS from theme/helpers
    borderRadius: responsiveFontSize(1),
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    color: Colors.white,
  },

  error: {
    borderColor: Colors?.error,
  },
  PasswordPrewiewIcon: {
    alignSelf: 'center',
    right: responsiveWidth(4),
    position: 'absolute',
  },

  ErrorStyle: {
    color: Colors?.error,
    fontFamily: Fonts.Bold,
    fontSize: responsiveFontSize(1.5),
    marginTop: responsiveHeight(1),
    textAlign: 'center',
    marginLeft: responsiveWidth(2),
    width: responsiveWidth(80),
  },
});

export default AuthValidationComp;
