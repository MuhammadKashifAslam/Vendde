import React from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {MiddleText} from '../../../../Components';

export interface Props {
  item: any;
  onItemPress(): void;
}

const MakeAndModalRowItem: React.FC<Props> = ({item, onItemPress}) => {
  const isCapital = ['BMW', 'FIAT'].includes(item?.name);
  return (
    <TouchableOpacity style={styles.container} onPress={onItemPress}>
      <MiddleText
        textTransform={isCapital ? 'uppercase' : 'capitalize'}
        size={2}
        isBold
        left
        text={item?.name}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: responsiveWidth(3),
  },
});

export default MakeAndModalRowItem;
