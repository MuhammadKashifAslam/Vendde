import React, {useRef, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch} from 'react-redux';
import {FONT_SIZE} from '../../Constants';
import Accessories from './Accessories';
import Bundles from './Bundles';
import SwipperPagination from './SwipperPagination';

import {ProtectionPlanActions} from '../../Constants/ActionNames';
import SwiperList from '../../Containers/BecomeAVenddor/Components/SwiperList/SwiperList';
import {Delete, PlusInCircle} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import colors from '../../Themes/Colors';
import {BORDERRADIUSNew, MAINCARDBORDERRADIUS} from '../../Themes/Helpers';
import {cloneDeep} from '../../Utilities';
interface Props {
  type?: any;
  title?: any;
  description?: any;
  list?: any;
  length?: any;
  price?: any;
  accessoryPrice?: any;
  count?: any;
  accessoriesPrice?: any;
  renderItem?: any;
}
const MyCarousel: React.FC<Props> = ({
  type,
  title,
  description,
  list,
  renderItem,
  length,
  price,
  accessoryPrice,
  count,
  accessoriesPrice,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [swap, setSwap] = useState(list[selectedIndex]?.isPlanSelected);
  const [showMore, setshowMore] = useState(false);
  const dispatch = useDispatch();
  const carouselRef = useRef('');
  const isDescription = useRef(true);

  const onPressBtn = () => {
    setSwap(!swap);
    let selected = type === 'Bundles' ? 1 : 2;
    let data = cloneDeep(list);
    let tappedItem = data[selectedIndex];
    let isBundle = data[selectedIndex].protectionPlanType === 2 ? true : false;
    let isAdded = false;
    data = data.map((item, index) => {
      if (tappedItem?.id === item?.id) {
        item.isPlanSelected = !item.isPlanSelected;
        if (item?.isPlanSelected) {
          isAdded = true;
        }
      } else if (isBundle) {
        item.isPlanSelected = false;
      }
      return item;
    });
    let productIds = [];
    if (data[selectedIndex]?.productIds) {
      data.forEach((item) => {
        if (item?.isPlanSelected) {
          productIds.push(...item.productIds);
        }
      });
      productIds = [...new Set(productIds)];
    }
    let itemsPayload = {
      type: selected,
      count: isBundle
        ? count
        : list[selectedIndex]?.isPlanSelected
        ? count - 1
        : count + 1,
      accessoriesPrice: isBundle
        ? accessoriesPrice
        : list[selectedIndex]?.isPlanSelected
        ? accessoriesPrice - list[selectedIndex]?.price
        : accessoriesPrice + list[selectedIndex]?.price,
      productIds: productIds,
      isBundle: isBundle,
      accPrice: !isBundle
        ? list[selectedIndex]?.isPlanSelected
          ? accessoryPrice - list[selectedIndex]?.scheduledPayment * 2
          : accessoryPrice + list[selectedIndex]?.scheduledPayment * 2
        : accessoryPrice,
      price: isBundle ? (isAdded ? list[selectedIndex]?.price : 0) : price,
    };
    dispatch(
      ProtectionPlanActions.setProtectionPlanRequest(
        data,
        itemsPayload,
        onSuccess
      )
    );
    setDisabled(false);
  };
  const onSuccess = () => {
    setDisabled(false);
  };

  const _renderItem = ({item, index}) => {
    let Icon = item?.isPlanSelected ? Delete : PlusInCircle;
    let title = item?.isPlanSelected ? 'Remove' : ' Add';
    return (
      <View style={styles.container}>
        {type === 'Bundles' && (
          <View style={styles.barView}>
            <Text style={styles.barText}>
              {item?.name === 'Daily Driver'
                ? ' MOST POPULAR'
                : item?.name === 'Work From Home'
                ? 'VALUE OPTION'
                : item?.name === 'Work Horse'
                ? 'COMPLETE PROTECTION'
                : ''}
            </Text>
            <Text style={styles.saving}>
              {item.discountPercentStr + '% Savings'}
            </Text>
          </View>
        )}
        {type === 'Bundles' ? (
          <View style={styles.mainView}>
            <Bundles
              item={item}
              type={type}
              disabled={disabled}
              onPressBtn={onPressBtn}
              Icon={Icon}
              index={selectedIndex}
              show={showMore}
              title={title}
            />
          </View>
        ) : (
          <Accessories
            item={item}
            disabled={disabled}
            onPressBtn={onPressBtn}
            Icon={Icon}
            title={title}
            count={count}
            accessoriesPrice={accessoriesPrice}
            isDescription={isDescription}
          />
        )}
      </View>
    );
  };

  const onBeforeSnapToItem = (slideIndex: number) => {
    setSelectedIndex(slideIndex);
    setshowMore(false);
  };
  return (
    <View style={styles.mainContainer}>
      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.topHeading, styles.description]}>{description}</Text>

      <SwiperList
        list={list}
        showButtons={false}
        renderItem={renderItem ? renderItem : _renderItem}
        containerStyle={[
          styles.container,
          type !== 'Bundles' && {height: responsiveHeight(60)},
        ]}
        onBeforeSnapToItem={onBeforeSnapToItem}
      />
      <SwipperPagination
        list={list}
        index={selectedIndex}
        carouselRef={carouselRef}
        length={length}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: 'rgba(239, 239, 239, 0.05)',
    margin: responsiveWidth(2),
    ...MAINCARDBORDERRADIUS,
    paddingBottom: responsiveHeight(2),
  },
  mainView: {
    ...BORDERRADIUSNew,
    width: responsiveWidth(92),
    alignItems: 'center',
    flex: 1,
    backgroundColor: 'rgb(76,72,81)',
  },
  container: {
    width: responsiveWidth(95),
    alignItems: 'center',
    height: responsiveHeight(67),
  },
  btn: {
    width: responsiveWidth(85),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveHeight(7),
  },
  price: {
    position: 'absolute',
    right: responsiveWidth(4),
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
  },
  title: {
    color: Colors.white,
    alignSelf: 'center',
    fontFamily: Fonts.bold,
    marginTop: responsiveHeight(6),
    fontSize: FONT_SIZE.x1Large,
  },
  topHeading: {
    color: Colors.white,
    marginVertical: responsiveHeight(0.25),
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
  },
  barView: {
    width: responsiveWidth(92),
    alignSelf: 'center',
    ...BORDERRADIUSNew,
    marginBottom: responsiveHeight(1),
    justifyContent: 'space-between',
    backgroundColor: '#362f4a',
    flexDirection: 'row',
  },
  barText: {
    color: colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.small,
    margin: responsiveHeight(1),
  },
  saving: {
    color: colors.white,
    fontSize: FONT_SIZE.small,
    margin: responsiveHeight(1),
  },
  description: {
    alignSelf: 'center',
    fontSize: FONT_SIZE.small,
    marginVertical: responsiveHeight(3),
    marginTop: responsiveHeight(5),
    width: responsiveWidth(75),
    textAlign: 'center',
  },
  index: {
    color: Colors.white,
    alignSelf: 'center',
    marginTop: responsiveHeight(1),
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.small,
  },
  descriptionView: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: responsiveWidth(75),
  },
});
export default MyCarousel;
