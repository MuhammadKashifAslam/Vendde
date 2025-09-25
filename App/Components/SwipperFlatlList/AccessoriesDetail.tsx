import React, {forwardRef} from 'react';
import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {SvgUri} from 'react-native-svg';
import {VideoPlayer} from '..';
import {FONT_SIZE} from '../../Constants';
import {TickWhite} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import colors from '../../Themes/Colors';
import {BORDERRADIUSNew, CARDBORDERRADIUS} from '../../Themes/Helpers';
import {keyExtractor, openLink} from '../../Utilities';
import Button from '../Button/Button';
import SwipperButton from './SwipperButton';

export interface Props {
  item: object;
  disabled?: boolean;
  Icon?: any;
  title?: any;
  TopRow?: any;
  refSheet?: any;
  onPressBtn?: any;
}

const AccessoriesDetail: React.FC<Props> = ({
  refSheet,
  disabled,
  Icon,
  TopRow,
  title,
  onPressBtn,
  item,
}) => {
  const items = [
    'Nationwide Coverage',
    '24/7 Claim Approvals',
    '$0 Deductible',
  ];
  const renderFeatures = (item, index) => {
    return (
      <View style={styles.featuresView}>
        <TickWhite
          height={responsiveFontSize(1.5)}
          width={responsiveFontSize(1.5)}
          fill={Colors.white}
        />
        <Text style={styles.featureText}>{item}</Text>
      </View>
    );
  };
  const renderInnerItem = ({item}: any) => {
    let description = item?.description?.split('- ') || [];
    return (
      <View style={styles.headerTitleView}>
        <SvgUri
          height={responsiveFontSize(11)}
          width={responsiveFontSize(11)}
          uri={item.imageUrl}
        />
        <Text style={styles.topHeading}>{item?.name}</Text>
        {description?.length ? (
          <>
            <Text style={styles.textDescription}>{item?.detail || 'N/A'}</Text>
            <Text style={styles.text}>{description[0]}</Text>
            <Text style={styles.text}>{description[1]}</Text>
            <Text style={styles.text}>{description[2]}</Text>
          </>
        ) : (
          <Text style={styles.text}>{'No Description Available'}</Text>
        )}
      </View>
    );
  };

  const onDetailsPressed = () => {
    openLink(item?.documentUrl);
  };

  return (
    <RBSheet
      ref={refSheet}
      height={responsiveHeight(90)}
      openDuration={300}
      dragFromTopOnly
      customStyles={{
        wrapper: styles.wrapper,
        draggableIcon: styles.rbsheetdraggableIcon,
        container: styles.rbsheetcontainer,
      }}
      closeOnDragDown={true}
      closeOnPressBack={true}>
      <Text style={styles.heading}>
        {item?.name} <Text style={{fontFamily: Fonts.light}}>{'Bundle'}</Text>
      </Text>

      <ScrollView
        style={styles.scrollView}
        keyboardShouldPersistTaps={'handled'}>
        <>
          <TopRow />
          <VideoPlayer
            containerStyle={styles.containerStyle}
            style={styles.player}
            videoId={item?.mediaLink || ''}
          />
          <View style={styles.itemsFlatList}>
            <FlatList
              showsHorizontalScrollIndicator={false}
              nestedScrollEnabled={true}
              data={item?.productsList}
              horizontal
              keyExtractor={keyExtractor}
              renderItem={renderInnerItem}
            />
          </View>

          <View style={{backgroundColor: 'rgb(36,34,39)'}}>
            <Button
              title={'Details'}
              titleStyle={styles.titleStyle}
              style={styles.button}
              onPress={onDetailsPressed}
            />
            {items.map(renderFeatures)}
          </View>
        </>
      </ScrollView>
      <SwipperButton
        disabled={disabled}
        Icon={Icon}
        onPressBtn={onPressBtn}
        title={title}
        isBundleCheck={false}
      />
    </RBSheet>
  );
};

// styles
const styles = StyleSheet.create({
  button: {
    backgroundColor: 'rgb(47,45,50)',
    width: responsiveWidth(88),
    alignSelf: 'center',
    height: responsiveHeight(6),
    marginVertical: responsiveHeight(4),
    ...BORDERRADIUSNew,
  },
  scrollView: {
    height: '100%',
    marginVertical: responsiveHeight(2),
    // backgroundColor: 'rgb(36,34,39)',
  },
  text: {
    color: colors.white,
    textAlign: 'center',
    fontFamily: Fonts.bold,
    marginTop: responsiveHeight(0.5),
  },
  featuresView: {
    width: responsiveWidth(65),
    alignSelf: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: responsiveHeight(2),
  },
  titleStyle: {
    textTransform: 'capitalize',
    fontSize: FONT_SIZE.large,
  },
  featureText: {
    margin: responsiveWidth(4),
    fontSize: FONT_SIZE.large,
    color: Colors.white,
  },
  textDescription: {
    color: 'rgb(179,179,179)',
    width: responsiveWidth(85),
    textAlign: 'center',
    lineHeight: responsiveHeight(2),
    marginTop: responsiveHeight(1.8),
    minHeight: responsiveHeight(15),
  },
  itemsFlatList: {
    padding: responsiveWidth(2),
    backgroundColor: 'rgb(50, 48, 55)',
    height: responsiveHeight(45),
    width: responsiveWidth(100),
    alignSelf: 'center',
  },
  containerStyle: {
    width: '100%',
    maxHeight: responsiveHeight(25),
  },
  player: {
    width: responsiveWidth(100),
    height: responsiveHeight(25),
    backgroundColor: 'transparent',
  },
  heading: {
    color: 'white',
    fontSize: FONT_SIZE.x3Large,
    fontFamily: Fonts.bold,
    marginTop: responsiveHeight(2),
    height: responsiveHeight(4),
  },
  headerTitleView: {
    backgroundColor: 'rgb(60,59,64)',
    width: responsiveWidth(88),
    ...CARDBORDERRADIUS,
    margin: responsiveWidth(1),
    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveHeight(43),
    alignSelf: 'center',
  },
  topHeading: {
    color: Colors.white,
    textAlign: 'center',
    marginTop: responsiveHeight(2),
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
    width: responsiveWidth(80),
  },
  rbsheetcontainer: {
    alignItems: 'center',
    borderTopEndRadius: responsiveFontSize(3),
    borderTopStartRadius: responsiveFontSize(3),
    backgroundColor: 'rgb(50,48,55)',
    paddingBottom: responsiveHeight(3),
  },
  wrapper: {
    backgroundColor: 'rgba(50, 48,55)',
  },
  rbsheetdraggableIcon: {
    backgroundColor: Colors.dimWhite,
    width: responsiveWidth(25),
  },
});

const Sheet = forwardRef(
  (props: Props, refSheet): React.Node => (
    <AccessoriesDetail {...props} refSheet={refSheet} />
  )
);
Sheet.displayName = 'AccessoriesDetail';
module.exports = Sheet;
const MemodFuncComponent = React.memo(Sheet);
export default MemodFuncComponent;
