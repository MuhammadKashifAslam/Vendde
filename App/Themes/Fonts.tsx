import {Platform} from 'react-native';

const type = {
  base: 'Avenir-Book',
  bold: 'Avenir-Black',
  emphasis: 'HelveticaNeue-Italic',

  HelveticaNeueBold: 'HelveticaNeue-Bold',
  HelveticaNeueLight: 'HelveticaNeue-Light',
  HelveticaNeueRegular:
    Platform.OS === 'ios' ? 'Helvetica Neue' : 'HelveticaNeue-Regular',

  overpassBold: 'Overpass-Bold',
  overpassLight: 'Overpass-Light',
  overpassRegular: 'Overpass-Regular',
};

const size = {
  h1: 38,
  h2: 34,
  h3: 30,
  h4: 26,
  h5: 20,
  h6: 19,
  h7: 18,
  input: 18,
  regular: 17,
  medium: 14,
  small: 12,
  tiny: 8.5,
};

const style = {
  h1: {
    fontFamily: type.base,
    fontSize: size.h1,
  },
  h2: {
    fontSize: size.h2,
  },
  h3: {
    fontFamily: type.emphasis,
    fontSize: size.h3,
  },
  h4: {
    fontFamily: type.base,
    fontSize: size.h4,
  },
  h5: {
    fontFamily: type.base,
    fontSize: size.h5,
  },
  h6: {
    fontFamily: type.emphasis,
    fontSize: size.h6,
  },
  normal: {
    fontFamily: type.base,
    fontSize: size.regular,
  },
  description: {
    fontFamily: type.base,
    fontSize: size.medium,
  },
};

const bold = type.HelveticaNeueBold;
const light = type.HelveticaNeueLight;
const regular = type.HelveticaNeueRegular;

export default {
  type,
  size,
  style,
  bold,
  light,
  regular,
};
