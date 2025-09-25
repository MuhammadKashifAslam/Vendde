import React from 'react';
import {Image as RNImage, StyleSheet, TouchableOpacity} from 'react-native';
import FastImage from 'react-native-fast-image';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ICON_SIZE, UploadImagePlaceHolderSize} from '../../Constants';
import {Colors, Images} from '../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew, ELEVATION} from '../../Themes/Helpers';
import AddButton from '../AddButton/AddButton';

export interface Props {
  item?: any;
  onAddPress?(): void;
  onPress?(item: any): void;
  index?: number;
  numColumns?: number;
}

const AddVehiclePlaceHolder: React.FC<Props> = ({
  item,
  onPress,
  onAddPress,
  index,
  numColumns,
}) => {
  const onPressItem = () => {
    onPress && onPress(index);
  };
  return item.addButton ? (
    <AddButton onPress={onAddPress} />
  ) : (
    <TouchableOpacity
      style={[
        styles.container,
        !item.image ? styles.imageOverlayContainer : null,
        numColumns && styles.rotateImage,
      ]}
      onPress={onPressItem}>
      {item.image ? (
        <FastImage
          style={styles.image}
          source={{uri: item.image.uri, priority: FastImage.priority.high}}
          resizeMode={FastImage.resizeMode.cover}
        />
      ) : (
        <FastImage
          style={[styles.image, styles.imageOverlay]}
          source={item.placeHolder}
          resizeMode={FastImage.resizeMode.contain}
        />
      )}

      {item.image ? (
        <RNImage
          style={styles.tickIcon}
          resizeMethod={'scale'}
          resizeMode={'stretch'}
          source={Images.check}
        />
      ) : null}
    </TouchableOpacity>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    margin: responsiveWidth(1.4),
    height: UploadImagePlaceHolderSize,
    width: UploadImagePlaceHolderSize,
    justifyContent: 'center',
    alignItems: 'center',
    ...BORDERRADIUSNew,
    ...ELEVATION,
    backgroundColor: Colors?.white,
  },
  image: {
    height: UploadImagePlaceHolderSize,
    width: UploadImagePlaceHolderSize,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.grey,
    ...BORDERRADIUS,
  },

  imageOverlayContainer: {
    backgroundColor: Colors?.white,
    opacity: 0.25,
  },
  imageOverlay: {
    backgroundColor: Colors.transparent,
    width: '90%',
  },

  tickIcon: {
    height: ICON_SIZE.s,
    width: ICON_SIZE.s,
    position: 'absolute',
    zIndex: 1,
    top: responsiveFontSize(0.1),
    right: -responsiveFontSize(0.1),
  },

  rotateImage: {
    transform: [{rotateZ: '90deg'}],
  },
});

export default AddVehiclePlaceHolder;
