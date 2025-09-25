import React, {ReactElement} from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenWidth,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {MiddleText} from '..';
import {Colors} from '../../Themes';
import {ArrowButton} from '../../Components';

export interface Props {
  loaderComponent?: ReactElement;
  loading?: boolean;
  haveNoMoreData?: boolean;
  text?: string;
  lessItemThanPageSize?: boolean;
  dataSize?: Number;
}

const FooterComponent: React.FC<Props> = ({
  loaderComponent,
  loading,
  haveNoMoreData,
  text,
  lessItemThanPageSize,
  dataSize,
}) => {
  return (
    <View style={styles.container}>
      {loading ? loaderComponent : null}
      {haveNoMoreData && lessItemThanPageSize && dataSize ? (
        <MiddleText
          style={styles.textColor}
          text={text || ' '}
          textTransform={'capitalize'}
          size={2.5}
        />
      ) : null}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  textColor: {
    color: Colors.lightText,
  },
});

export default FooterComponent;
