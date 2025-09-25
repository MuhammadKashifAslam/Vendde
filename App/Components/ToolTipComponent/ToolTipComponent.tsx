//import liraries
import React, {ReactChildren, useEffect, useState} from 'react';
import {
  Image,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Tooltip from 'rn-tooltip';
import {FONT_SIZE, toolTipTypes} from '../../Constants';
import {Info} from '../../Images/SVGIcons/SvgIcons';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {
  DocumentsToolTip,
  getToolTipDescription,
  openLink,
} from '../../Utilities';

// create a component
export interface Props {
  title?: any;
  name?: any;
  description?: any;
  type?: any;
  style?: StyleProp<ViewStyle>;
  list?: Object;
  from?: any;
  infoStyle?: StyleProp<ViewStyle>;
  size?: number;
  iconColor?: any;
  component?: ReactChildren;
}

const ToolTipComponent: React.FC<Props> = ({
  title,
  type,
  style,
  list,
  from,
  size,
  infoStyle,
  iconColor,
  component,
}) => {
  const [item, setitem] = useState({});
  useEffect(() => {
    if (type) {
      if (from === ROUTE?.AddVehicleStep7Documents) {
        setitem(DocumentsToolTip(type));
      } else {
        setitem(getToolTipDescription(type));
      }
    } else {
      setitem(list);
    }
  }, [type]);

  const onPressToOpenLink = () => {
    openLink(item?.link);
  };

  return (
    <View
      style={[
        type === toolTipTypes?.APR ? styles?.containerApr : styles.container,
        style,
      ]}>
      {item?.title ||
        (title && (
          <Text style={styles?.ListingDetailtext}>{title || item?.title}</Text>
        ))}
      <Tooltip
        height="auto"
        width={responsiveWidth(92)}
        actionType={'press'}
        withOverlay={false}
        containerStyle={styles.toolTipContainerColor}
        pointerColor={Colors.primaryBorderColor}
        popover={
          component ? (
            component
          ) : (
            <View style={styles.toolTipContainer}>
              <Text style={styles.toolTipHeaderText}>{item?.name}</Text>
              <Text style={[styles.toolTipText, styles.descriptionText]}>
                {item?.description}
              </Text>
              {item?.link ? (
                <TouchableOpacity onPress={onPressToOpenLink}>
                  <Text style={[styles.toolTipText, styles?.linkColorStyle]}>
                    {item?.link}
                  </Text>
                </TouchableOpacity>
              ) : null}
              {item?.image ? (
                <Image
                  style={styles?.imageStyle}
                  resizeMode={'contain'}
                  source={item?.image}
                />
              ) : null}
              {item?.subDescription ? (
                <Text style={[styles.toolTipText, styles.descriptionText]}>
                  {item?.subDescription}.
                </Text>
              ) : null}
            </View>
          )
        }>
        <View style={[styles.infoWrapper, infoStyle]}>
          <Info
            color={iconColor ? iconColor : Colors.white}
            width={responsiveWidth(size ? size : 5)}
            height={responsiveHeight(size ? size : 3)}
          />
        </View>
      </Tooltip>
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'flex-end',
  },
  containerApr: {
    width: responsiveWidth(7),
  },
  listingDetailWrapper: {
    width: responsiveWidth(50),
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  ListingDetailtext: {
    color: Colors.white,
    fontSize: responsiveFontSize(1.8),
  },
  toolTipContainerColor: {
    backgroundColor: Colors.searchBarPlaceholder,
    ...BORDERRADIUSNew,
    padding: 0,
  },
  imageStyle: {
    height: responsiveHeight(25),
    marginTop: responsiveHeight(5),
    alignSelf: 'center',
  },
  toolTipContainer: {
    padding: responsiveFontSize(2),
  },
  infoWrapper: {},
  linkColorStyle: {
    color: Colors?.NewPrimaryColor,
  },
  toolTipHeaderText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
    lineHeight: responsiveFontSize(3),
  },
  toolTipTextWithPadding: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    paddingTop: responsiveFontSize(2),
    lineHeight: responsiveFontSize(2.5),
  },
  toolTipText: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    lineHeight: responsiveFontSize(2.5),
  },
  descriptionText: {
    marginTop: responsiveHeight(2),
  },
});

const MemodFuncComponent = React.memo(ToolTipComponent);
export default MemodFuncComponent;
