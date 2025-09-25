import React, {useRef, useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ArrowButton} from '../../../../Components';
import {ICON_SIZE} from '../../../../Constants';
import {Colors} from '../../../../Themes';
import {keyExtractor} from '../../../../Utilities';
import SwiperItem from './SwiperItem';

interface Props {
  list?: Array<any>;
  onItemToggle?(item: any): void;
  showButtons?: Boolean;
  renderItem?: any;
  containerStyle?: any;
  onBeforeSnapToItem?: any;
}

const SwiperList: React.FC<Props> = ({
  list,
  showButtons = true,
  renderItem,
  onItemToggle,
  containerStyle,
  onBeforeSnapToItem,
}) => {
  const flatListRef = useRef<FlatList>(null);

  const [currentIndex, setcurrentIndex] = useState(0);

  const _renderItem = ({item}: any) => {
    return <SwiperItem item={item} onItemPressed={onItemToggle} />;
  };

  const moveFlatList = (index: number) => {
    setcurrentIndex(index);

    flatListRef.current?.scrollToIndex({
      animated: true,
      index: index,
    });
  };

  const onLeftPressed = () => {
    moveFlatList(currentIndex > 0 ? currentIndex - 1 : 0);
  };

  const onRightPressed = () => {
    moveFlatList(
      currentIndex < list?.length - 1 ? currentIndex + 1 : list?.length - 1
    );
  };
  const onScrollEnd = (e: any) => {
    let pageNumber = Math.min(
      Math.ceil(e.nativeEvent.contentOffset.x / responsiveWidth(100)),
      list?.length
    );
    onBeforeSnapToItem(pageNumber);
    setcurrentIndex(pageNumber);
  };
  const onScrollbegin = (e: any) => {
    let pageNumber = Math.min(
      Math.ceil(e.nativeEvent.contentOffset.x / responsiveWidth(100)),
      list?.length
    );
    setcurrentIndex(pageNumber);
    onBeforeSnapToItem(pageNumber);
    if (pageNumber > list?.length) {
      onBeforeSnapToItem(pageNumber);
    }
  };

  const getItemLayout = (data: Object, index: number) => ({
    length: responsiveWidth(100),
    offset: responsiveWidth(100) * index,
    index,
  });
  return (
    <View style={[styles.container, containerStyle]}>
      <FlatList
        ref={flatListRef}
        horizontal
        bounces={false}
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        data={list}
        keyExtractor={keyExtractor}
        renderItem={renderItem ? renderItem : _renderItem}
        onMomentumScrollEnd={onScrollEnd}
        onMomentumScrollBegin={onScrollbegin}
        getItemLayout={getItemLayout}
      />
      {showButtons && (
        <>
          <ArrowButton
            size={ICON_SIZE?.l}
            style={[styles.arrowButton, styles.leftArrow]}
            onPress={onLeftPressed}
          />
          <ArrowButton
            size={ICON_SIZE?.l}
            style={[styles.arrowButton, styles.rightArrow]}
            onPress={onRightPressed}
          />
        </>
      )}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: responsiveHeight(65),
    alignSelf: 'center',
    width: responsiveWidth(94),
  },
  arrowButton: {
    height: ICON_SIZE.x2Large,
    width: ICON_SIZE.x2Large,
    borderRadius: ICON_SIZE.x3Large / 2,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: responsiveHeight(35),
    zIndex: 10,
  },

  leftArrow: {
    left: responsiveWidth(5),
    transform: [{rotateZ: '180deg'}],
  },
  rightArrow: {
    bottom: responsiveHeight(35),
    right: responsiveWidth(5),
  },
});

export default SwiperList;
