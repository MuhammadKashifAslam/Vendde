import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Fonts} from '../../../Themes';

export interface Props {
  title: string;
  editable?: boolean;
  value: string;
  onEditPressed(): void;
}

const ProfileRow: React.FC<Props> = ({value}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.textInput}>{value ? value : 'N/A'}</Text>
      <Text style={styles.editButton} />
    </View>
  );
};

ProfileRow.defaultProps = {
  editable: true,
  title: 'Give Title',
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  textInput: {
    flex: 1.3,
    fontSize: responsiveHeight(1.8),
    paddingLeft: '2%',
    color: 'white',

    fontFamily: Fonts.regular,
  },
  editButton: {
    padding: '2%',
    width: responsiveWidth(10),
    alignItems: 'flex-end',
  },
});

export default ProfileRow;
