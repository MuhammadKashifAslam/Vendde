import React, {useEffect, useState} from 'react';
import {
  FlatList,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {BodyTypeRow} from '..';
import {
  CarEngine,
  CarPaint,
  DriveType,
  Gas,
  LocationSpecifaction,
  NumberPlate,
  Seat,
  Transmission,
  Vin,
} from '../../Images/SVGIcons/SvgIcons';
import {IvehicleData} from '../../Models/IvehicleData';
import {Colors} from '../../Themes';
export interface Props {
  vehicleDetails?: IvehicleData;
  flatlistType?: any;
  labelColor?: string;
  iconColor?: string;
  style?: StyleProp<ViewStyle>;
  itemStyle?: StyleProp<ViewStyle>;
  city?: any;
  showListingNumber?: boolean;
  showVin?: boolean;
  from?: string;
}

const VehicleSpecifications: React.FC<Props> = ({
  vehicleDetails,
  city,
  type,
  style,
  from,
  showListingNumber,
  showVin,
  itemStyle,
}) => {
  const [detailsList, setdetailsList] = useState([
    {
      name:
        (vehicleDetails?.displacement
          ? vehicleDetails?.displacement + 'L '
          : '') +
        (vehicleDetails?.cylinders ? vehicleDetails?.cylinders + 'CYL' : ''),
      image: CarEngine,
      title: 'Displacement',
    },

    {
      name: vehicleDetails?.fuelType
        ? vehicleDetails?.fuelType?.replace(/\r\n/gi, '')
        : '',
      image: Gas,
      title: 'Fuel Type',
    },

    {
      name: vehicleDetails?.exteriorColor ? vehicleDetails?.exteriorColor : '',
      image: CarPaint,
      title: 'Exterior Colour',
    },

    {
      name: vehicleDetails?.transmissionType
        ? vehicleDetails?.transmissionType
        : '',
      image: Transmission,
      title: 'Transmission',
    },

    {
      name: vehicleDetails?.interiorColor ? vehicleDetails?.interiorColor : '',
      image: Seat,
      title: 'Interior Colour',
    },

    {
      name: vehicleDetails?.driveType ? vehicleDetails?.driveType : '',
      image: DriveType,
      title: 'Drivetrain',
    },

    // {
    //   name: vehicleDetails?.listingId ? vehicleDetails?.listingId : 'N/A',
    //   image: NumberPlate,
    //   title: 'Stock Number',
    // },

    {
      name: vehicleDetails?.province
        ? vehicleDetails?.province
        : // vehicleDetails?.userAddress
          // ? vehicleDetails?.userAddress
          // :
          city || 'N/A',
      image: LocationSpecifaction,
      title: 'City',
    },
  ]);
  const keyExtractor = (item, index) => index.toString();
  const renderTrainItemForTwo = ({item}: any) => {
    return (
      <BodyTypeRow
        style={[itemStyle]}
        from={from}
        radioButton
        item={item}
        type={'Specification'}
        flatlistType={'Two'}
      />
    );
  };
  const renderRowItem = ({item}: any) => {
    return (
      <View style={[styles?.renderItemView, itemStyle]}>
        <Text style={styles.text}>{item.title}</Text>
        <Text style={styles.text}>{item.name}</Text>
      </View>
    );
  };

  useEffect(() => {
    let list = [
      {
        name:
          (vehicleDetails?.displacement
            ? vehicleDetails?.displacement + 'L '
            : '') +
          (vehicleDetails?.cylinders ? vehicleDetails?.cylinders + 'CYL' : ''),
        image: CarEngine,
        title: 'Displacement',
      },

      {
        name: vehicleDetails?.fuelType
          ? vehicleDetails?.fuelType?.replace(/\r\n/gi, '')
          : '',
        image: Gas,
        title: 'Fuel Type',
      },

      {
        name: vehicleDetails?.exteriorColor
          ? vehicleDetails?.exteriorColor
          : '',
        image: CarPaint,
        title: 'Exterior Colour',
      },

      {
        name: vehicleDetails?.transmissionType
          ? vehicleDetails?.transmissionType
          : '',
        image: Transmission,
        title: 'Transmission',
      },

      {
        name: vehicleDetails?.interiorColor
          ? vehicleDetails?.interiorColor
          : '',
        image: Seat,
        title: 'Interior Colour',
      },

      {
        name: vehicleDetails?.driveType ? vehicleDetails?.driveType : '',
        image: DriveType,
        title: 'Drivetrain',
      },

      // {
      //   name: vehicleDetails?.plateNo ? vehicleDetails?.plateNo : 'N/A',
      //   image: NumberPlate,
      //   title: 'Stock Number',
      // },

      {
        name: vehicleDetails?.province
          ? vehicleDetails?.province
          : vehicleDetails?.userAddress
          ? vehicleDetails?.userAddress
          : city || 'N/A',
        image: LocationSpecifaction,
        title: 'City',
      },
    ];

    if (showVin) {
      let vinNumber = {
        name: vehicleDetails?.vin ? vehicleDetails?.vin?.toUpperCase() : 'N/A',
        image: Vin,
        capitalize: true,
        title: 'VIN',
      };

      list.push(vinNumber);
    }

    if (showListingNumber) {
      if (vehicleDetails?.listingId) {
        let listingId;
        listingId = {
          name: vehicleDetails?.listingId ? vehicleDetails?.listingId : 'N/A',
          image: NumberPlate,
          title: 'Listing Id',
        };
        list.push(listingId);
      }
    }

    if (__DEV__) {
      let garageId = {
        name: vehicleDetails?.garageId
          ? vehicleDetails?.garageId + ' GarageId (only in dev)'
          : 'N/A',
        image: NumberPlate,

        title: 'GarageId (only in dev)',
      };

      let funnelId = {
        name: vehicleDetails?.orderFunnel
          ? vehicleDetails?.orderFunnel?.id ||
            vehicleDetails?.orderFunnel?.orderFunnelId +
              ' Order Funnel Id (only in dev)'
          : 'N/A',
        image: NumberPlate,

        title: 'FunnelId (only in dev)',
      };

      let addedById = {
        name: vehicleDetails?.addedById + ' AddedById (only in dev)',
        image: NumberPlate,
        title: 'AddedById (only in dev)',
      };
      list.push(garageId);
      list.push(funnelId);
      list.push(addedById);
    }

    setdetailsList(list);
  }, [vehicleDetails]);

  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      data={detailsList}
      style={[type ? styles.flatlist : styles.flatListType2, style]}
      {...(type || from
        ? null
        : {columnWrapperStyle: styles.columnWrapperStyle})}
      {...(from !== 'Marketplace' ? {numColumns: type ? 1 : 3} : null)}
      {...(from === 'Marketplace' ? {horizontal: true} : null)}
      keyExtractor={keyExtractor}
      renderItem={type ? renderRowItem : renderTrainItemForTwo}
    />
  );
};

VehicleSpecifications.defaultProps = {
  showVin: true,
};

const styles = StyleSheet.create({
  flatlist: {
    padding: responsiveWidth(5),
  },
  flatListType2: {},
  text: {
    width: responsiveWidth(40),
    color: Colors.white,
    fontSize: responsiveHeight(1),
    marginTop: responsiveHeight(1),
  },
  columnWrapperStyle: {
    flex: 1,
  },
  renderItemView: {
    flexDirection: 'row',
  },
});

const MemodFuncComponent = React.memo(VehicleSpecifications);
export default MemodFuncComponent;
