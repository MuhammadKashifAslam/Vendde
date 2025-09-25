import React, {useEffect, useRef, useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import TabBarButton from './TabBarButtons';
export interface Props {
  tabList?: any;
  onTabPress?: any;
  width?: any;
  icon?: any;
  conditional?: any;
  type?: any;
  TextStyle?: any;
  containerStyle?: any;
  selectedTabIndex?: any;
  disabled?: boolean;
}
const TabBar: React.FC<Props> = ({
  tabList,
  onTabPress,
  width,
  icon,
  conditional,
  type,
  TextStyle,
  containerStyle,
  disabled = false,
  selectedTabIndex,
}) => {
  const [selectedIndex, setselectedIndex] = useState(
    selectedTabIndex ? selectedTabIndex : 0
  );
  const firstTime = useRef(true);

  useEffect(() => {
    if (firstTime.current) {
      firstTime.current = false;
    } else {
      onTabPress(tabList[selectedIndex]);
    }
  }, []);

  const changeTabIndex = (index) => {
    type ? onTabPress(index) : onTabPress(tabList[index]);
    setselectedIndex(index);
  };
  const keyExtractor = (item, index) => index.toString();
  const renderItem = ({item, index}) => {
    return (
      <TabBarButton
        disabled={disabled}
        containerStyle={containerStyle}
        width={width}
        index={index}
        conditional={conditional}
        selected={selectedIndex === index}
        item={item}
        onPress={changeTabIndex}
        TextStyle={TextStyle}
        type={type}
      />
    );
  };
  return (
    <View style={styles.container}>
      <FlatList
        bounces={false}
        showsHorizontalScrollIndicator={false}
        data={tabList}
        style={styles.flatList}
        contentContainerStyle={styles.contentContainerStyle}
        horizontal
        keyExtractor={keyExtractor}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {height: responsiveHeight(7)},
  flatList: {height: '100%'},
  contentContainerStyle: {
    justifyContent: 'space-between',
    flex: 1,
    alignItems: 'center',
  },
});

export default TabBar;
