import React, {useCallback, useEffect, useState} from 'react';
// eslint-disable-next-line
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

import {AddVehicleCheckBoxList, MiddleText, SeeMore} from '..';
import {FONT_SIZE} from '../../Constants';
// eslint-disable-next-line
import {IvehicleData} from '../../Models/IvehicleData';
import {Colors, Fonts} from '../../Themes';

export interface Props {
  withShowMore?: boolean;

  containerStyle?: StyleProp<ViewStyle>;
  titleSize?: string;
  vehicle?: IvehicleData;
  withVehicleStory?: boolean;
}

const ShowFeatures: React.FC<Props> = ({
  containerStyle,
  withShowMore,
  vehicle,
  withVehicleStory,
  titleSize,
}) => {
  const [showMore, setshowMore] = useState(!withShowMore);
  const [features, setfeatures] = useState([]);

  useEffect(() => {
    if (vehicle) {
      let savedFeatures = `${vehicle?.tech},${vehicle?.safety},${vehicle?.comfort},${vehicle?.entertainment},${vehicle?.utility}`;

      firstTimeSelectFeatures(savedFeatures);
    }
  }, [vehicle]);

  const firstTimeSelectFeatures = (selectedOnes: any) => {
    if (selectedOnes) {
      let optionsList = selectedOnes?.split(',');
      let name = '';

      optionsList = optionsList?.map((item: any, index: any) => {
        name = item?.replace(/\r\n/gi, '')?.replace(/^\s+|\s+$/g, '');

        if (name && name?.toLocaleLowerCase() !== 'null') {
          item = {
            id: index,
            name: name,
            checked: true,
          };
        }
        return item;
      });

      optionsList = optionsList?.filter((item: any) => {
        return item?.name;
      });

      setfeatures(optionsList);
    }
  };
  const onShowMorePress = useCallback(() => {
    setshowMore((p) => !p);
  }, []);

  const carBio = () => {
    return (
      <View style={styles.carBioContainer}>
        <MiddleText style={styles.carBioTitle} left text="Car Bio" isBold />
        <MiddleText
          style={styles.carBioDescription}
          text={vehicle?.vehicleStory}
        />
      </View>
    );
  };

  return features?.length > 0 ||
    vehicle?.vehicleStory?.replace(/^\s+|\s+$/g, '') ? (
    <View style={[styles.container, containerStyle]}>
      {showMore ? (
        <>
          <AddVehicleCheckBoxList
            usedIn={'ShowFeatures'}
            titlePosition={'Left'}
            style={styles.featuresContainer}
            list={features}
            titleSize={titleSize}
            title={withShowMore ? null : 'Features'}
          />
          {withVehicleStory && vehicle?.vehicleStory ? carBio() : null}
        </>
      ) : null}

      {withShowMore ? (
        <SeeMore style={styles.seeMoreButton} onPress={onShowMorePress} />
      ) : null}
    </View>
  ) : (
    <View style={styles.emptyContainer} />
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  emptyContainer: {
    marginBottom: '5%',
    flex: 1,
  },
  featuresContainer: {
    // marginTop: responsiveHeight(8),
    marginTop: responsiveHeight(5),
    width: responsiveWidth(90),
    alignSelf: 'center',
  },
  seeMoreButton: {
    marginTop: responsiveHeight(5),
    marginBottom: responsiveHeight(2),
  },
  textStyle: {
    color: Colors.white,
    marginHorizontal: '9%',
    marginVertical: '2%',
    textTransform: 'lowercase',
    fontSize: 14,
    lineHeight: 25,
  },

  carBioContainer: {
    width: '100%',
    alignSelf: 'center',
    marginTop: responsiveHeight(5),
  },
  carBioTitle: {
    fontSize: FONT_SIZE.x3Large,
    marginVertical: responsiveHeight(-1),
  },
  carBioDescription: {
    textAlign: 'left',
    lineHeight: FONT_SIZE.x3Large,
    fontSize: FONT_SIZE?.large,
    fontFamily: Fonts.light,
    textTransform: 'none',
  },
});

export default ShowFeatures;
