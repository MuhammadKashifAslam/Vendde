import React, {useEffect, useState} from 'react';
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Images} from '../../Themes';
import ImageMapper from '../ImageMapper/ImageMapper';

export interface Props {
  onPointPressed?(coordinate: any, side: any): void;
  onDamagePointPressed?(coordinate: any): void;
  snapPoints?: any;
  disable?: boolean;
  style?: StyleProp<ViewStyle>;
}

// const snapPoints = useRef([
//   {
//     x: 139.5,
//     y: 43.5,
//   },
//   {
//     x: 58,
//     y: 165.5,
//   },
// ]);

const DamageSides: React.FC<Props> = ({
  onPointPressed,
  snapPoints,
  onDamagePointPressed,
  disable,
  style,
}) => {
  const [damageSidesOne, setdamageSidesOne] = useState([]);
  const [damageSidesTwo, setdamageSidesTwo] = useState([]);
  const [damageSidesThree, setdamageSidesThree] = useState([]);
  const [damageSidesFour, setdamageSidesFour] = useState([]);

  useEffect(() => {
    let topPoints = [];
    let leftPoints = [];
    let rightPoints = [];
    let bottomPoints = [];

    snapPoints.forEach((item) => {
      if (item?.side === '1') {
        topPoints.push(item);
      }
      if (item?.side === '2') {
        bottomPoints.push(item);
      }

      if (item?.side === '3') {
        leftPoints.push(item);
      }
      if (item?.side === '4') {
        rightPoints.push(item);
      }
    });

    setdamageSidesOne(topPoints);
    setdamageSidesTwo(bottomPoints);
    setdamageSidesThree(leftPoints);
    setdamageSidesFour(rightPoints);
  }, [snapPoints]);

  const onTopCarPressed = (coordinates) => {
    onPointPressed(coordinates, 1);
  };

  const onLeftCarPressed = (coordinates) => {
    onPointPressed(coordinates, 3);
  };

  const onRightCarPressed = (coordinates) => {
    onPointPressed(coordinates, 4);
  };

  const onBottomCarPressed = (coordinates) => {
    onPointPressed(coordinates, 2);
  };

  return (
    <View style={[styles.container, style]}>
      <ImageMapper
        disable={disable}
        style={[styles.topImage, styles.verticalImage]}
        image={Images.damageSide1}
        imageStyle={styles.imageMapper}
        snapPoints={damageSidesOne}
        onPointPressed={onTopCarPressed}
        onDamagePointPressed={onDamagePointPressed}
      />

      <View style={styles.horizontalVehicle}>
        <ImageMapper
          disable={disable}
          style={[styles.horizontalImage]}
          image={Images.damageSide3}
          imageStyle={styles.imageMapper}
          snapPoints={damageSidesThree}
          onPointPressed={onLeftCarPressed}
          onDamagePointPressed={onDamagePointPressed}
        />
        <ImageMapper
          disable={disable}
          style={[styles.horizontalImage]}
          image={Images.damageSide4}
          imageStyle={styles.imageMapper}
          snapPoints={damageSidesFour}
          onPointPressed={onRightCarPressed}
          onDamagePointPressed={onDamagePointPressed}
        />
      </View>
      <ImageMapper
        disable={disable}
        image={Images.damageSide2}
        style={[styles.verticalImage, styles.bottomImage]}
        imageStyle={styles.imageMapper}
        snapPoints={damageSidesTwo}
        onPointPressed={onBottomCarPressed}
        onDamagePointPressed={onDamagePointPressed}
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    // height: responsiveFontSize(60),
    // width: responsiveFontSize(45),

    height: responsiveHeight(70),
    width: responsiveWidth(90),

    alignSelf: 'center',
  },

  imageMapper: {
    width: '100%',
    height: '100%',
  },

  verticalImage: {
    width: '47%',
    height: '18%',
    alignSelf: 'center',
    zIndex: 1,
  },
  horizontalImage: {
    height: '95%',
    width: '32%',
  },

  topImage: {
    bottom: '-12%',
  },

  bottomImage: {
    top: '-7%',
  },

  horizontalVehicle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: '55%',
    width: '100%',
  },
});

export default DamageSides;
