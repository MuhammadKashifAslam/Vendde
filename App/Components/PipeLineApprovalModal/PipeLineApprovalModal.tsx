import React, {useState} from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  AddVehiclePicker,
  Button,
  CrossButton,
  MiddleText,
  TextInput,
} from '../../Components';
import {FONT_SIZE, IOS} from '../../Constants';
import {
  ArrowRight,
  Check,
  PendingCheck,
  UnCheck,
  Undo,
} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';

export interface Props {
  searchMuvers(): void;
  closeModal(): void;
}

const PipeLineApprovalModal: React.FC<Props> = ({searchMuvers, closeModal}) => {
  const [list, setList] = useState([
    {
      id: 1,
      status: 'check',
      title: 'VENDDOR',
      isDate: true,
    },
    {
      id: 2,
      status: 'check',
      title: 'VENDDE',
      isDate: true,
    },
    {
      id: 3,
      status: 'unCheck',
      title: 'MEMBER',
      isDate: true,
    },
  ]);

  const Row2 = ({item}: any) => {
    let Check1 =
      item.status === 'check'
        ? Check
        : item.status === 'pending'
        ? PendingCheck
        : UnCheck;
    return (
      <View
        style={[
          styles.containerRow,
          styles.row2View,
          {
            backgroundColor:
              item.status !== 'check'
                ? Colors.optionsView
                : Colors.primaryButton,
          },
        ]}>
        <Text style={[styles.heading, styles.row2Title]}>{item.title}</Text>
        <TouchableOpacity>
          <Check1 height={FONT_SIZE.x4Large} width={FONT_SIZE.x4Large} />
        </TouchableOpacity>
      </View>
    );
  };
  const renderStep3 = ({item}: any) => {
    return (
      <View style={{flex: 1}}>
        <Row2 item={item} />
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <CrossButton size={1.2} style={styles.closeButton} onPress={closeModal} />
      <ScrollView style={{marginTop: responsiveHeight(3)}}>
        <View>
          <MiddleText size={2.5} isBold text={'SELL APPROVAL'} />
        </View>
        <View style={styles.fields}>
          <View style={styles.mainViewOfApprovalModal}>
            <Text style={styles.text}>Selling Price</Text>
            <View style={{marginTop: responsiveHeight(0.5)}}>
              <Undo
                height={FONT_SIZE.x4Large}
                width={FONT_SIZE.x4Large}
                fill={Colors.white}
              />
            </View>
          </View>
          <TextInput
            placeholder={'35,200.00'}
            placeholderTextColor={Colors?.dimWhite}
            style={styles.textInputView}
          />
        </View>
        <View style={styles.fields}>
          <View style={styles.mainViewOfApprovalModal}>
            <Text style={styles.text}>Lien Amount</Text>
            <View style={{marginTop: responsiveHeight(0.5)}}>
              <Undo
                height={FONT_SIZE.x4Large}
                width={FONT_SIZE.x4Large}
                fill={Colors.white}
              />
            </View>
          </View>
          <TextInput
            placeholder={'35,200.00'}
            placeholderTextColor={Colors?.dimWhite}
            style={styles.textInputView}
          />
        </View>
        <View style={styles.fields}>
          <Text style={styles.text}>Lien Amount Paid By Member</Text>
          <TextInput
            placeholder={'35,200.00'}
            placeholderTextColor={Colors?.dimWhite}
            style={styles.textInputView}
          />
        </View>
        <View style={styles.fields}>
          <Text style={styles.text}>Amount Paid To Member</Text>
          <TextInput
            placeholder={'35,200.00'}
            placeholderTextColor={Colors?.dimWhite}
            style={styles.textInputView}
          />
        </View>
        <View style={styles.ViewForDate}>
          <View style={styles.mainViewOfApprovalModal}>
            <Text style={styles.text}>Pick Up Date</Text>
            <View style={{marginTop: responsiveHeight(0.5)}}>
              <Undo
                height={FONT_SIZE.x4Large}
                width={FONT_SIZE.x4Large}
                fill={Colors.white}
              />
            </View>
          </View>
          <View style={styles.MainViewOfEditDate}>
            <View>
              <TextInput
                placeholder={'22'}
                placeholderTextColor={Colors.white}
                style={styles.textInputView}
              />
            </View>
            <View style={styles.ViewForBackSlash}>
              <Text style={{color: Colors.white}}>/</Text>
            </View>
            <View>
              <TextInput
                placeholder={'06'}
                placeholderTextColor={Colors.white}
                style={styles.textInputView}
              />
            </View>
            <View style={styles.ViewForBackSlash}>
              <Text style={{color: Colors.white}}>/</Text>
            </View>
            <View>
              <TextInput
                placeholder={'2021'}
                placeholderTextColor={Colors.white}
                style={styles.textInputView}
              />
            </View>
          </View>
        </View>

        <View style={styles.fields}>
          <View style={styles.mainViewOfApprovalModal}>
            <Text style={styles.text}>Selling Price</Text>
            <View style={{marginTop: responsiveHeight(0.5)}}>
              <Undo
                height={FONT_SIZE.x4Large}
                width={FONT_SIZE.x4Large}
                fill={Colors.white}
              />
            </View>
          </View>
          <View style={styles.PickerSubView}>
            <AddVehiclePicker
              style={styles.picker}
              rightBig
              value={'Morning'}
              optionsView={styles.optionsViewColorChange}
              titleContainer={styles.titleContainer}
            />
          </View>
        </View>
        <View style={styles.ViewOFProfit}>
          <Text style={styles.profitTextStyle}>Estimated PROFIT</Text>
          <Text style={styles.changeColor}>$1236</Text>
        </View>

        <FlatList
          style={styles.ViewOfFlatlist}
          showsVerticalScrollIndicator={false}
          data={list}
          renderItem={renderStep3}
        />
        <Button
          title={'Approve'}
          style={styles.button}
          titleStyle={styles.buttonTitle}
        />
        <Button
          Icon={ArrowRight}
          title={'\t\t\t\t\tRe Submit'}
          style={[styles.button, {backgroundColor: Colors.optionsView}]}
          titleStyle={styles.buttonTitle}
        />
      </ScrollView>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    width: responsiveWidth(100),
    paddingTop: responsiveHeight(5),
  },
  mainViewOfApprovalModal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ViewOfFlatlist: {
    marginVertical: responsiveHeight(6),
  },
  containerRow: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(100),
    height: responsiveHeight(15),
    borderTopWidth: 1.5,
    borderColor: Colors.primary,
  },
  ViewOFProfit: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    alignSelf: 'center',
    marginTop: responsiveHeight(5),
  },
  row2View: {
    height: responsiveHeight(9),
    width: responsiveWidth(93),
    alignSelf: 'center',
    backgroundColor: Colors.primaryButton,
  },
  button: {
    width: responsiveWidth(92),
    alignSelf: 'center',
    height: responsiveHeight(8),
    backgroundColor: Colors.primaryButton,
    marginBottom: responsiveHeight(2),
  },
  row2Title: {
    width: responsiveWidth(75),
    marginHorizontal: 0,
    fontSize: FONT_SIZE.x1Large,
  },
  heading: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    marginHorizontal: responsiveWidth(6),
    width: responsiveWidth(60),
  },
  closeButton: {
    position: 'absolute',
    left: 0,
    top: IOS ? responsiveHeight(5) : 0,
    borderRadius: responsiveFontSize(5) / 2,
  },
  changeColor: {
    color: Colors.paratColor,
    fontSize: FONT_SIZE.small,
  },
  PickerSubView: {
    marginRight: responsiveWidth(2),
  },
  titleContainer: {
    backgroundColor: Colors?.primary,
  },
  profitTextStyle: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    color: Colors?.white,
  },
  picker: {
    marginVertical: '5%',
  },
  ViewForBackSlash: {
    flex: 0.1,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    height: responsiveHeight(5),
  },
  optionsViewColorChange: {
    backgroundColor: Colors?.primaryBorderColor,
    borderColor: Colors?.optionsView,
    borderRadius: 5,
    borderWidth: 1,
    width: responsiveWidth(90),
    height: responsiveHeight(7),
  },
  MainViewOfEditDate: {
    flexDirection: 'row',
    flex: 0.4,
  },
  fields: {
    flex: 1,
    paddingHorizontal: '4%',
  },
  ViewForDate: {
    flex: 1,
    paddingHorizontal: '4%',
    marginTop: responsiveHeight(2),
  },
  text: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    textTransform: 'uppercase',
    marginTop: responsiveHeight(3),
    paddingVertical: '2%',
    marginLeft: responsiveWidth(0.5),
  },
  textInputView: {
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.optionsView,
    borderRadius: 3,
    fontSize: responsiveFontSize(1.6),
    fontFamily: Fonts.bold,
    color: 'white',
    height: responsiveHeight(7),
    paddingHorizontal: responsiveWidth(5),
    alignSelf: 'center',
    width: '100%',
  },
});

export default PipeLineApprovalModal;
