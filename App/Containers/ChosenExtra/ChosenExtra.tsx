import {cloneDeep} from '../../Utilities';
import React, {useEffect, useRef, useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  ChooseDropDown,
  DropDownHeader,
  Loader,
  TabBar,
} from '../../Components';
import SearchBar from '../../Components/SearchBar/SearchBar';
import {FONT_SIZE} from '../../Constants';
import {ProtectionPlanActions} from '../../Constants/ActionNames';
import useSafeAreaStyle from '../../CustomHooks/safeAreaStyle';
import {Delete, PlusFull} from '../../Images/SVGIcons/SvgIcons';
// eslint-disable-next-line
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {PADDINGBOTTOMNAVIGATIONBAR} from '../../Themes/Helpers';
import {getCommaSeparatedValue} from '../../Utilities';

export default function ChoosenExtra({navigation, route}: any) {
  const safeAreaStyle = useSafeAreaStyle({
    paddingBottom: useSafeAreaInsets().bottom,
  });

  const dispatch = useDispatch();
  const selectedIndex = useRef(0);
  const {selectedTab, payload, from} = route?.params;
  const bundles = useSelector((state: IState) => state?.plans?.bundles);
  const products = useSelector((state: IState) => state?.plans?.products);
  const fees = useSelector((state: IState) => state?.plans?.fees);
  const protectionPlan = useSelector(
    (state: IState) => state.plans.setProtectionPlan
  );
  const [searchText, setSearchText]: any = useState('');
  const [selected, setSelected]: any = useState(
    selectedTab === 1 ? 'BUNDLES' : 'ACCESSORIES'
  );
  const [cart, setCart]: any = useState(false);
  const tablist = selectedTab === 1 ? ['BUNDLES', 'ACCESSORIES'] : ['FEES'];
  const onTabPress = (value: any) => {
    setSelected(value);
    setSearchText('');
  };
  const [bundle, setBundles]: any = useState([]);
  const [carte, setCarte]: any = useState([]);
  const [fee, setFee]: any = useState([]);
  const [bottom, setBottom]: any = useState([]);
  const [totalPrice, setTotalPrice]: any = useState(0);
  const [totalFees, setTotalFees]: any = useState(0);
  const keyExtractor = (index: any) => index.toString();
  useEffect(() => {
    setBundles(bundles);
    setCarte(products);
    setFee(fees);
    let bottom: any[] = [];
    let price = 0;
    let totalFees = 0;

    let allItems = [...bundles, ...products, ...fees];

    allItems.forEach((item: any) => {
      if (item.isPlanSelected && item.protectionPlanType === 3) {
        if (selectedTab === 3) {
          bottom.push(item);
        }
        totalFees += item.price;
      } else {
        if (item.isPlanSelected && item.protectionPlanType !== 3) {
          if (selectedTab !== 3) {
            bottom.push(item);
          }
          price += item.price;
        }
      }
    });

    setBottom(bottom);
    setTotalFees(totalFees);
    setTotalPrice(price);
  }, [bundles, products, fees]);
  const onPressCheck = (id: any) => {
    let data = cloneDeep(
      selectedTab === 3 ? fee : selected === 'BUNDLES' ? bundle : carte
    );
    onPressBtn(id, data);
  };
  const onPressDelete = (id: any) => {
    const isBundle = bundle.filter((item: any) => {
      return item.id === id;
    });
    const isCarte = carte.filter((item: any) => {
      return item.id === id;
    });
    const isFee = fee.filter((item: any) => {
      return item.id === id;
    });
    let data = cloneDeep(
      isBundle.length ? bundle : isCarte.length ? carte : isFee.length && fee
    );
    onPressBtn(id, data);
  };
  const onPressBtn = (id: any, data: any) => {
    let newData = data.map((item: any, index: any) => {
      if (item.id === id) {
        item.isPlanSelected = !item.isPlanSelected;
        if (item.protectionPlanType === 2) {
          item.isBundleProductSelected = !item.isBundleProductSelected;
        }
        selectedIndex.current = index;
      } else if (item.protectionPlanType === 2) {
        item.isPlanSelected = false;
        item.isBundleProductSelected = false;
      }
      return item;
    });
    let item = data[selectedIndex.current];
    let type = item.protectionPlanType;
    let itemsPayload = {
      type: type === 2 ? 1 : type === 3 ? 3 : 2,
      productIds: item?.isPlanSelected ? item?.productIds : null,
      isBundle: item.protectionPlanType === 2 ? true : false,
      price:
        type === 3
          ? totalPrice
          : item?.isPlanSelected
          ? totalPrice + item.price
          : totalPrice - item.price,
      totalFees:
        type === 3
          ? item?.isPlanSelected
            ? totalFees + item.price
            : totalFees - item.price
          : totalFees,
    };
    dispatch(
      ProtectionPlanActions.setProtectionPlanRequest(
        newData,
        itemsPayload,
        onSuccess
      )
    );
  };
  const onSuccess = () => {};
  const renderList = ({item}: any) => {
    let checked =
      item.isPlanSelected || item.isBundleProductSelected ? Delete : PlusFull;
    let isRemove =
      item.isBundleProductSelected || item.isPlanSelected ? true : false;
    return (
      <ChooseDropDown
        disabled={item.isBundleProductSelected && item.protectionPlanType !== 2}
        isRemove={isRemove}
        data={item}
        onPressCheck={(id: any) => {
          onPressCheck(id);
        }}
        onPressDelete={(id: any) => {
          onPressDelete(id);
        }}
        Icon={checked}
      />
    );
  };
  const onPressConfirm = () => {
    navigation.goBack();
    return;

    let vehicleProtectionPlanDetailList = [];
    let allItems = [...bundles, ...products, ...fees];
    let completeList = allItems.filter((item, index) => {
      return item.isPlanSelected ? item : null;
    });
    completeList.forEach((item, index) => {
      let data = {
        protectionPlanId: item.id,
        price: item.price,
      };
      vehicleProtectionPlanDetailList.push(data);
    });

    let payloadNew = {
      totalPrice: totalPrice,
      orderFunnelId: payload.OrderFunnelId,
      garageId: payload.garageId,
      calculatedDate: new Date(),
      vehicleProtectionPlanDetailList: vehicleProtectionPlanDetailList,
    };
    if (from !== 'MarketPlace') {
      dispatch(
        ProtectionPlanActions.setProtectionPlanRequest(
          payloadNew,
          '',
          navigation.goBack
        )
      );
    } else {
      navigation.goBack;
    }
  };
  const onPressBottomHeader = () => {
    setCart(!cart);
  };
  const onChangeText = (text: any) => {
    setSearchText(text);
    if (text) {
      let data = cloneDeep(
        selectedTab === 3 ? fee : selected === 'BUNDLES' ? bundle : carte
      );
      const filteredList = data.filter(function (item: any) {
        const itemData = item.name ? item.name.toUpperCase() : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      selected === 'BUNDLES'
        ? setBundles(filteredList)
        : selected === 'BUILD YOUR OWN'
        ? setCarte(filteredList)
        : selected === 'FEES' && setFee(filteredList);
    } else {
      setBundles(bundles);
      setCarte(products);
      setFee(fees);
    }
  };

  const cancelChanges = () => {
    dispatch(ProtectionPlanActions.getProtectionPlansRequest(payload));
    navigation.goBack();
  };

  return (
    <View style={[styles.container, safeAreaStyle]}>
      <Loader fullScreen loading={protectionPlan.loading} />
      <DropDownHeader
        isOnTop={true}
        arrowDown={true}
        height={10}
        value={
          '$ ' +
          (selectedTab === 3
            ? getCommaSeparatedValue(totalFees)
            : getCommaSeparatedValue(totalPrice))
        }
        title={'Chosen Extras'}
      />
      {selectedTab !== 3 && (
        <TabBar
          selectedTabIndex={selectedTab - 1}
          TextStyle={styles.tabText}
          tabList={tablist}
          onTabPress={onTabPress}
          width={50}
        />
      )}
      <SearchBar
        value={searchText}
        style={styles.search}
        onChangeText={onChangeText}
        textInputContainer={styles.search}
        withIcon={true}
        placeholder={'Search products'}
      />
      <View style={styles.middleContainer}>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={
            selectedTab === 3 ? fee : selected === 'BUNDLES' ? bundle : carte
          }
          keyExtractor={keyExtractor}
          renderItem={renderList}
        />
      </View>
      <DropDownHeader
        arrowDown={cart}
        onPress={onPressBottomHeader}
        title={'Cart'}
      />
      {cart ? (
        <View style={{height: responsiveHeight(34)}}>
          <View style={styles.middleContainer}>
            <FlatList
              showsVerticalScrollIndicator={false}
              data={bottom}
              keyExtractor={keyExtractor}
              renderItem={renderList}
            />
          </View>
          <View style={styles.item}>
            <Text style={styles.listText}>{'Total'}</Text>
            <Text style={styles.listText}>
              {'$ ' +
                (selectedTab === 3
                  ? getCommaSeparatedValue(totalFees)
                  : getCommaSeparatedValue(totalPrice))}
            </Text>
          </View>
        </View>
      ) : null}
      <View style={styles.buttonContainer}>
        <Button
          onPress={cancelChanges}
          title={'Cancel Changes'}
          style={styles.button}
        />
        <Button
          onPress={onPressConfirm}
          title={'Save Changes'}
          style={[styles.button, styles.btn]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: Colors.primary,

    ...PADDINGBOTTOMNAVIGATIONBAR,
  },
  middleContainer: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  button: {
    height: responsiveHeight(8),
    width: responsiveWidth(50),
    borderRadius: 0,
    backgroundColor: Colors.dimWhite,
  },
  btn: {
    backgroundColor: Colors.primaryButton,
  },
  tabText: {
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.small,
  },
  listText: {
    fontSize: FONT_SIZE.small,
    fontWeight: 'bold',
    alignSelf: 'center',
    color: Colors.white,
  },
  search: {
    backgroundColor: Colors.optionsView,
    marginTop: 0,
    marginBottom: 0,
    paddingHorizontal: responsiveWidth(4),
    width: responsiveWidth(100),
  },
  item: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: Colors.primaryButton,
    paddingHorizontal: responsiveWidth(12.5),
    width: responsiveWidth(100),
    height: responsiveHeight(6),
    alignSelf: 'center',
    paddingRight: responsiveWidth(13),
    justifyContent: 'space-between',
  },
  text: {
    fontSize: 16,
    color: Colors.white,
  },
  buttonContainer: {flexDirection: 'row'},
});
