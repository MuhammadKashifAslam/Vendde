import React, {useState} from 'react';
import {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

import {TextInput} from '../../Components';
import {ICON_SIZE, IOS, PlaceHolders} from '../../Constants';
import {CloseEye, Eye} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import Validation from '../CheckValidation/Validation';

export interface Props {
  validateForEmail?(): void;
  email?: any;
  EmailError?: any;
  password?: any;
  passwordError?: any;
  validateForPassword?(): void;
  isPassword?: boolean;
  style?: StyleProp<ViewStyle>;
  LastName?: any;
  LastNameError?: any;
  FirstNameError?: any;
  FirstName?: any;
  isFirstName?: any;
  validateLastName?(): void;
  isLastName?: any;
  validateFirstName?(): void;
  isEmail?: any;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

const CreatedAccountValidation: React.FC<Props> = ({
  validateLastName,
  isLastName,
  isFirstName,
  FirstName,
  validateFirstName,
  FirstNameError,
  LastNameError,
  isEmail,
  email,
  EmailError,
  validateForEmail,
  password,
  passwordError,
  validateForPassword,
  isPassword,
  style,
  LastName,
  autoCapitalize,
}) => {
  const [hidePass, setHidePass] = useState(isPassword);
  return (
    <View style={style}>
      <View
        style={[
          styles.input,
          FirstNameError || LastNameError || EmailError || passwordError
            ? styles.error
            : null,
        ]}>
        <TextInput
          keyboardType={isEmail ? 'email-address' : 'default'}
          value={
            FirstName
              ? FirstName
              : LastName
              ? LastName
              : email
              ? email
              : password
              ? password
              : null
          }
          autoCapitalize={autoCapitalize}
          selectionColor={Colors?.white}
          placeholder={
            isFirstName
              ? PlaceHolders?.firstName
              : isLastName
              ? PlaceHolders?.lastName
              : isEmail
              ? PlaceHolders?.email
              : isPassword
              ? PlaceHolders?.password
              : null
          }
          onChangeText={
            isFirstName
              ? validateFirstName
              : isLastName
              ? validateLastName
              : isEmail
              ? validateForEmail
              : isPassword
              ? validateForPassword
              : null
          }
          style={styles.TextinputView}
          placeholderTextColor={Colors?.lightText}
          caretHidden={false}
          secureTextEntry={hidePass}
          disabledisableCapsLock={true}
        />
        {isPassword ? (
          <TouchableOpacity
            style={styles?.PasswordPrewiewIcon}
            onPress={() => setHidePass((p) => !p)}>
            {hidePass ? (
              <CloseEye
                width={ICON_SIZE.m - 5}
                height={ICON_SIZE.m - 5}
                color={Colors?.lightText}
              />
            ) : (
              <Eye
                width={ICON_SIZE.m - 5}
                height={ICON_SIZE.m - 5}
                color={Colors?.white}
              />
            )}
          </TouchableOpacity>
        ) : null}

        {FirstName || LastName || email ? (
          <Validation
            FirstNameError={FirstNameError}
            LastNameError={LastNameError}
            EmailError={EmailError}
          />
        ) : null}
      </View>
      <Text style={styles.ErrorStyle}>
        {FirstNameError || LastNameError || EmailError || passwordError}
      </Text>
    </View>
  );
};

CreatedAccountValidation.defaultProps = {
  autoCapitalize: 'sentences',
};

// styles
const styles = StyleSheet.create({
  input: {
    borderColor: Colors.dimWhite,
    width: responsiveWidth(85),
    borderWidth: 0.5,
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
    paddingRight: responsiveWidth(4),
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    height: '100%',
  },

  ErrorStyle: {
    color: Colors?.error,
    fontFamily: Fonts.regular,
    fontSize: responsiveFontSize(1.5),
    marginTop: responsiveHeight(1),
    textAlign: 'center',
    marginLeft: responsiveWidth(2),
    bottom: responsiveHeight(0.3),
    width: responsiveWidth(80),
  },
  TextinputView: {
    paddingRight: responsiveWidth(IOS ? 6 : 12),
    paddingLeft: responsiveWidth(5),
    width: responsiveWidth(IOS ? 79 : 85),
  },
});

const MemodFuncComponent = React.memo(CreatedAccountValidation);
export default MemodFuncComponent;
