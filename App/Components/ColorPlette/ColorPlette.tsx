import React, {useRef} from 'react';
import {
  FlatList,
  Image,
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
import {Button, GradientButton, MiddleText} from '..';
import {Fonts, Images, Colors} from '../../Themes';
import {FONT_SIZE} from '../../Constants';
import {styleGlobels} from '../../Themes/Helpers';

export interface Props {
  title?: string;
  colors?: any;
  onPress?(color: any): void;
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
  containerStyleColor?: StyleProp<ViewStyle>;
  circleStyleChange?: StyleProp<ViewStyle>;
  flatListStyle?: StyleProp<ViewStyle>;
  customStyleItems?: StyleProp<ViewStyle>;
}

const ColorPlette: React.FC<Props> = ({
  title,
  colors,
  onPress,
  backgroundColor,
  style,
  containerStyleColor,
  circleStyleChange,
  flatListStyle,
  customStyleItems,
}) => {
  const containerStyle: any = useRef([
    styles.container,
    backgroundColor && {backgroundColor: backgroundColor},
    style,
  ]).current;

  const keyExtractor = (index: any) => index.toString();

  const renderItem = ({item}: any) => {
    const onColorPress = () => {
      onPress(item);
    };

    return (
      <TouchableOpacity
        style={[styles.colorView, customStyleItems]}
        onPress={onColorPress}>
        <View
          style={[
            styles.color,
            {backgroundColor: item.colorCode},
            item.checked && styles.colorChecked,
            circleStyleChange,
          ]}>
          {item.checked && (
            <GradientButton isTickShow={true} style={styles.tickImageView} />
          )}
        </View>
        <Text
          style={[styles.colorName, item.checked && styles.selectedColorName]}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };
  return (
    <View style={[containerStyle, flatListStyle]}>
      {title ? (
        <MiddleText
          style={styles.titleText}
          isBold
          size={1.6}
          left
          text={title}
        />
      ) : null}

      <FlatList
        bounces={false}
        showsVerticalScrollIndicator={false}
        data={colors}
        numColumns={4}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        style={styles.flatList}
      />
    </View>
  );
};

let styles = StyleSheet.create({
  container: {
    flex: 1,
    width: responsiveWidth(100),
    alignItems: 'center',
  },
  titleText: {
    marginBottom: 0,
    textTransform: 'none',
  },
  flatList: {
    width: responsiveWidth(100),
  },

  colorView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: '5%',
    marginRight: responsiveFontSize(5),
  },
  color: {
    height: responsiveFontSize(7.5),
    width: responsiveFontSize(7.5),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: responsiveFontSize(7.5) / 2,
  },
  colorName: {
    color: Colors?.darkText,
    fontSize: FONT_SIZE.small,
    marginTop: responsiveHeight(1),

    textTransform: 'capitalize',

    fontFamily: Fonts.regular,
  },
  selectedColorName: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
  },
  tickImageView: {
    position: 'absolute',
    right: -responsiveHeight(1),
    top: -responsiveHeight(1),
    width: responsiveHeight(3.5),
    height: responsiveHeight(3.5),
    borderRadius: responsiveHeight(3.5) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: responsiveHeight(0),
  },
  tickImage: {
    height: '60%',
    width: '60%',
    tintColor: 'white',
  },
  colorChecked: {borderColor: '#9F78F4', borderWidth: responsiveHeight(0.3)},
});

const MemodFuncComponent = React.memo(ColorPlette);
export default MemodFuncComponent;
