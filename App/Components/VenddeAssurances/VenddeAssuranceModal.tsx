import React, {useEffect} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image as RNImage,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Image, MiddleText} from '..';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts, Images} from '../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../Themes/Helpers';

interface Props {
  type: any;
  data: any;
}

const ExampleListItem = (item, index) => {
  return (
    <View style={styles.exampleListItem}>
      <Text
        style={[
          styles.exampleListItemText1,
          item?.color ? {color: item?.color} : null,
        ]}>
        {item?.title}
      </Text>
      <Text style={styles.exampleListItemText2}>{item?.description}</Text>
    </View>
  );
};

const VenddeAssuranceModal: React.FC<Props> = ({type, data}) => {
  return (
    <ScrollView style={styles.container}>
      <MiddleText
        style={styles.paddingHorizontal}
        text={data?.details?.title}
        isBold
        size={2.5}
      />

      <Image style={styles.image} source={data?.details?.image} />

      <MiddleText
        style={styles.detailDescription}
        text={data?.details?.description}
        size={1.9}
        textTransform={'none'}
      />

      {data?.detailImage ? (
        <View style={styles.examplesView}>
          <MiddleText
            style={styles.detailsTitle}
            text={'Example'}
            size={2}
            isBold
            textTransform={'none'}
          />

          {data?.example?.map(ExampleListItem)}

          <Image
            resizeMode="stretch"
            style={styles.detailsImage}
            source={data?.detailImage}
          />
        </View>
      ) : null}
    </ScrollView>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#323036',
    width: responsiveWidth(100),
  },
  paddingHorizontal: {
    paddingHorizontal: '5%',
    marginTop: 0,
    paddingTop: 0,
    textTransform: 'none',
  },
  image: {
    height: responsiveHeight(28),
    width: '100%',
    marginTop: '12%',
  },

  detailDescription: {
    fontFamily: Fonts.light,
    paddingTop: '7%',
    textAlign: 'left',
    paddingHorizontal: '5%',
    marginTop: '3%',
    lineHeight: responsiveFontSize(2.8),
  },
  examplesView: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    margin: '5%',
    padding: '5%',
    paddingTop: 0,
    ...BORDERRADIUSNew,
  },

  detailsTitle: {
    marginVertical: '8%',
  },

  exampleListItem: {
    backgroundColor: 'rgba(128, 128, 128, 0.1)',
    marginBottom: '3%',
    paddingVertical: '2%',
    paddingHorizontal: '3%',

    ...BORDERRADIUS,
  },
  exampleListItemText1: {
    color: Colors?.darkText,
    fontFamily: Fonts.bold,
    marginVertical: '2%',
    fontSize: FONT_SIZE.large,
  },
  exampleListItemText2: {
    color: Colors?.darkText,
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.medium,
  },
  detailsImage: {
    height: responsiveHeight(50),
    marginTop: '5%',
    marginBottom: '5%',
    backgroundColor: Colors?.transparent,
  },
});

export default VenddeAssuranceModal;
