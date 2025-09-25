import React, {useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
// import Pdf from 'react-native-pdf';
// import PDFView from 'react-native-view-pdf';

import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
// eslint-disable-next-line
import {IState} from '../../Models';
import {Header, Loader} from '../';

import {Colors} from '../../Themes';
interface Props {
  closeModal?(): void;
}

const ShowPDF: React.FC<Props> = ({closeModal}) => {
  const pdfCode = useSelector((state: IState) => state?.funnel?.getPDF);
  let source: any = {
    uri: pdfCode?.code,
  };
  useEffect(() => {
    source = {
      uri: pdfCode?.code,
    };
  }, [pdfCode]);
  return (
    <View style={styles.container}>
      <Header style={styles.headerStyle} onBackPress={closeModal} translucent />
      {pdfCode?.loading ? (
        <Loader loading={true} />
      ) : (null
      //   <PDFView
      //     fadeInDuration={250.0}
      //     style={styles.pdf}
      //     resource={source.uri}
      //     resourceType={'base64'}
      //     onLoad={() => {}}
      //     onError={() => {}}
      //   />
      // 
      )}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pdf: {
    flex: 1,
    width: responsiveWidth(100),
    height: responsiveHeight(100),
    backgroundColor: '#eee',
  },
  headerStyle: {backgroundColor: Colors.primary},
});

export default ShowPDF;
