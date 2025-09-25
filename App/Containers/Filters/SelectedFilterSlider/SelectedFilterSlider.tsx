import React, {ReactElement, useRef, useState} from 'react';
import {PanResponder, StyleSheet, View} from 'react-native';
import {Transition, Transitioning} from 'react-native-reanimated';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ArrowView} from '../../../Components';
import {Colors} from '../../../Themes';

export interface Props {
  component: ReactElement;
  onGetAlertPressed(): void;
  onClearAllPressed(): void;
}

const SelectedFilterSlider: React.FC<Props> = ({component}) => {
  const transition = <Transition.Change interpolation="easeIn" />;
  const [isOpen, setisOpen] = useState(false);

  const ref = useRef();

  const panResponderArrow = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderRelease: (evt, gestureState) => {
      if (gestureState?.dy > 0) {
        setisOpen(false);
      } else if (gestureState.dy < 0) {
        setisOpen(true);
      } else {
        setisOpen((p) => !p);
      }
      ref.current.animateNextTransition();
    },
  });

  return (
    <Transitioning.View
      style={styles.container}
      ref={ref}
      transition={transition}>
      <View {...panResponderArrow.panHandlers}>
        {isOpen ? (
          <View style={styles.rbSheetLineWrapper}>
            <View style={styles.rbSheetLine} />
          </View>
        ) : (
          <ArrowView
            backgroundColor={Colors.garageRow}
            style={styles.arrow}
            open={isOpen}
          />
        )}
      </View>

      {component ? (
        <View
          style={[
            styles.textView,
            {
              minHeight: isOpen ? responsiveHeight(50) : 0,
              maxHeight: isOpen ? responsiveHeight(72) : 0,
            },
          ]}>
          {isOpen ? component : null}
        </View>
      ) : null}
    </Transitioning.View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderTopLeftRadius: responsiveFontSize(3),
    borderTopRightRadius: responsiveFontSize(3),
    overflow: 'hidden',
    backgroundColor: Colors?.garageRow,
  },

  arrow: {
    paddingVertical: '1%',
  },
  rbSheetLineWrapper: {
    height: responsiveFontSize(6),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.garageRow,
  },
  rbSheetLine: {
    backgroundColor: Colors.lightText,
    height: responsiveFontSize(0.5),
    borderRadius: responsiveFontSize(2),
    width: '20%',
  },
  textView: {
    alignSelf: 'center',
    justifyContent: 'center',
    width: responsiveWidth(100),
    backgroundColor: Colors?.garageRow,
  },
});

export default SelectedFilterSlider;
