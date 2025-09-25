import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {Image, MiddleText} from '../../../../Components';
import {ICON_SIZE} from '../../../../Constants';
import {Colors, Fonts} from '../../../../Themes';

const imageContainerHeight = responsiveFontSize(13);

export interface Props {
  item: any;
}

const ListRow: React.FC<Props> = ({item}) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrapper}>
        <Image style={styles.icon} resizeMode={'contain'} source={item.icon} />
      </View>

      <MiddleText
        size={2.6}
        textTransform={'capitalize'}
        text={item.title}
        isBold
      />

      <MiddleText
        size={2}
        style={styles.description}
        text={item.description}
        textTransform={'none'}
      />
    </View>
  );
};

ListRow.defaultProps = {};

// styles
const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: responsiveHeight(8),
  },
  iconWrapper: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    padding: responsiveFontSize(1),
    height: imageContainerHeight,
    width: imageContainerHeight,
    borderRadius: imageContainerHeight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    height: imageContainerHeight / 1.9,
    width: imageContainerHeight / 1.9,
  },
  description: {
    marginVertical: 0,
    fontFamily: Fonts.light,
  },
});

export default ListRow;
