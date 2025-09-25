import React from 'react';
import {StyleProp, StyleSheet, Text, ViewStyle, View} from 'react-native';
import {FONT_SIZE} from '../../Constants';
import {IvehicleData} from '../../Models/IvehicleData';
import {Colors, Fonts} from '../../Themes';

export interface Props {
  title?: any;
  style?: StyleProp<ViewStyle>;
  vehicle?: IvehicleData;
  onlyHeading?: boolean;
}

const VehicleTitleAndSubTitle: React.FC<Props> = ({
  title,
  style,
  vehicle,
  onlyHeading,
}) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>{title}</Text>
      {onlyHeading ? null : vehicle ? (
        <Text style={styles.subTitle}>
          {`${vehicle?.year || ''} ${vehicle?.makeName || ''} ${
            vehicle?.modelName || ''
          } `}

          {__DEV__ ? `${vehicle?.garageId} (Dev)` : null}
        </Text>
      ) : null}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    marginHorizontal: '4%',
  },
  title: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.x1Large,
    textTransform: 'uppercase',
  },

  subTitle: {
    color: Colors.white,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.light,
  },
});

export default VehicleTitleAndSubTitle;
