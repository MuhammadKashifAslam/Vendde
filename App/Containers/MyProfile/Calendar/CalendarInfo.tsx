import {useFocusEffect} from '@react-navigation/native';
import React, {useCallback, useRef} from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {EventRegister} from 'react-native-event-listeners';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {CalenderTextWithIcon, MiddleText} from '../../../Components';
import {
  CalenderInfo,
  ExpiryDate,
  ListingInfo,
  PaymentReminder,
  Reminder,
} from '../../../Images/SVGIcons/SvgIcons';
import {Colors} from '../../../Themes';

import {LISTPADDINGBOTTOM} from '../../../Themes/Helpers';
import {useRecieveListner} from '../../../CustomHooks';
import {EventNames} from '../../../Constants/Enumerations';
export interface Props {}

const list = [
  {
    title: 'Service Date Reminders',
    subTitle: 'Based on manufacturer recommendations',
    icon: Reminder,
  },
  {
    title: 'Essential Listing Info',
    subTitle: 'Start and end dates for personal listings',
    icon: ListingInfo,
  },
  {
    title: 'Create Events',
    subTitle: 'Input your own relevant milestones',
    icon: CalenderInfo,
  },
  {
    title: 'Payment Date Reminders',
    subTitle: 'Based on your finance terms',
    icon: PaymentReminder,
  },
  {
    title: 'Expiry Dates',
    subTitle: 'Listed expiry dates of added value items',
    icon: ExpiryDate,
  },
];
const CalendarInfo = () => {
  const ref = useRef(null);

  const changeView = () => {
    if (ref.current) {
      ref.current.scrollTo({y: responsiveHeight(0), animated: true});
    }
  };

  const useRecieve = useRecieveListner(changeView, EventNames?.scrollToTop);

  return (
    <ScrollView
      style={styles.container}
      ref={ref}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollView}>
      <MiddleText
        style={styles.text}
        size={2.4}
        isBold
        text="Coming Soon…"
        left
      />

      {list?.map((item) => {
        return (
          <CalenderTextWithIcon
            icons={item?.icon}
            text={item?.title}
            subTitle={item?.subTitle}
          />
        );
      })}
    </ScrollView>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  text: {
    marginTop: responsiveHeight(6),
    marginBottom: responsiveHeight(3),
    textTransform: 'uppercase',
  },
  scrollView: {
    alignItems: 'center',
    paddingHorizontal: '3%',
  },
});

export default CalendarInfo;
