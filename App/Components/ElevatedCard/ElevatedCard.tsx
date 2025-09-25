import React from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';

export interface Props {
  onPress(): void;
  icon: any;
  title: string;
  titleStyle: StyleProp<TextStyle>;
  text: string;
}

const ElevatedCard: React.FC<Props> = ({
  onPress,
  icon,
  title,
  text,
  titleStyle,
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      {title ? <Text style={styles.titleStyle}>{title}</Text> : null}

      <View style={styles.iconTextWrapper}>
        {text ? <Text style={styles.textStyle}>{text}</Text> : null}

        {icon}
      </View>
    </TouchableOpacity>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,

    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveHeight(20),
    alignSelf: 'center',
    width: '90%',
    ...BORDERRADIUS,
    marginTop: responsiveHeight(4),

    backgroundColor: Colors?.darkBlack,

    shadowColor: Colors?.black,
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 2,
    shadowRadius: 4.0,

    elevation: 1,
  },
  titleStyle: {
    color: Colors.white,
    fontSize: responsiveFontSize(2.3),
    fontFamily: Fonts.bold,
    textTransform: 'uppercase',
  },
  iconTextWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textStyle: {
    marginHorizontal: '3%',
    color: Colors.white,
    fontFamily: Fonts.light,
    fontSize: responsiveFontSize(1.6),
  },
});

export default ElevatedCard;
