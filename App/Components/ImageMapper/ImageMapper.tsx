import React, {useEffect, useRef, useState} from 'react';
import {
  Image,
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors, Images} from '../../Themes';
import {cloneDeep} from '../../Utilities';

const DOTSIZE = responsiveFontSize(2);

export interface Props {
  snapPoints: Array<any>;
  style: StyleProp<ViewStyle>;

  imageStyle: StyleProp<ImageStyle>;
  image: ImageSourcePropType;
  onPointPressed(point: any): void;
  onDamagePointPressed(point: any): void;
  disable?: boolean;
}

let testCoordinates = {x: 284, y: 176};

const verticlePadding = responsiveWidth(2);
const horizontalPadding = responsiveHeight(1);

const ImageMapper: React.FC<Props> = ({
  snapPoints,
  style,
  image,
  onPointPressed,
  imageStyle,
  onDamagePointPressed,
  disable,
}) => {
  const [array, setarray] = useState(snapPoints || []);
  const [showPoints, setshowPoints] = useState(false);

  const height = useRef(null);
  const width = useRef(null);
  const position = useRef({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    if (!showPoints) {
      //because showing points after layout calculation completed! other wise will show on wrong place in some cases
      return;
    }
    if (snapPoints?.length) {
      const newArr = snapPoints.map((item) => {
        item = {
          ...item,
          x: decodePercentage(item.x, item.y).x + position.current.x,
          y: decodePercentage(item.x, item.y).y + position.current.y,

          // adding position.current.x/y it is telling where this component is located on screen for example right image is far from left but closed to right so we have to map dots accordingly
        };

        // x: (xAxis * 100) / width.current,
        // y: (yAxis * 100) / height.current,

        // item.x += position.current.x;
        // item.y += position.current.y;
        return item;
      });
      setarray(newArr);
    } else {
      setarray([]);
    }
    setTimeout(() => {
      setshowPoints(true);
    }, 500);
  }, [snapPoints, showPoints]);

  const decodePercentage = (percentageX, percentageY) => {
    return {
      x: (percentageX * width.current) / 100,
      y: (percentageY * height.current) / 100,
    };
  };
  const makePercentage = (xAxis, yAxis) => {
    //first take total height/width of component that is saved in width/height.current (got in useEffect)
    //get the user tapped coordinate that is xAxis,yAxis
    //then calculate the percentage where this coordinate lies with respect to total height width
    //thanks me later
    return {
      x: (xAxis * 100) / width.current,
      y: (yAxis * 100) / height.current,
    };
  };

  const handlePress = (evt) => {
    let localArray = cloneDeep(array);

    let coords = makePercentage(
      evt.nativeEvent.locationX,
      evt.nativeEvent.locationY
    );

    let cordinates = {};

    try {
      cordinates = {
        x: evt.nativeEvent.locationX + position.current.x,
        realX: coords.x,
        y: evt.nativeEvent.locationY + position.current.y,
        realY: coords.y,
      };
    } catch (error) {}

    onPointPressed(cordinates);

    localArray.push(cordinates);
    setarray([...localArray]);
  };

  const showTappedItems = () => {
    return (array || []).map((res, index) => {
      const onItemPressed = () => {
        onDamagePointPressed && onDamagePointPressed(res);
      };

      return (
        <TouchableOpacity
          onPress={onItemPressed}
          style={[
            {
              left: res.x - verticlePadding,
              top: res.y - horizontalPadding,
              right: res.x + verticlePadding,
              bottom: res.y + horizontalPadding,
              zIndex: index + 1,
            },
            styles.tappedView,
          ]}>
          <Image
            source={res?.isFixed ? Images.fixedDot : Images.dot}
            style={styles.dotIcon}
          />
        </TouchableOpacity>
      );
    });
  };

  const onLayout = (event) => {
    let {x, y, width: w, height: h} = event.nativeEvent.layout;
    position.current = {
      x: x,
      y: y,
    };
    let value = event.nativeEvent.layout;
    height.current = h;
    width.current = w;

    setshowPoints(true);
  };

  return (
    <>
      <TouchableOpacity
        disabled={disable}
        onLayout={onLayout}
        activeOpacity={0.9}
        style={style}
        onPress={handlePress}>
        <Image
          resizeMode={'stretch'}
          style={[styles.damageImage, imageStyle]}
          source={image}
        />
      </TouchableOpacity>
      {showPoints ? showTappedItems() : null}
    </>
  );
};

// styles
const styles = StyleSheet.create({
  damageImage: {
    flex: 1,
  },
  bulletWrapper: {zIndex: 1, position: 'absolute'},
  bullet: {
    width: responsiveFontSize(4),
    height: responsiveFontSize(4),
    backgroundColor: 'blue',
    borderRadius: 35,
  },
  testing: {
    position: 'absolute',
    left: testCoordinates.x,
    top: testCoordinates.y,
    right: testCoordinates.x,
    bottom: testCoordinates.y,
    zIndex: 1,
    height: responsiveFontSize(2),
    width: responsiveFontSize(2),
  },

  tappedView: {
    position: 'absolute',
    zIndex: 1,
    height: responsiveFontSize(3),
    width: responsiveFontSize(3),
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotIcon: {
    height: '100%',
    width: '100%',
  },
  dotCircle: {
    height: DOTSIZE + responsiveWidth(1.4),
    width: DOTSIZE + responsiveWidth(1.4),
    borderRadius: DOTSIZE + responsiveWidth(1.4) / 2,
    // backgroundColor: Colors.grey,
    borderWidth: responsiveHeight(0.15),
    borderColor: Colors.tabbarIndicator,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dotCircleFixed: {
    borderColor: Colors.white,
  },
  dot: {
    height: DOTSIZE,
    width: DOTSIZE,
    borderRadius: DOTSIZE / 2,
    borderWidth: responsiveHeight(0.15),
    borderColor: Colors.tabbarIndicator,
    backgroundColor: Colors.white,
  },
  fixedDot: {
    backgroundColor: Colors.primaryButton,
    height: DOTSIZE,
    width: DOTSIZE,
    borderRadius: DOTSIZE / 2,
    borderWidth: responsiveHeight(0.15),
    borderColor: Colors.white,
  },
});

export default ImageMapper;
