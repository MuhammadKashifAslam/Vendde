import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Barcode, IDScan} from './Scanners';

export interface Props {
  type?: 'IDScanner' | 'VinScanner';
  capturedValue(value: any): void;
  allowScan?: boolean;
}

const Scandit: React.FC<Props> = ({type, capturedValue, allowScan}) => {
  return (
    <View style={styles.container}>
      {type === 'VinScanner' ? (
        <Barcode allowScan={allowScan} capturedValue={capturedValue} />
      ) : (
        <IDScan capturedValue={capturedValue} />
      )}
    </View>
  );
};

Scandit.defaultProps = {
  type: 'VinScanner',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
});

export default Scandit;
