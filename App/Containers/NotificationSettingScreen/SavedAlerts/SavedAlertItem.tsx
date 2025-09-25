import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {CrossButton} from '../../../Components';
import {FONT_SIZE} from '../../../Constants';
import {Colors, Fonts} from '../../../Themes';
import {BORDERRADIUSNew, ROW} from '../../../Themes/Helpers';

interface Props {
  item?: any;
  onRemovePressed?(item?: any): void;
  alertNumber?: number;
}

const SavedAlertItem: React.FC<Props> = ({
  item,
  onRemovePressed,
  alertNumber,
}) => {
  const [alertList, setalertList]: any = useState([]);
  const onCrossPressed = () => {
    onRemovePressed && onRemovePressed(item);
  };
  const renderItem = (listItem) => {
    return (
      <View style={styles.alertTextWrapper}>
        <Text style={styles.alertText}>{listItem}</Text>
      </View>
    );
  };

  const makeList = (list = []) => {
    if (!list) {
      return [];
    }
    if (typeof list === 'string') {
      return [list?.replace(/^\s+|\s+$/g, '')];
    } else {
      list = list?.map((listItem) => {
        return listItem?.replace(/^\s+|\s+$/g, '') + '';
      });

      return list;
    }
  };

  useEffect(() => {
    let list = [
      ...makeList(item?.make),
      ...makeList(item?.model),
      ...makeList(item?.comfort),
      ...makeList(item?.tech),
      ...makeList(item?.bodyType),
      ...makeList(item?.safety),
      ...makeList(item?.entertainment),
      ...makeList(item?.utility),
      ...makeList(item?.color),
      ...makeList(item?.fuel),
      ...makeList(item?.cylinder),
      ...makeList(item?.drive),
      ...makeList(item?.transmission),
      ...makeList(item?.rating),
      ...makeList(item?.location),
    ];

    list ? setalertList(list) : null;

    // list=makeList()
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.crossButtonWrapper}>
        <Text style={styles.alertNumber}>{`Alert ` + alertNumber}</Text>
        <CrossButton
          iconWrapper={styles?.iconWrapper}
          style={styles.crossButton}
          size={1.3}
          color={Colors.lightText}
          onPress={onCrossPressed}
        />
      </View>

      <View style={styles.contentContainerStyle}>
        {alertList?.map(renderItem)}
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#323036',
    marginBottom: responsiveHeight(2),
    borderRadius: responsiveFontSize(2),
    paddingBottom: '3%',
    paddingTop: 0,
  },

  innerListContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  alertTextWrapper: {
    padding: '2%',
    paddingVertical: '1%',
    margin: responsiveFontSize(0.15),
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    ...BORDERRADIUSNew,
  },
  alertText: {
    color: Colors.darkText,
    fontSize: responsiveFontSize(1.8),
    textTransform: 'capitalize',
  },

  filterItemWrapper: {
    flexDirection: 'row',
    marginBottom: '5%',
    flex: 1,
  },
  contentContainerStyle: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingLeft: '2%',
  },
  crossButtonWrapper: {
    ...ROW,

    paddingRight: 0,
    borderBottomWidth: 0.5,
    borderColor: Colors.optionsView,
    paddingLeft: '5%',
    marginBottom: '1%',
  },
  alertNumber: {
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
    color: Colors.darkText,
  },
  crossButton: {
    padding: responsiveFontSize(0.5),
  },
  iconWrapper: {
    borderColor: Colors.favorite,
  },
  detailWrapper: {flexDirection: 'row', justifyContent: 'flex-start'},

  detailText: {
    lineHeight: responsiveFontSize(2),
    color: Colors.lightText,
    paddingRight: '10%',
  },
  currentAlert: {color: Colors.white},
});

export default SavedAlertItem;
