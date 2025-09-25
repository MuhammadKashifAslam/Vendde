import React, {ReactElement} from 'react';
import {
  Image,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {CheckBox} from '..';
import {FONT_SIZE, ICON_SIZE} from '../../Constants';
import {Colors, Fonts, Images} from '../../Themes';
import {capitalizeFirstLertter} from '../../Utilities';

export interface Props {
  items?: any;
  isChecked?: any;
  onCheckBoxPressed?(): void;
  VehicleHistory?(): void;
  type?: 'valuation' | 'addVehicle';
  title?: string;
  setisChecked?(item: any): void;
  showCustomComponent?: boolean;
  onlyYes?: boolean;
  customComponent?: ReactElement;
  style?: StyleProp<ViewStyle>;
  infoText?: string;
  isCarFaxCapital?: boolean;
  titleStyle?: StyleProp<ViewStyle>;
}

const HistoryDetail: React.FC<Props> = ({
  isChecked,
  title,
  setisChecked,
  showCustomComponent,
  customComponent,
  onlyYes,
  style,
  infoText,
  isCarFaxCapital,
  titleStyle,
}) => {
  const onYesPressed = () => setisChecked(true);
  const onNoPressed = () => setisChecked(false);
  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.title, titleStyle]}>
        {isCarFaxCapital ? title : capitalizeFirstLertter(title)}
      </Text>

      <View style={styles.checkBoxWrapper}>
        {showCustomComponent && customComponent ? (
          customComponent
        ) : (
          <>
            <TouchableOpacity
              style={[styles?.yesStyleView, isChecked && styles?.selectedStyle]}
              onPress={onYesPressed}>
              <Text style={styles?.textStyle}>Yes</Text>
            </TouchableOpacity>
            {!onlyYes && (
              <TouchableOpacity
                style={[
                  styles?.yesStyleView,
                  !isChecked && styles?.selectedStyle,
                ]}
                onPress={onNoPressed}>
                <Text style={styles?.textStyle}>No</Text>
              </TouchableOpacity>
            )}
          </>
        )}
      </View>
      {infoText ? (
        isChecked && infoText ? null : (
          <View style={styles.infoButton}>
            <Text numberOfLines={2} style={styles.infoText}>
              {infoText}
            </Text>
          </View>
        )
      ) : null}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: '9%',
  },
  title: {
    color: Colors.darkText,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.small,
    textTransform: 'none',
  },

  yesStyleView: {
    flex: 1,
    margin: responsiveWidth(0.8),
    alignItems: 'center',
    height: responsiveHeight(5.5),
    justifyContent: 'center',
    backgroundColor: Colors?.newNotSelectedPrimary,
    borderRadius: responsiveFontSize(1.5),
  },

  labelStyle: {
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.extraSmall,
    marginLeft: responsiveWidth(6),
  },
  checkBoxStyle: {
    marginLeft: responsiveWidth(4),
  },

  checkBoxWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginTop: responsiveHeight(3.5),
  },

  checkBox: {
    flex: 1,
  },
  infoButton: {
    flexDirection: 'row',
    padding: '3%',
  },
  infoIcon: {
    marginRight: '3%',
    height: ICON_SIZE.s,
    width: ICON_SIZE.s,
    tintColor: Colors.golden,
  },
  infoText: {
    color: Colors.InfoStyleNew,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.small,
    flex: 1,
  },
  selectedStyle: {
    borderWidth: responsiveFontSize(0.2),
    borderColor: Colors?.NewPrimaryColor,
  },
  textStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.bold,
  },
});

export default HistoryDetail;
