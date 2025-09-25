import React from 'react';
import {
  StyleProp,
  StyleSheet,
  Switch,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import {responsiveHeight} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {DISABLED} from '../../Themes/Helpers';

interface Props {
  item: {
    title?: string;
    description?: string;
  };
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<ViewStyle>;
  descriptionStyle?: StyleProp<ViewStyle>;
  switchValue?: boolean;
  onSwitchValueChange?(): void;
  disabled?: boolean;
}

const NotificationSwitch: React.FC<Props> = ({
  item: {description, title},
  style,
  titleStyle,
  descriptionStyle,
  switchValue,
  onSwitchValueChange,
  disabled,
}) => {
  return (
    <View style={[styles.container, disabled ? DISABLED : null, style]}>
      <View style={styles.switchWrapper}>
        {title ? (
          <Text style={[styles.title, titleStyle]}>{title}</Text>
        ) : (
          <Text />
        )}

        <Switch
          disabled={disabled}
          trackColor={{
            false: Colors.switch_track_false,
            true: Colors.primaryButton,
          }}
          thumbColor={Colors.switch_thumnail}
          ios_backgroundColor={Colors.ios_switchBackground}
          onValueChange={onSwitchValueChange}
          value={switchValue}
        />
      </View>
      {description ? (
        <Text style={[styles.description, descriptionStyle]}>
          {description}
        </Text>
      ) : null}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: responsiveHeight(2.6),
  },
  switchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontFamily: Fonts.bold,
    color: Colors.darkText,
    fontSize: FONT_SIZE.large,
    width: '80%',
  },
  description: {
    fontFamily: Fonts.regular,
    color: Colors.lightText,
    fontSize: FONT_SIZE.medium,
    width: '80%',
    lineHeight: FONT_SIZE.x2Large,
  },
  switch: {},
});

export default NotificationSwitch;
