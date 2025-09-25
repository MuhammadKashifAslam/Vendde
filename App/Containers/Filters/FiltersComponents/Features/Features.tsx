import React from 'react';
import {StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {Colors} from '../../../../Themes';
import {styleGlobels} from '../../../../Themes/Helpers';
import {PICKER_TITLES} from '../../../../Utilities';
import FeatureRow from './FeatureRow';

export interface Props {
  onSelect(title: string, item: any, deepCheck: boolean): void;
  onRemove(title: string, item: any, deepCheck: boolean): void;
  comfort: any;
  tech: any;
  safety: any;
  entertainment: any;
  utility: any;
  setcomfort(item: any): any;
  settech(item: any): any;
  setsafety(item: any): any;
  setentertainment(item: any): any;
  setutility(item: any): any;
}

const Features: React.FC<Props> = ({
  onSelect,
  onRemove,

  comfort,
  tech,
  safety,
  entertainment,
  utility,
  setcomfort,
  settech,
  setsafety,
  setentertainment,
  setutility,
}) => {
  const changeList = (item, list, setlist, title) => {
    const newList = list.map((listItem) => {
      if (listItem?.name === item?.name) {
        listItem.checked = !listItem?.checked;
      }

      return listItem;
    });

    !item.checked ? onRemove(title, item, true) : onSelect(title, item, true);
    setlist([...newList]);
  };

  const onComfortPress = (item) => {
    changeList(item, comfort, setcomfort, PICKER_TITLES.COMFORT);
  };
  const onTechPress = (item) => {
    changeList(item, tech, settech, PICKER_TITLES.TECH);
  };
  const onSafetyPress = (item) => {
    changeList(item, safety, setsafety, PICKER_TITLES.SAFETY);
  };
  const onEntertainmentPress = (item) => {
    changeList(
      item,
      entertainment,
      setentertainment,
      PICKER_TITLES.ENTERTAINMENT
    );
  };
  const onUtilityPress = (item) => {
    changeList(item, utility, setutility, PICKER_TITLES.UTILITY);
  };

  return (
    <View style={styleGlobels?.container}>
      {comfort?.length > 0 && (
        <FeatureRow
          title={comfort && PICKER_TITLES.COMFORT}
          list={comfort}
          onPress={onComfortPress}
        />
      )}

      {tech?.length > 0 && (
        <FeatureRow
          title={tech && PICKER_TITLES.TECH}
          list={tech}
          onPress={onTechPress}
        />
      )}

      {safety?.length > 0 && (
        <FeatureRow
          title={safety && PICKER_TITLES.SAFETY}
          list={safety}
          onPress={onSafetyPress}
        />
      )}

      {/* {entertainment?.length > 0 && ( commented it after discussing with kashif mehmood becaue it is not showing on web
        <FeatureRow
          title={entertainment !== null && PICKER_TITLES.ENTERTAINMENT}
          list={entertainment}
          onPress={onEntertainmentPress}
        />
      )} */}

      {utility?.length > 0 && (
        <FeatureRow
          title={utility && PICKER_TITLES.UTILITY}
          list={utility}
          onPress={onUtilityPress}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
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

export default Features;
