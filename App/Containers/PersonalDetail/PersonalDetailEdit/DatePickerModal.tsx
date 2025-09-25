import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {Button, CrossButton, DatePicker} from '../../../Components';
import {FONT_SIZE} from '../../../Constants';
import {Colors, Fonts} from '../../../Themes';
import {BORDERRADIUS} from '../../../Themes/Helpers';

export interface Props {
  closeModal(): void;
  onPressSave?(x): void;
  type?: string;
  title: string;
  from: string;
}

const DatePickerModal: React.FC<Props> = ({
  closeModal,
  onPressSave,
  type,
  title,
  from,
}) => {
  const [selectedDate, setselectedDate] = useState(null);
  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <View style={styles.crossButtonWrapper}>
          <CrossButton
            style={styles.crossButton}
            size={1.2}
            color={Colors.lightText}
            onPress={() => {
              closeModal();
            }}
          />
        </View>
        <View style={styles.headerTitleWrapper}>
          {type !== 'DateOfBirth' ? (
            title ? (
              <Text style={styles.headerTitle}>{title.toUpperCase()}</Text>
            ) : (
              <Text style={styles.headerTitle}>SALES LICENSE DATE EARNED</Text>
            )
          ) : (
            <Text style={styles.headerTitle}>SELECT YOUR DATE OF BIRTH</Text>
          )}
        </View>
      </View>
      <View style={styles.dateWrapper}>
        <DatePicker
          isPreviousDisable={true}
          from={from}
          width={100}
          onDateChange={(date) => {
            setselectedDate(date);
          }}
        />
      </View>
      <View style={styles.saveButtonWrapper}>
        <Button
          disabled={!selectedDate}
          onPress={() => {
            onPressSave(selectedDate);
            closeModal();
          }}
          title={'Save Changes'}
          style={
            !selectedDate ? styles.disabledCancelButton : styles.saveButton
          }
          titleStyle={styles.saveButtonTitle}
        />
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.skeletonBackground,
  },
  saveButtonWrapper: {
    flex: 1,

    alignItems: 'center',
    // justifyContent: 'space-between',
    marginBottom: responsiveHeight(5),
  },
  saveButton: {
    backgroundColor: Colors.primaryButton,
    ...BORDERRADIUS,
    justifyContent: 'center',
    width: '80%',
    margin: responsiveFontSize(2),
  },
  dateWrapper: {flex: 6},
  crossButtonWrapper: {flex: 0.5, justifyContent: 'center'},
  headerWrapper: {flexDirection: 'row', flex: 1},
  disabledCancelButton: {
    backgroundColor: Colors.primary,

    opacity: 0.5,
    ...BORDERRADIUS,
    justifyContent: 'center',
    width: '80%',
    margin: responsiveFontSize(2),
  },
  headerTitle: {
    color: Colors.white,
    fontSize: FONT_SIZE.x2Large,
    fontWeight: 'bold',
  },
  headerTitleWrapper: {
    flex: 2,

    justifyContent: 'center',
  },
  saveButtonTitle: {
    color: Colors.primaryButtonText,
    fontFamily: Fonts.bold,
  },
  crossButton: {padding: '2%'},
});

export default DatePickerModal;
