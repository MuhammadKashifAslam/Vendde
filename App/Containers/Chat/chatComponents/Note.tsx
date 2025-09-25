//import liraries
import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors, Fonts} from '../../../Themes';

export interface Props {
  userName: string;
  noteContent: string;
  timeStamp: string;
}

const Note: React.FC<Props> = ({userName, noteContent, timeStamp}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.userNameText}>
        {userName?.replace(/\s\s+/g, ' ')} added a note
      </Text>
      <Text style={styles.noteContentText}>{noteContent}</Text>
      <Text style={styles.timeStampContent}>{timeStamp}</Text>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
    paddingVertical: responsiveHeight(3),
    width: responsiveWidth(97),
    paddingHorizontal: responsiveFontSize(10),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    margin: -5,
  },
  userNameText: {
    color: 'white',
    fontFamily: Fonts.light,
    fontSize: 10,
    paddingVertical: '1%',
  },
  noteContentText: {
    color: Colors.white,
    fontFamily: Fonts.light,
    fontSize: 13,
    paddingVertical: '1%',
  },
  timeStampContent: {
    color: 'white',
    fontFamily: Fonts.light,
    fontSize: 10,
    paddingVertical: '1%',
  },
});

export default Note;
