import React from 'react';
import {StyleProp, StyleSheet, Text, View, ViewStyle} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';

export interface Props {
  title?: string;
  description?: string;
  style?: StyleProp<ViewStyle>;
  descriptionStyle?: any;
  titleStyle?: StyleProp<ViewStyle>;
}

const ItemContainer: React.FC<Props> = ({
  title,
  description,
  style,
  children,
  descriptionStyle,
  titleStyle,
}) => {
  return (
    <View style={[styles.container, style]}>
      {title ? <Text style={[styles.title, titleStyle]}>{title}</Text> : null}

      {description ? (
        <Text style={[styles.description, descriptionStyle]}>
          {description}
        </Text>
      ) : null}

      {children}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
  },
  description: {
    color: Colors.halfWhite,
    fontSize: FONT_SIZE.small,
    lineHeight: responsiveHeight(3),
    fontFamily: Fonts.light,
    paddingVertical: '3%',
    width: '98%',
    marginLeft: -responsiveWidth(1.5),
  },
});

export default ItemContainer;
