import React, {ReactElement, useEffect, useRef, useState} from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity as RNTouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ArrowButton, TextInput} from '..';
import {PlaceHolders} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {ROW} from '../../Themes/Helpers';

export interface Props {
  title: string;
  righttitle: string;
  onItemPressed(): void;
  options: any;
  style: ViewStyle;
  rightBig: boolean;
  component: ReactElement;
  type: 'FilterPicker' | 'NormalPicker' | 'SmallPicker';
  currentOpenPicker: string;
  setcurrentOpenPicker(title: string): void;
  withSwitch: boolean;
  value: any;
  titleSize: number;
  titleContainer: any;
  optionsView: any;
  color: string;
  Doublesided: any;
  specialtitle: any;
  disable: boolean;
  textstyle: any;
  valuestyle: any;
  onChangeText(value: any): void;
  editable: boolean;
  longText: boolean;
}

const Picker: React.FC<Props> = ({
  title,
  righttitle,
  onItemPressed,
  options,
  style,
  rightBig,
  type,
  component,
  currentOpenPicker,
  setcurrentOpenPicker,
  withSwitch,
  value,
  titleSize,
  titleContainer,
  optionsView,
  color,
  Doublesided,
  specialtitle,
  disable,
  editable,
  textstyle,
  onChangeText,
  longText,
  valuestyle,
}) => {
  const [disabled, setdisabled] = useState(false);
  const [isPickerOpen, setisPickerOpen] = useState(false);
  const [rightsideclicked, setrightsideclicked] = useState(true);
  const [showOptions, setshowOptions] = useState(false);
  const [selectedOption, setselectedOption] = useState(value);
  const firstTime = useRef(true);

  useEffect(() => {
    if (currentOpenPicker && currentOpenPicker === title) {
      setshowOptions(true);
    } else {
      if (currentOpenPicker) {
        setdisabled(true);
      } else {
        setdisabled(false);
      }
      setshowOptions(false);
    }
  }, [currentOpenPicker]);

  useEffect(() => {
    setselectedOption('');
  }, [options]);

  const onPress = () => {
    let length = 0;

    length = options.length;
    if (length > 0) {
      setshowOptions((p) => !p);
    }

    if (setcurrentOpenPicker) {
      if (length > 0) {
        showOptions ? setcurrentOpenPicker('') : setcurrentOpenPicker(title);
      } else {
        setcurrentOpenPicker('');
      }
    }
  };
  const vauechange = (value) => {
    setrightsideclicked((p) => value);
  };
  const onOptionPressed = (option) => {
    setselectedOption(option);

    if (setcurrentOpenPicker && currentOpenPicker) {
      setcurrentOpenPicker('');
    }

    setshowOptions(false);
  };

  const keyExtractor = (item, index) => index.toString();
  const renderItem = ({item, index}: any) => {
    return (
      <TouchableOpacity
        key={index}
        style={styles.optionsButton}
        onPress={() => {
          onOptionPressed(item);
        }}>
        <Text style={[styles.optionsButtonText, textstyle]}>{item.name}</Text>
      </TouchableOpacity>
    );
  };

  const getOptions = () => {
    return (
      <View
        style={[
          styles.optionsWrapper,
          rightBig ? {width: responsiveWidth(65)} : null,
        ]}>
        <FlatList
          style={{flexGrow: 0}}
          showsVerticalScrollIndicator={false}
          data={options}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
        />
      </View>
    );
  };

  return type === 'NormalPicker' ? (
    <View style={[styles.container, showOptions ? {zIndex: 3} : null, style]}>
      <View
        style={[
          styles.titleContainer,
          rightBig ? {width: responsiveWidth(titleSize || 30)} : {},
          titleContainer,
        ]}>
        <Text style={[styles.title, textstyle]}>{title}</Text>
      </View>

      {editable ? (
        <TextInput
          style={[
            styles.optionsView,
            styles.textInput,
            rightBig ? {width: responsiveWidth(60)} : {},
          ]}
          onChangeText={onChangeText}
          placeholder={PlaceHolders?.review}
          placeholderTextColor={'#393939'}
        />
      ) : (
        <TouchableOpacity
          style={[
            styles.optionsView,
            rightBig ? {width: responsiveWidth(60)} : {},
            optionsView,
          ]}
          // disabled={disabled}
          onPress={onPress}>
          <Text
            style={[
              styles.selectedOptionText,
              styles.title,
              valuestyle,
              longText ? {fontSize: responsiveFontSize(1.2)} : null,
            ]}>
            {value ? value : ''}
          </Text>

          <ArrowButton color={color || Colors.lightYellow} type={'down'} />
        </TouchableOpacity>
      )}

      {/* {showOptions ? (
        <GetOptions
          rightBig={rightBig}
          options={options}
          onOptionPressed={onOptionPressed}
        />
      ) : null} */}
    </View>
  ) : type === 'SmallPicker' ? (
    <View
      style={[
        styles.container,
        showOptions ? {zIndex: 3, backgroundColor: '#383838'} : null,
        disable ? {opacity: 0.5} : {opacity: 1},
        style,
      ]}>
      {Doublesided ? null : (
        <View
          style={[
            styles.titleContainer,
            {backgroundColor: '#707070'},
            rightBig ? {width: responsiveWidth(22.2)} : {},
            specialtitle
              ? {
                  width: responsiveWidth(10),
                  borderRadius: 0,
                  alignItems: 'center',
                  margin: 0,
                }
              : {},
            ,
          ]}>
          {specialtitle ? (
            <Text style={[styles.title, disable && {color: '#808080'}]}>&</Text>
          ) : (
            <Text style={styles.title}>{title}</Text>
          )}
        </View>
      )}

      <TouchableOpacity
        disabled={specialtitle || Doublesided ? disable : false}
        style={[
          styles.optionsView,
          {
            width: responsiveWidth(22.3),
            alignItems: 'center',
            backgroundColor: '#383838',
          },
          specialtitle
            ? {
                borderRadius: 0,
                borderTopRightRadius: 10,
                borderBottomRightRadius: 10,
              }
            : {},
          Doublesided
            ? {
                borderRadius: 0,
                borderTopLeftRadius: 10,
                borderBottomLeftRadius: 10,
              }
            : {},
        ]}
        // disabled={disabled}
        onPress={onPress}>
        <Text
          style={[
            styles.selectedOptionText,
            {
              alignContent: 'center',
              color: 'white',
              fontFamily: Fonts.bold,
              fontSize: responsiveFontSize(1.5),
              paddingRight: '20%',
              paddingBottom: '3%',
            },
          ]}>
          {value ? value : ''}
        </Text>

        <ArrowButton
          color={disable ? '#525252' : Colors.lightYellow}
          type={'down'}
        />
      </TouchableOpacity>

      {/* {showOptions ? (
        <GetOptions
          rightBig={rightBig}
          options={options}
          onOptionPressed={onOptionPressed}
        />
      ) : null} */}
    </View>
  ) : (
    <>
      <RNTouchableOpacity
        style={[
          filterPickerStyle.container,
          {zIndex: 3},
          isPickerOpen ? {marginBottom: 0} : null,
          style,
        ]}
        onPress={() => {
          component ? setisPickerOpen((p) => !p) : null;
        }}>
        <Text style={filterPickerStyle.title}>{title}</Text>
        <ArrowButton
          color={color || Colors.lightYellow}
          type={isPickerOpen ? 'up' : 'down'}
        />

        {withSwitch ? <Text></Text> : null}
      </RNTouchableOpacity>

      {isPickerOpen ? component : null}
    </>
  );
};

Picker.defaultProps = {
  type: 'NormalPicker',
};

const filterPickerStyle = StyleSheet.create({
  container: {
    flex: 1,
    ...ROW,
    paddingHorizontal: '10%',
    marginBottom: responsiveHeight(0.2),
    backgroundColor: '#1F1F1F',
  },
  title: {
    color: 'white',
    fontFamily: Fonts.bold,
    fontSize: responsiveHeight(1.8),
    paddingVertical: '4%',
    textTransform: 'uppercase',
  },
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',

    alignSelf: 'center',
    marginTop: responsiveHeight(0.3),
    height: responsiveHeight(5),
  },
  titleContainer: {
    backgroundColor: '#8B8B8B',
    width: '50%',
    borderRadius: 3,

    paddingHorizontal: '3%',

    height: '100%',
    justifyContent: 'center',
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  },
  title: {
    color: 'white',
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.4),
    textTransform: 'uppercase',
  },
  textInput: {
    color: 'white',
  },
  optionsView: {
    height: '100%',
    marginLeft: '0.5%',
    justifyContent: 'center',
    backgroundColor: '#525252',
    flexDirection: 'row',
    zIndex: 2,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '3%',
    width: responsiveWidth(45),
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
  },
  optionsWrapper: {
    position: 'absolute',
    backgroundColor: '#525252',
    width: '50%',
    zIndex: 4,
    right: 0,
    maxHeight: responsiveHeight(45),
    top: responsiveHeight(4.2),
  },
  optionsButton: {
    backgroundColor: '#1F1F1F',
    paddingVertical: '4%',

    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1,
    marginTop: '2%',
  },
  optionsButtonText: {
    color: 'white',
    textAlign: 'center',
    textTransform: 'uppercase',
    fontFamily: Fonts.bold,
  },
  selectedOptionText: {
    color: 'white',

    flex: 1,
    textAlign: 'right',
    paddingRight: '5%',
  },
});

export default Picker;
