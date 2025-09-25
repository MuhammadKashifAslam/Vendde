import React from 'react';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {FlatList, StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {ButtonLikeCheckBox, MiddleText} from '..';
import {FONT_SIZE} from '../../Constants';
import {Colors} from '../../Themes';

export interface Props {
  onItemPressed(item: any): void | undefined;
  title?: string | null;
  list: Array<any>;
  style?: StyleProp<ViewStyle>;
  titlePosition?: 'Left' | 'Middle';
  usedIn?: string;
  titleSize?: string;
}

const AddVehicleCheckBoxList: React.FC<Props> = ({
  onItemPressed,
  title,
  list,
  style,
  titlePosition,
  usedIn,
  titleSize,
}) => {
  const keyExtractor = (index: any) => index.toString();

  const renderItem = ({item}: any) => {
    const getChecked = () => {
      return usedIn === 'ShowFeatures' ? item?.checked : true;
    };

    return getChecked() ? (
      <ButtonLikeCheckBox
        usedIn={usedIn}
        style={styles.button}
        textStyle={styles.buttonText}
        item={item}
        selectedColor={
          usedIn === 'ShowFeatures' ? Colors?.optionsView : Colors.primaryButton
        }
        onPress={onItemPressed}
      />
    ) : null;
  };

  return (
    <View style={[styles.container, style]}>
      {title && (
        <MiddleText
          {...(titlePosition === 'Left' ? {left: true} : null)}
          {...(titlePosition === 'Left' ? {style: styles.titleText} : null)}
          isBold
          size={titleSize ? titleSize : 1.75}
          text={title}
        />
      )}

      <FlatList
        bounces={false}
        showsVerticalScrollIndicator={false}
        data={list}
        scrollEnabled={false}
        initialNumToRender={50}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.contentContainerStyle}
        renderItem={renderItem}
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  titleText: {
    marginBottom: responsiveHeight(2),
    textTransform: 'capitalize',
  },
  contentContainerStyle: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  columnWrapperStyle: {flex: 1},
  buttonLikeCheckBox: {
    borderRadius: 0,
    backgroundColor: Colors.primaryBorderColor,
    paddingVertical: '5.5%',
  },
  button: {
    minHeight: responsiveFontSize(5),
    alignItems: 'center',
    justifyContent: 'center',
    margin: responsiveFontSize(0.3),
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: responsiveFontSize(1),
    borderWidth: responsiveFontSize(0.2),
    borderColor: 'rgba(255,255,255,0.03)',
  },
  buttonText: {
    fontSize: FONT_SIZE.small,
    marginVertical: 0,
    textTransform: 'capitalize',
  },
  featuresSelectedColor: {},
});

const MemodFuncComponent = React.memo(AddVehicleCheckBoxList);
export default MemodFuncComponent;
