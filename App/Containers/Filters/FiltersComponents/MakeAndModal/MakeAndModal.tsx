import React, {useState} from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {
  ArrowButton,
  Button,
  ButtonLikeCheckBox,
  MiddleText,
  SearchBar,
} from '../../../../Components';
import {FONT_SIZE} from '../../../../Constants';
import {Colors, Fonts} from '../../../../Themes';
import {BORDERRADIUSNew} from '../../../../Themes/Helpers';
import MakeAndModalRowItem from './MakeAndModalRow';

export interface Props {
  makeAndModalList: any;
  setmakeAndModalList(updatedlist: any): void;
  updatedList: any;
  setModel: any;
  onSelect(item: any): void;
  onRemove(item: any): void;
  onMakeSelect(item: any): void;
  onAllSelected(list: void): void;
  isDeselect: Boolean;
}

const MakeAndModal: React.FC<Props> = ({
  makeAndModalList,
  setmakeAndModalList,
  onSelect,
  onRemove,
  onAllSelected,
  onMakeSelect,
  setModel,
  updatedList,
  isDeselect,
}) => {
  const [value, setvalue] = useState('');
  const [selectedIndex, setselectedIndex] = useState(-1);

  const keyExtractor = (item, index) => index.toString();

  const renderItem = ({item, index}: any) => {
    const onPress = () => {
      setselectedIndex(index);
      onMakePressed(item);
    };

    return <MakeAndModalRowItem item={item} onItemPress={onPress} />;
  };
  const onMakePressed = (value) => {
    let data = {
      id: value?.id,
      name: value?.name,
    };
    onMakeSelect(data);
  };

  const onSubListItemPressed = (value) => {
    const newArr = makeAndModalList.map((item, index) => {
      if (index === selectedIndex) {
        const newList = item?.models.map((item, index) => {
          if (item.name === value?.name) {
            item.checked = !item?.checked;
          }

          return item;
        });

        item.models = newList;
      }

      return item;
    });

    !value.checked ? onRemove(value) : onSelect(value);

    setmakeAndModalList([...newArr]);
  };

  const onBackPressed = () => {
    setselectedIndex(-1);
  };

  const renderSubItem = ({item}: any) => {
    const onPress = () => {
      onSubListItemPressed(item);
    };

    return (
      <ButtonLikeCheckBox
        item={item}
        radioButton
        changecontainer
        selectedColor={Colors.white}
        style={styles.button}
        textStyle={styles.modelsTextStyle}
        type={'withCheckBox'}
        onPress={onPress}
      />
    );
  };

  const onSearchMakeName = (text) => {
    setvalue(text);
    if (text) {
      const newarray = updatedList.filter(function (item) {
        const itemData = item?.name
          ? item?.name?.toUpperCase()
          : ''.toUpperCase();
        const textData = text?.toUpperCase();
        return itemData?.includes(textData);
      });
      setmakeAndModalList(newarray);
    } else {
      setmakeAndModalList(updatedList);
    }
  };

  const onSelectAllPressed = () => {
    let allSelectedModal = [];
    const newArr = makeAndModalList.map((item, index) => {
      if (index === selectedIndex) {
        const newList = item?.models.map((item, index) => {
          item.checked = true;

          let newValue = {
            title: 'MODEL',

            item: item,
          };
          allSelectedModal.push(newValue);

          return item;
        });

        item.models = newList;
      }

      return item;
    });

    setmakeAndModalList([...newArr]);
    onAllSelected(allSelectedModal);
  };

  return (
    <View style={styles.container}>
      <SearchBar
        style={styles.searchBar}
        textInputContainer={styles.inputContainer}
        value={value}
        withIcon
        IconHeight={FONT_SIZE?.x2Large}
        IconWidth={FONT_SIZE?.x2Large}
        onChangeText={onSearchMakeName}
        placeholder={'Search make'}
      />

      {selectedIndex === -1 ? (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={makeAndModalList || []}
          keyExtractor={keyExtractor}
          initialNumToRender={makeAndModalList?.length}
          renderItem={renderItem}
        />
      ) : (
        <View>
          <TouchableOpacity
            style={styles.backToMakesButton}
            onPress={onBackPressed}>
            <ArrowButton
              style={styles.backArrow}
              type={'left'}
              color={Colors.white}
              size={responsiveFontSize(3)}
            />

            <Text style={styles.backToMakesButtonText}>Back to makes</Text>
          </TouchableOpacity>
          <View style={styles?.viewOfSelect}>
            <MiddleText
              text={makeAndModalList[selectedIndex]?.name}
              isBold
              style={styles?.middleText}
              size={2.4}
              left
            />

            <Button
              onPress={onSelectAllPressed}
              titleStyle={styles.selectButtonText}
              style={styles.selectButton}
              title={'Select All'}
            />
          </View>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={makeAndModalList[selectedIndex]?.models}
            keyExtractor={keyExtractor}
            renderItem={renderSubItem}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '96%',
    alignSelf: 'center',
    backgroundColor: Colors.garageRow,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    paddingHorizontal: '2%',
    ...BORDERRADIUSNew,
    marginBottom: responsiveFontSize(0.2),
    paddingBottom: responsiveHeight(3),
  },
  searchBar: {
    width: '100%',
    //  backgroundColor: Colors.primaryLight,
    borderColor: Colors.optionsView,
    height: responsiveHeight(6.5),
    bottom: responsiveHeight(1),
    ...BORDERRADIUSNew,
  },
  inputContainer: {width: '100%'},

  contentContainerStyle: {paddingBottom: responsiveHeight(5)},
  button: {
    backgroundColor: 'transparent',

    width: '96%',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.medium,
  },
  selectButton: {
    backgroundColor: 'transparent',
  },
  selectButtonText: {
    fontSize: FONT_SIZE?.small,
    fontFamily: Fonts?.regular,
    color: Colors.white,
    textTransform: 'capitalize',
  },

  backToMakesButton: {
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: '4%',
  },
  backArrow: {
    marginRight: '2%',
  },
  backToMakesButtonText: {
    fontSize: FONT_SIZE?.small,
    color: Colors.white,
    fontFamily: Fonts.regular,
    textTransform: 'none',
  },
  viewOfSelect: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '96%',
    alignSelf: 'center',
    paddingHorizontal: '2%',
  },
  middleText: {
    flex: 1,
    textTransform: 'capitalize',
  },
  modelsTextStyle: {
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.large,
  },
});

export default MakeAndModal;
