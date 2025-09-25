import React from 'react';
import {
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

import {responsiveHeight} from 'react-native-responsive-dimensions';
import {FONT_SIZE, ICON_SIZE} from '../../Constants';
import {Info} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew, DISABLED} from '../../Themes/Helpers';

interface Props {
  item?: {
    id?: number;
    title?: string;
    description?: string;

    icon?: any;
    type?: string;
    details?: {
      title?: string;
      image?: ImageSourcePropType;
      description?: string;
    };
  };
  onPress?(item?: any): void;
}

const AssurancesRow: React.FC<Props> = ({item, onPress}) => {
  let {icon: Icon, title} = item;

  const onItemPressed = () => {
    onPress(item);
  };
  return (
    <TouchableOpacity
      disabled={item?.disabled}
      style={[styles.container, item?.disabled ? DISABLED : null]}
      onPress={onItemPressed}>
      <Text style={styles.title}>{title}</Text>

      {
        Icon ? (
          <Icon
            color={Colors.white}
            width={ICON_SIZE.x3Large}
            height={ICON_SIZE.x3Large}
          />
        ) : (
          <Info color={Colors.white} width={ICON_SIZE.m} height={ICON_SIZE.m} />
        )

        //TODO: just change tag
      }
    </TouchableOpacity>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryUnselect,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '5%',
    height: responsiveHeight(7),
    marginBottom: responsiveHeight(0.5),
    ...BORDERRADIUSNew,
  },
  title: {
    color: Colors.darkText,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
  },
});

export default AssurancesRow;
