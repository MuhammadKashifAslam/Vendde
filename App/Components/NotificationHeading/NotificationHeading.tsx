// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, {ReactElement} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {Colors, Fonts} from '../../Themes';

export interface Props {
  title?: string;
  rightComponent?: ReactElement;
  onrightComponentPress?(): void;
  textTransform?: any;
  containerStyle?: StyleProp<ViewStyle>;
}

const NotificationHeading: React.FC<Props> = ({
  title,
  rightComponent,
  onrightComponentPress,
  textTransform,
  containerStyle,
}) => {
  return (
    <View style={[styles.filterContainer, containerStyle]}>
      <View style={styles.subfilterContainer}>
        <View style={styles.filterLeftViewWrapper}>
          <Text
            style={[
              styles.filterHeaderText,
              textTransform ? {textTransform} : null,
            ]}>
            {title}
          </Text>
        </View>

        <TouchableOpacity
          disabled={rightComponent ? false : true}
          onPress={onrightComponentPress}>
          {rightComponent}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  filterContainer: {
    width: '100%',

    paddingTop: '10%',
  },
  subfilterContainer: {
    flexDirection: 'row',
    paddingVertical: '2%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  filterLeftViewWrapper: {
    alignItems: 'center',
  },
  filterHeaderText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.9),
    textTransform: 'uppercase',
    fontWeight: 'bold',
  },
});

export default NotificationHeading;
