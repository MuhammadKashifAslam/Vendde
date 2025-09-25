import React from 'react';
import {StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {PICKER_TITLES} from '../../../../Utilities';
import FeatureRow from './FeatureRow';

export default Features = ({
  featuresList,
  setfeaturesList,
  onSelect,
  onRemove,
  title,
}) => {
  const changeList = (item, list, setlist, title) => {
    const newList = list.map((listItem, index) => {
      if (listItem.name === item.name) {
        listItem.checked = !listItem.checked;
      }

      return listItem;
    });

    !item.checked ? onRemove(title, item, true) : onSelect(title, item, true);
    setlist([...newList]);
  };

  const onComfortPress = (item) => {
    changeList(item, comfort, setcomfort, PICKER_TITLES.COMFORT);
  };

  return (
    <View style={styles.container}>
      <FeatureRow title={title} list={featuresList} onPress={onComfortPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    paddingHorizontal: '10%',
  },

  contentContainerStyle: {paddingBottom: responsiveHeight(5)},
  button: {
    backgroundColor: 'black',
    width: '60%',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
});
