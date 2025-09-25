import React, {useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch} from 'react-redux';
import {CarfaxReportModal, MiddleText, VenddeAssurancesList} from '..';
import {VehicleActions} from '../../Constants/ActionNames';
import {MAINCARDBORDERRADIUS} from '../../Themes/Helpers';
import {catchError} from '../../Utilities';
import AssurancesRBSheet from '../VenddeAssurances/AssuranceRBsheet/AssuranceRBsheet';

interface Props {
  vin?: string;
}

const Assurances: React.FC<Props> = ({vin}) => {
  const [selectedData, setselectedData] = useState('');
  const dispatch = useDispatch();
  const [reportModal, setReportModal] = useState(false);
  const rbSheet = useRef(null);
  const onItemPressed = (item) => {
    if (item?.isCarFax) {
      onPressViewCarfax();

      return;
    }

    setselectedData(item);
    rbSheet.current.open();
  };

  const onPressViewCarfax = () => {
    if (__DEV__) {
      catchError('remove dev check');
    } else {
      vin
        ? dispatch(VehicleActions.getCarFaxReportRequest(vin, setReportModal))
        : null;
    }
  };

  return (
    <View style={styles.container}>
      <MiddleText style={styles.title} isBold size={2.5} text={'Assurances'} />
      <VenddeAssurancesList onItemPressed={onItemPressed} />

      <AssurancesRBSheet ref={rbSheet} data={selectedData} />
      <CarfaxReportModal
        //TODO: open modal through ref not state it is causing rerender
        setReportModal={setReportModal}
        reportModal={reportModal}
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: responsiveWidth(95),
    alignSelf: 'center',
    ...MAINCARDBORDERRADIUS,
    marginTop: responsiveHeight(2),
    backgroundColor: 'rgba(239, 239, 239, 0.05)',
    alignItems: 'center',
    paddingBottom: responsiveHeight(2.5),
  },
  title: {
    marginVertical: responsiveHeight(5),
  },
});

export default Assurances;
