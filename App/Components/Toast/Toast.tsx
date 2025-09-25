import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import ToastLibrary from 'react-native-toast-message';
import {FONT_SIZE, ICON_SIZE, Toast_Types} from '../../Constants';
import {
  crossToast as CrossToast,
  errorToast,
  infoToast,
  successToast,
  warningToast,
} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';

interface Props {
  type?: 'Error' | 'Success' | 'Info' | 'Warning' | string;
  text1?: string;
  text2?: string;
}

const Toast: React.FC<Props> = (props) => {
  const [isVisibleToast, setisVisibleToast] = useState(false);

  const {type, text1, text2, isVisible} = props;
  let Icon = errorToast;
  switch (type) {
    case Toast_Types.error:
      Icon = errorToast;
      break;

    case Toast_Types.success:
      Icon = successToast;
      break;

    case Toast_Types.info:
      Icon = infoToast;
      break;

    case Toast_Types.warning:
      Icon = warningToast;
      break;
  }

  const hideToast = () => {
    try {
      ToastLibrary.hide();
      setisVisibleToast(false);
    } catch (e) {}
  };

  useEffect(() => {
    if (isVisible) {
      setisVisibleToast(true);
    } else {
      setTimeout(() => {
        setisVisibleToast(false);
      }, 2000);
    }
  }, [isVisible]);

  return isVisibleToast ? (
    <View style={styles.container}>
      <View style={styles.row}>
        <Icon
          style={styles.icon}
          height={responsiveFontSize(2.5)}
          width={responsiveFontSize(2.5)}
          fill={Colors.primary}
        />

        <View style={styles.textWrapper}>
          {text1 ? <Text style={styles.test1}>{text1}</Text> : null}
          {text2 ? <Text style={styles.test2}>{text2}</Text> : null}
        </View>
      </View>

      <TouchableOpacity style={styles.iconButton} onPress={hideToast}>
        <CrossToast
          style={styles.icon}
          color={Colors.primary}
          height={responsiveFontSize(1.5)}
          width={responsiveFontSize(1.5)}
        />
      </TouchableOpacity>
    </View>
  ) : null;
};

Toast.defaultProps = {
  text1: 'Error',
  text2: 'We’re sorry. Something went wrong',
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    position: 'absolute',
    top: 0,
    width: responsiveWidth(95),
    alignSelf: 'center',

    zIndex: 1,
    marginTop: '25%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: '4%',

    borderColor: Colors.greyText,
    borderWidth: StyleSheet.hairlineWidth,
    ...BORDERRADIUS,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  textWrapper: {
    flex: 1,
  },

  test1: {
    color: Colors.placeHolder,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
  },

  test2: {
    color: Colors.placeHolder,
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.medium,
  },
  icon: {
    height: ICON_SIZE.m,
    width: ICON_SIZE.m,
    tintColor: '#EF4545',
    marginHorizontal: '5%',
  },
  iconButton: {
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Toast;
