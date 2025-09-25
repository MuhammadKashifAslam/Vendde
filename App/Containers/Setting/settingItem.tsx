import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';

import {ArrowButton} from '../../Components';
import {ICON_SIZE, FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';

interface Props {
  item?: {
    title?: string;
    details?: string;
    screen?: string;
  };
  onPress?(item?: any): void;
}

const SettingItem: React.FC<Props> = ({item, onPress}) => {
  const onItemPressed = () => {
    onPress ? onPress(item) : null;
  };
  return (
    <TouchableOpacity style={styles.container} onPress={onItemPressed}>
      <Text style={styles.title}>{item?.title}</Text>

      <ArrowButton size={ICON_SIZE?.sm} />
    </TouchableOpacity>
  );
};

SettingItem.defaultProps = {
  onPress: () => {},
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    padding: '5%',
    width: '100%',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.005)',
  },
  title: {
    color: Colors.darkText,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
  },
});

export default SettingItem;
