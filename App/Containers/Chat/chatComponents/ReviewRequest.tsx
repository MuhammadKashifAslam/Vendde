//import liraries
import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {UserRole} from '../../../Constants';
import {Colors, Fonts} from '../../../Themes';

export interface Props {
  userName: string;
  noteContent: string;
  timeStamp: string;
  onPress(): void;
  userRoleId: any;
  type: any;
  receiverName?: string;
}

const ReviewRequest: React.FC<Props> = ({
  userName,
  noteContent,
  timeStamp,
  onPress,
  userRoleId,
  type,
  receiverName,
}) => {
  return type === 'RL' ? (
    <>
      <Text style={styles.userNameText}>
        {userName?.replace(/\s\s+/g, ' ')} has left a review
      </Text>
      <TouchableOpacity style={styles.container} disabled={true}>
        <View style={styles.reviewLeftTextWrapper}>
          <Text style={styles.noteContentText}>Review Left</Text>
        </View>
      </TouchableOpacity>
    </>
  ) : (
    <>
      <Text style={styles.userNameText}>
        {userRoleId === UserRole?.venddor
          ? ` You have requested ${receiverName?.replace(
              /\s\s+/g,
              ' '
            )} to leave you a review

        `
          : `${userName?.replace(
              /\s\s+/g,
              ' '
            )} has requested you to leave him a review`}
      </Text>

      <TouchableOpacity
        style={styles.reviewTextWrapper}
        onPress={onPress}
        disabled={userRoleId !== 1 ? true : false}>
        <Text style={styles.noteContentText}>
          {userRoleId === UserRole?.venddor
            ? 'Review Requested'
            : 'Leave A Review'}
        </Text>
      </TouchableOpacity>
    </>
  );
};

// styles
const styles = StyleSheet.create({
  container: {},
  reviewTextWrapper: {
    backgroundColor: Colors.darkSkyBlue,
    paddingVertical: responsiveHeight(2),
    justifyContent: 'center',
    borderRadius: responsiveFontSize(2),
    alignItems: 'center',
    marginVertical: responsiveHeight(0.5),
  },
  reviewLeftTextWrapper: {
    paddingVertical: responsiveFontSize(2),
    backgroundColor: Colors.optionsView,
    borderRadius: responsiveFontSize(20),
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: responsiveHeight(0.5),
  },
  userNameText: {
    color: 'white',
    fontFamily: Fonts.light,
    fontSize: 10,
    paddingVertical: '2%',
    backgroundColor: 'black',
  },
  noteContentText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: 13,
    // paddingHorizontal: '5%',
  },
});

export default ReviewRequest;
