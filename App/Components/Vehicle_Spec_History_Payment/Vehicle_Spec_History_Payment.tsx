import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  TabBar,
  VehicleHistory,
  VehiclePayment,
  VehicleSpecifications,
} from '../../Components';
import {Colors} from '../../Themes';

interface Props {
  item?: any;
  Tabs?: Number;
  city?: any;
  showListingNumber?: boolean;
}

const Vehicle_Spec_History_Payment = ({
  item,
  Tabs,
  city,
  showListingNumber,
}) => {
  const [selected, setSelected] = useState('Specs');
  const tablist = ['Specs', 'History', 'Payment'];

  const onTabPress = (value) => {
    setSelected(value);
  };

  return (
    <View style={styles.tab}>
      <TabBar
        tabList={tablist}
        onTabPress={onTabPress}
        width={Tabs === 1 ? 100 : Tabs === 2 ? 50 : 33.3}
      />

      {selected === 'Specs' ? (
        <View style={styles.specsContainer}>
          <VehicleSpecifications
            flatlistType={'Two'}
            showListingNumber={showListingNumber}
            vehicleDetails={item}
            city={city}
          />
        </View>
      ) : selected === 'History' ? (
        <View style={styles.MaintainHistView}>
          <VehicleHistory item={item} />
        </View>
      ) : (
        <View style={styles.mainViewOfEdit}>
          <VehiclePayment item={item} Tabs={Tabs} />
        </View>
      )}
    </View>
  );
};
Vehicle_Spec_History_Payment.defaultProps = {
  type: 1,
};
export default Vehicle_Spec_History_Payment;
const styles = StyleSheet.create({
  // tab: {backgroundColor: Colors.optionsView},

  mainViewOfEdit: {
    // backgroundColor: Colors?.optionsView,
    width: '95%',
  },
  specsContainer: {
    // alignContent: 'center',
    // backgroundColor: 'blue',
    paddingVertical: responsiveFontSize(1),
    width: '95%',
    alignSelf: 'center',
  },
  MaintainHistView: {
    marginVertical: responsiveHeight(2),
    // backgroundColor: Colors.optionsView,
    height: responsiveHeight(47),
  },
});
