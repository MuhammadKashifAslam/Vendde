import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {FONT_SIZE} from '../../Constants';
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {getAssuranceList} from '../../Utilities';
import AssurancesRow from '../Assurances/AssurancesRow';

interface Props {
  onItemPressed?(item: any): void;
}

const VenddeAssurancesList: React.FC<Props> = ({onItemPressed}) => {
  const userManagement = useSelector(
    (state: IState) => state?.user?.userManagement
  );

  const options = useRef({
    userManagement: userManagement,
  }).current;

  const [list] = useState(getAssuranceList(options));

  return (
    <View style={styles.container}>
      {list
        ? list?.map((item) => {
            return <AssurancesRow onPress={onItemPressed} item={item} />;
          })
        : null}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(90),
    alignItems: 'center',
  },
  item: {
    marginHorizontal: responsiveWidth(3),

    position: 'relative',
    width: responsiveWidth(83),
  },
  dashes: {
    height: responsiveHeight(0.2),
    width: responsiveWidth(13),
    margin: responsiveWidth(0.5),
  },
  flatList: {
    alignSelf: 'center',
    maxWidth: responsiveWidth(85),
    marginTop: responsiveHeight(2),
  },
  index: {
    color: Colors.white,
    alignSelf: 'center',
    marginTop: responsiveHeight(1),
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.small,
  },
});

export default VenddeAssurancesList;
