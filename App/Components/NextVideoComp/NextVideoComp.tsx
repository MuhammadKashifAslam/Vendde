import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {LessonVideoCard} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
export interface Props {
  items?: any;
  onPress?(item): void;
  type?: any;
  getPreviousLesson?: any;
  title?: string;
}

const VideosCard: React.FC<Props> = ({items, onPress, type, title}) => {
  const onPressTONext = (item) => {
    onPress(item);
  };

  const keyExtractor = (item, index) => index.toString();
  const renderItem = ({item}: any) => {
    return (
      <LessonVideoCard
        type={type}
        from={'playVideo'}
        item={item}
        onPress={() => onPressTONext(item)}
      />
    );
  };

  return (
    <View style={styles?.container}>
      {items?.length ? <Text style={styles.next}>{title}</Text> : null}

      <FlatList
        bounces={false}
        style={[items?.length > 0 ? styles.flatList : {}]}
        showsVerticalScrollIndicator={false}
        data={items || []}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  next: {
    color: Colors.primaryButton,
    fontSize: FONT_SIZE.extraSmall,
    marginTop: responsiveHeight(8),
    fontFamily: Fonts.bold,
    marginVertical: responsiveHeight(1),
    width: responsiveWidth(90),
    alignSelf: 'center',
  },

  flatList: {
    alignSelf: 'center',
    borderTopColor: Colors.optionsView,
  },
});

export default VideosCard;
