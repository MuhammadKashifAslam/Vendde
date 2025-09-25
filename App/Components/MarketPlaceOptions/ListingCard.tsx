import React from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ArrowButton, Button} from '..';
import {FONT_SIZE} from '../../Constants';
import {PinkTick, Plus} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
// import {getCommaSeparatedValue} from '../../Utilities';

const ListingCard = ({
  index,
  lengthOfList,
  type,
  title,
  onPressNext,
  items,
  onPressPrevious,
}) => {
  const keyExtractor = (item, index) => index.toString();
  const renderItem = ({item}) => {
    return (
      <View style={styles.item}>
        {type !== 'add' ? (
          <View style={{width: responsiveWidth(6)}}>
            {item.status && (
              <PinkTick
                height={responsiveFontSize(1.5)}
                width={responsiveFontSize(1.5)}
                fill={Colors.white}
              />
            )}
          </View>
        ) : null}
        <Text
          style={{
            fontFamily: Fonts.bold,
            fontSize: FONT_SIZE.medium,
            color: item.status ? Colors.white : Colors.lightText,
          }}>
          {item.title}
        </Text>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <View style={styles.dataView}>
        <TouchableOpacity
          disabled={lengthOfList - index === lengthOfList ? true : false}
          onPress={onPressPrevious}
          style={styles.arrowButtonWrapper}>
          {lengthOfList - index === lengthOfList ? null : (
            <ArrowButton
              size={responsiveFontSize(5)}
              type={'left'}
              color={Colors.white}
            />
          )}
        </TouchableOpacity>
        <View style={styles.detailsWrapper}>
          <View style={styles.innerView}>
            <Text numberOfLines={1} style={styles.vehicleName}>
              {title}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          disabled={lengthOfList - index === 1 ? true : false}
          onPress={onPressNext}
          style={styles.arrowButtonWrapper}>
          {lengthOfList - index === 1 ? null : (
            <ArrowButton
              size={responsiveFontSize(5)}
              type={'right'}
              color={Colors.white}
            />
          )}
        </TouchableOpacity>
      </View>
      <View style={styles.middleView}>
        <View style={styles.topTextView}>
          <Text style={styles.topText}>{type === 'add' ? '' : 'Includes'}</Text>
          <Text style={styles.topText}>+ $73 Monthly (Save 25%)</Text>
        </View>

        <FlatList
          style={styles.flatList}
          showsVerticalScrollIndicator={false}
          data={items}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
        />
      </View>
      <View style={styles.buttonView}>
        <Button
          title={'Add'}
          Icon={Plus}
          //  onPress={ }
          iconSideRight={true}
          style={[
            styles.button,
            {backgroundColor: index ? Colors.primaryButton : ''},
          ]}
          titleStyle={styles.buttonTitle}
        />
        <Button
          title={'Details'}
          // onPress={onexamplePressed}
          style={[
            styles.button,
            {backgroundColor: index ? Colors.primaryButtonDark : ''},
          ]}
          titleStyle={styles.buttonTitle}
        />
      </View>
    </View>
  );
};

export default ListingCard;

const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(100),
    justifyContent: 'space-between',
  },
  buttonTitle: {textTransform: 'capitalize'},
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: responsiveHeight(0.5),
  },
  topTextView: {
    width: '90%',
    height: '10%',
    alignSelf: 'center',
    justifyContent: 'space-between',
    marginTop: responsiveHeight(5),
    flexDirection: 'row',
  },
  topText: {
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
    color: Colors.white,
  },

  flatList: {
    alignSelf: 'center',
    width: responsiveWidth(80),
  },
  button: {
    borderColor: Colors?.dimWhite,
    height: '100%',
    width: '50%',
    borderRadius: 0,
    flexDirection: 'row-reverse',
  },
  vehicleName: {
    color: Colors.white,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    fontSize: 18,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  dataView: {
    width: responsiveWidth(90),
    backgroundColor: Colors.primaryBorderColor,
    marginHorizontal: '5%',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  detailsWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(40),
  },
  innerView: {alignItems: 'center'},
  arrowButtonWrapper: {
    justifyContent: 'center',
    flex: 0.4,
    padding: responsiveWidth(4),
    paddingHorizontal: responsiveWidth(0),
  },
  middleView: {
    backgroundColor: Colors.optionsView,
    alignSelf: 'center',
    width: responsiveWidth(90),
    height: responsiveHeight(40),
  },
  buttonView: {
    alignSelf: 'center',
    flexDirection: 'row',
    width: responsiveWidth(90),
    height: responsiveHeight(8.5),
  },
});
