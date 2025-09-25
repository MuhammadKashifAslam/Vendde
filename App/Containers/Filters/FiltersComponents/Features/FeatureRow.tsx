import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ButtonLikeCheckBox, MiddleText} from '../../../../Components';
import {FONT_SIZE} from '../../../../Constants';
import {Colors, Fonts} from '../../../../Themes';

export interface Props {
  title: string;
  list: any;
  onPress(item: any): void;
}

const FeatureRow: React.FC<Props> = ({title, list, onPress}) => {
  const keyExtractor = (item, index) => index.toString();
  const renderItem = ({item}: any) => {
    const onItemPressed = () => {
      onPress(item);
    };

    return (
      <ButtonLikeCheckBox
        from={'filterList'}
        item={item}
        radioButton
        changecontainer
        selectedColor={Colors.white}
        textStyle={styles.buttonText}
        style={styles.button}
        type={'withCheckBox'}
        onPress={onItemPressed}
      />
    );
  };

  return (
    <View style={styles.container}>
      <MiddleText
        size={2.35}
        textTransform={'capitalize'}
        isBold
        left
        style={styles?.featureStyle}
        text={title}
      />

      <FlatList
        showsVerticalScrollIndicator={false}
        data={list}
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
    bottom: responsiveHeight(2),
  },
  button: {
    backgroundColor: 'transparent',
    width: '96%',
    justifyContent: 'flex-start',
    alignSelf: 'center',
    paddingLeft: responsiveWidth(10),
    // bottom: responsiveHeight(2),
    paddingVertical: responsiveHeight(0),
  },
  buttonText: {
    fontFamily: Fonts.regular,
    color: Colors.white,
    fontSize: FONT_SIZE.large,
    textTransform: 'capitalize',
  },
  featureStyle: {
    width: '96%',
    paddingHorizontal: '2%',
    alignSelf: 'center',
    paddingLeft: responsiveWidth(6),
    paddingVertical: '2%',
    marginVertical: '2%',
  },
});

export default FeatureRow;
