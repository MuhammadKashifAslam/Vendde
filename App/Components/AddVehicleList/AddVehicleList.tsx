import React, {useEffect, useRef} from 'react';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {
  FlatList,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {FONT_SIZE, UploadImagePlaceHolderSize} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import {keyExtractor} from '../../Utilities';
import AddVehiclePlaceHolder from '../AddVehiclePlaceHolder/AddVehiclePlaceHolder';

export interface Props {
  onAddPress?(): void;
  onPress?(item: any): void;
  list: any;
  numColumns?: number;
  currentIndex?: number;
  scrollEnabled?: boolean;
  style?: StyleProp<ViewStyle>;
  title?: any;
}

const AddVehicleList: React.FC<Props> = ({
  onAddPress,
  onPress,
  list,
  numColumns,
  style,
  currentIndex,
  scrollEnabled,
  title,
}) => {
  const flatListRef: any = useRef<FlatList>(null);
  const lastAnimatedIndex = useRef(0);
  const renderItem = ({item, index}: any) => {
    return (
      <AddVehiclePlaceHolder
        numColumns={numColumns}
        item={item}
        index={index}
        onAddPress={onAddPress}
        onPress={onPress}
      />
    );
  };

  useEffect(() => {
    if (!currentIndex || currentIndex < 5) {
      return;
    }

    if (scrollEnabled) {
      flatListRef?.current?.scrollToIndex({
        animated: true,
        index:
          currentIndex < lastAnimatedIndex.current
            ? currentIndex
            : currentIndex - 2.8,
      });
    }

    if (currentIndex > lastAnimatedIndex.current) {
      lastAnimatedIndex.current = currentIndex;
    }
  }, [currentIndex]);

  const getItemLayout = (data: any, index: number) => ({
    length: UploadImagePlaceHolderSize,
    offset: UploadImagePlaceHolderSize * index,
    index,
  });

  return (
    <View style={styles?.mainView}>
      {title ? <Text style={styles?.titleStyle}>{title}</Text> : null}
      <FlatList
        ref={flatListRef}
        style={[styles.flatList, style]}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        {...(numColumns
          ? {contentContainerStyle: styles.contentContainerStyle}
          : null)}
        data={list}
        scrollEnabled={scrollEnabled}
        numColumns={numColumns || 4}
        keyExtractor={keyExtractor}
        initialNumToRender={list?.length || 25}
        getItemLayout={getItemLayout}
        renderItem={renderItem}
      />
    </View>
  );
};
AddVehicleList.defaultProps = {
  scrollEnabled: false,
};

const styles = StyleSheet.create({
  flatList: {
    alignSelf: 'center',
    width: '90%',
    flex: 1,
  },
  titleStyle: {
    color: Colors?.white,
    fontFamily: Fonts?.regular,
    fontSize: FONT_SIZE.medium,
    margin: responsiveHeight(3),
  },
  mainView: {
    flex: 1,
  },
  contentContainerStyle: {alignItems: 'center', ...LISTPADDINGBOTTOM},
});

const MemodFuncComponent = React.memo(AddVehicleList);
export default MemodFuncComponent;
