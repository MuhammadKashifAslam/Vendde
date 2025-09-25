import React from 'react';
import {ScrollView, View} from 'react-native';
import {Vehicle_Spec_History_Payment} from '../../Components';
import {Listing} from '../../Containers/MyCars/Listing';

export interface Props {
  item?: any;
  type?: any;
  city?: any;
}
const CarDescription: React.FC<Props> = ({item, type, city}) => {
  return (
    <View>
      <Listing
        item={item?.garageItem}
        listingVenddor={item?.listedVehicle?.listedByUser}
        type={type}
        inProcessVenndor={item?.assignedUser}
      />
      <Vehicle_Spec_History_Payment
        Tabs={2}
        item={item?.garageItem}
        city={city}
      />
    </View>
  );
};

const MemodFuncComponent = React.memo(CarDescription);
export default MemodFuncComponent;
