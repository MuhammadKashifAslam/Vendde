import React, {useEffect, useRef, useState} from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {cloneDeep} from '../../Utilities';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AddVehiclePicker,
  Button,
  ColorPlette,
  GradientButton,
  Header,
  Loader,
  ToggleButton,
} from '../../Components';
import {
  FONT_SIZE,
  ICON_SIZE,
  IOS,
  Toast_Types,
  UserRole,
} from '../../Constants';
import {UserActions, VehicleActions} from '../../Constants/ActionNames';
import {CloseEye, Eye} from '../../Images/SVGIcons/SvgIcons';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts, Images} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {
  catchError,
  getCommaSeparatedValue,
  isEmptyObject,
  PICKER_TITLES,
} from '../../Utilities';
import {vehiclesMetaData} from '../../Utilities/vehicles metadata';
import {
  Body,
  Features,
  List,
  MakeAndModal,
  Milage,
  Price,
  Year,
} from './FiltersComponents';
import SelectedFilterSlider from './SelectedFilterSlider/SelectedFilterSlider';

const ListingsFilters = ({
  closeModal,
  onApplyFilter,
  marketPlaceFilters,
  setselectedListingFilters,
  navigation,
}) => {
  const dispatch = useDispatch();

  const addAlertsRequest = useSelector(
    (state: IState) => state.user.addAlertsRequest
  );
  const user = useSelector((state: IState) => state.user.user);

  const filtersPayLoad = useSelector(
    (state: IState) => state.vehicle.filtersPayLoad
  );
  const vehicleMetaData = useSelector(
    (state: IState) => state.vehicle.vehicleMetaData
  );
  const monthlyPayment = useSelector(
    (state: IState) => state.vehicle.vehicleMetaData?.vehicleMaxMonthlyPayment
  );
  const minMaxYear = useSelector(
    (state: IState) => state.vehicle.vehicleMetaData?.minMaxYear
  );
  const minMaxPrice = useSelector(
    (state: IState) => state.vehicle.vehicleMetaData?.minMaxPrice
  );

  const minMaxMilage = useSelector(
    (state: IState) => state.vehicle.vehicleMetaData?.minMaxMilage
  );

  const firstTime = useRef(true);
  const [selectedFilters, setselectedFilters] = useState([]);
  const [memberId, setMemberId] = useState([]);
  const [reload, setReload] = useState(false);
  const [defaultValue, setDefaultValue] = useState('');
  const [monthlyPayments, setMonthlyPayments] = useState(0);
  const [defaultValue2, setDefaultValue2] = useState('');
  const [yearFirstValue, setYearFirstValue] = useState('');
  const [milageFirst, setMilageFirst] = useState('');
  const [milageSecond, setMilageSecond] = useState('');
  const [yearSecondValue, setYearSecondValue] = useState('');
  const [interiorColors, setinteriorColors] = useState([]);

  const [exteriorColors, setexteriorColors] = useState([]);
  const [SelectedLength, setSelectedLength] = useState(0);
  const [bodyType, setbodyType] = useState([]);
  const [cylinder, setcylinder] = useState([]);

  const [transmission, settransmission] = useState([]);

  const [driveType, setdriveType] = useState([]);

  const [comfort, setcomfort] = useState([
    {
      name: 'Cooled Seats',
      checked: false,
    },
    {
      name: 'Heated Seats',
      checked: false,
    },
    {
      name: 'Leather Interior',
      checked: false,
    },
    {
      name: 'Sunroof',
      checked: false,
    },
  ]);

  const [tech, settech] = useState([
    {
      name: 'Heads Up Display',
      checked: false,
    },
    {
      name: 'Keyless Ignition',
      checked: false,
    },
    {
      name: 'Power Driver Seat',
      checked: false,
    },
    {
      name: 'Power Passenger Seat',
      checked: false,
    },
  ]);

  const [safety, setsafety] = useState([
    {
      name: 'Blind Spot Sensor',
      checked: false,
    },
    {
      name: 'Lane Departure Warning',
      checked: false,
    },
    {
      name: 'Park Assist',
      checked: false,
    },
    {
      name: 'Rear View Camera',
      checked: false,
    },
  ]);

  const [entertainment, setentertainment] = useState([
    {
      name: 'DVD Video',
      checked: false,
    },
    {
      name: 'Premium Sound',
      checked: false,
    },
    {
      name: 'Satellite Radio',
      checked: false,
    },
  ]);

  const [utility, setutility] = useState([
    {
      name: 'GPS Navigation',
      checked: false,
    },
    {
      name: 'Third Row Seating',
      checked: false,
    },
    {
      name: 'Tow Hitch',
      checked: false,
    },
  ]);

  const [fuelType, setfuelType] = useState([]);

  const [makeAndModalList, setmakeAndModalList] = useState([]);
  const [updatedList, setUpdatetList] = useState([]);
  const [model, setModel] = useState([]);
  const [openAllPicker, setopenAllPicker] = useState(false);
  const filterSelected = useRef(false);
  useEffect(() => {
    if (isEmptyObject(vehicleMetaData)) {
      dispatch(VehicleActions.getVehicleMetaDataRequest());
    }

    settransmission(cloneDeep(vehicleMetaData?.vehicleTransmissions));
    setdriveType(cloneDeep(vehicleMetaData?.vehicleDriveTypes));
    setcylinder(cloneDeep(vehicleMetaData?.vehicleCylinders));
    setfuelType(cloneDeep(vehicleMetaData?.vehicleFuelTypes));

    setcomfort(cloneDeep(vehicleMetaData?.vehicleComforts));
    settech(cloneDeep(vehicleMetaData?.vehicleTechs));
    setsafety(cloneDeep(vehicleMetaData?.vehicleSafety));
    setentertainment(cloneDeep(vehicleMetaData?.vehicleEntertainments));
    setutility(cloneDeep(vehicleMetaData?.vehicleUtilitys));

    let data = vehicleMetaData?.vehicleMakes
      ? vehicleMetaData?.vehicleMakes
      : vehiclesMetaData?.vehicleMakes;

    let newList = cloneDeep(data);
    newList = newList.map((item) => {
      item.models = item.models.map((modelItem) => {
        delete modelItem.trims;
        modelItem.checked = false;

        return modelItem;
      });

      return item;
    });
    setmakeAndModalList(newList);
    setUpdatetList(newList);
    setReload((p) => !p);

    setbodyType(cloneDeep(vehicleMetaData?.vehicleBodyTypes));
    setexteriorColors(cloneDeep(vehicleMetaData?.vehicleColors));
    setinteriorColors(cloneDeep(vehicleMetaData?.vehicleColors));
  }, [vehicleMetaData]);

  const onColorPressed = (type, value) => {
    const colorList = type === 'ext' ? exteriorColors : interiorColors;

    const newArr = colorList.map((item) => {
      if (item?.id === value?.id) {
        item.checked = !item?.checked;
      }
      return item;
    });

    if (type === 'ext') {
      !value.checked
        ? onRemove(PICKER_TITLES.ExteriorCOLOUR, value)
        : changeSelectedFilters(PICKER_TITLES.ExteriorCOLOUR, value, true);
      setexteriorColors([...newArr]);
    } else {
      !value.checked
        ? onRemove(PICKER_TITLES.InteriorCOLOUR, value)
        : changeSelectedFilters(PICKER_TITLES.InteriorCOLOUR, value, true);

      setinteriorColors([...newArr]);
    }
  };

  const keyExtractor = (item, index) => index.toString();

  const findList = (data) => {
    let list;
    let setList;
    let alsoMatchValue = false;

    if (data?.title === PICKER_TITLES.CYLINDER) {
      list = cylinder;
      setList = setcylinder;
    } else if (data?.title === PICKER_TITLES.TRANSMISSIONS) {
      list = transmission;
      setList = settransmission;
    } else if (data?.title === PICKER_TITLES.DRIVETYPES) {
      list = driveType;
      setList = setdriveType;
    } else if (data?.title === PICKER_TITLES.InteriorCOLOUR) {
      list = interiorColors;
      setList = setinteriorColors;
    } else if (data?.title === PICKER_TITLES.ExteriorCOLOUR) {
      list = exteriorColors;
      setList = setexteriorColors;
    } else if (data?.title === PICKER_TITLES.FUEL) {
      list = fuelType;
      setList = setfuelType;
    } else if (data?.title === PICKER_TITLES.BODY) {
      list = bodyType;
      setList = setbodyType;
      alsoMatchValue = true;
    } else if (data?.title === PICKER_TITLES.MAKE) {
      alsoMatchValue = true;
      list = makeAndModalList;
      setList = setmakeAndModalList;
    } else if (data?.title === PICKER_TITLES.MODEL) {
      alsoMatchValue = true;
      list = makeAndModalList;
      setList = setmakeAndModalList;
    } else if (data?.title === PICKER_TITLES.COMFORT) {
      list = comfort;
      setList = setcomfort;
    } else if (data?.title === PICKER_TITLES.TECH) {
      list = tech;
      setList = settech;
    } else if (data?.title === PICKER_TITLES.SAFETY) {
      list = safety;
      setList = setsafety;
    } else if (data?.title === PICKER_TITLES.ENTERTAINMENT) {
      list = entertainment;
      setList = setentertainment;
    } else if (data?.title === PICKER_TITLES.UTILITY) {
      list = utility;
      setList = setutility;
    }

    return {
      list,
      setList,
      alsoMatchValue,
    };
  };

  const findAndUpdateList = (data, clearAll) => {
    let found = findList(data);
    let list = found?.list;
    let setList = found?.setList;
    let alsoMatchValue = found?.alsoMatchValue;
    if (list) {
      const newArr = list.map((item) => {
        if (alsoMatchValue) {
          if (item?.models) {
            const newSubList = [...(item?.data || item?.models)].map(
              (item2) => {
                if (item2?.name === data?.item?.name) {
                  item2.checked = false;
                }

                return item2;
              }
            );
            item.data = newSubList;
          } else {
            if (item?.id === data?.item?.id) {
              item.checked = false;
            }
          }
        } else {
          if (clearAll) {
            if (item?.name === data?.item?.name) {
              item.checked = false;
            }
          } else {
            if (item?.name === data?.item?.name) {
              item.checked = false;
            }
          }
        }

        return item;
      });

      setList([...newArr]);
    }
  };
  const renderselectedFiltersItem = ({item: data, index: dataIndex}: any) => {
    const onselectedFiltersPress = () => {
      if (data?.title === PICKER_TITLES?.Price) {
        setDefaultValue(0);
        setDefaultValue2(0);
      }
      if (data?.title === PICKER_TITLES?.MonthlyPayment) {
        setMonthlyPayments(0);
      }
      if (data?.title === PICKER_TITLES?.Year) {
        setYearFirstValue(0);
        setYearSecondValue(0);
      }
      if (data?.title === PICKER_TITLES?.MILEAGE) {
        setMilageFirst(0);
        setMilageSecond(0);
      }
      findAndUpdateList(data, false);

      const filteredList = selectedFilters.filter((item, index) => {
        return index !== dataIndex;
      });

      setselectedFilters(filteredList);
    };

    return (
      <Button
        onPress={onselectedFiltersPress}
        style={styles.selectedFilterbutton}
        title={data?.item?.name}
        type={'rowButton'}
        titleStyle={styles.selectedFilterbuttonText}
        iconStyle={styles.filterButtonCloseIconStyle}
        icon={Images.close}
        iconSize={responsiveFontSize(1)}
      />
    );
  };

  const changeSelectedFilters = (title, value, alsoMatchValue = false) => {
    //alsoMatch will decide to check nestedList or not like body
    filterSelected.current = true;
    let newValue = {
      title: title,
      item: value,
    };

    let valueChanged = false;

    const newArr = selectedFilters.map((item) => {
      if (alsoMatchValue) {
        if (item?.title === title) {
          if (item?.item?.name === value?.name) {
            valueChanged = true;
          }
        }
      } else {
        if (item?.title === title) {
          item.item = value;
          valueChanged = true;
        }
      }

      return item;
    });

    if (valueChanged) {
      setselectedFilters([...newArr]);
    } else {
      setselectedFilters([...selectedFilters, newValue]);
    }
  };

  const onRemove = (title, value) => {
    const newArr = selectedFilters.filter((item) => {
      if (item?.title === title) {
        if (item?.item?.name === value?.name) {
          setSelectedLength(SelectedLength + 1);
          return false;
        }
      }
      return true;
    });
    setselectedFilters([...newArr]);
  };

  const onAllModelsSelected = (list) => {
    let filterList = selectedFilters;
    list.forEach((item) => {
      let found = filterList.find((val) => {
        if (val?.title === item?.title) {
          if (val?.item?.name === item?.item?.name) {
            return true;
          }
        }
      });

      if (!found) {
        filterList.push(item);
      }
    });
    setselectedFilters([...filterList]);
  };

  const onApply = () => {
    onApplyFilter(selectedFilters);
    let applyThisFilter = makeSelectedFilterObject(cloneDeep(filtersPayLoad));
    dispatch(VehicleActions.getMarketPlaceListingRequest(applyThisFilter));
    dispatch(VehicleActions.applyFilters(applyThisFilter));
    closeModal();
  };

  const makeSelectedFilterObject = (applyThisFilter) => {
    selectedFilters.forEach((item) => {
      if (item?.title === PICKER_TITLES.BODY) {
        if (!applyThisFilter?.filters?.bodyTypes) {
          applyThisFilter.filters.bodyTypes = [];
        }
        applyThisFilter.filters.bodyTypes.push(item.item.name);
        return;
      }

      if (item?.title === PICKER_TITLES.CYLINDER) {
        if (!applyThisFilter?.filters?.cylinders) {
          applyThisFilter.filters.cylinders = [];
        }

        applyThisFilter.filters.cylinders.push(item.item.name);
        return;
      }
      if (item?.title === PICKER_TITLES.TRANSMISSIONS) {
        if (!applyThisFilter?.filters?.transmissionType) {
          applyThisFilter.filters.transmissionType = [];
        }

        applyThisFilter.filters.transmissionType.push(item.item.name);
        return;
      }

      if (item?.title === PICKER_TITLES.DRIVETYPES) {
        if (!applyThisFilter?.filters?.driveType) {
          applyThisFilter.filters.driveType = [];
        }

        applyThisFilter.filters.driveType.push(item?.item?.name);
        return;
      }

      // if (item.title === PICKER_TITLES.InteriorCOLOUR) {
      //   applyThisFilter.filters.interiorColor.push(item.item.name);
      //   return;
      // }

      if (item?.title === PICKER_TITLES.ExteriorCOLOUR) {
        if (!applyThisFilter?.filters?.color) {
          applyThisFilter.filters.color = [];
        }

        applyThisFilter.filters.color.push(item?.item?.name);
        return;
      }

      if (item?.title === PICKER_TITLES.FUEL) {
        if (!applyThisFilter?.filters?.fuelType) {
          applyThisFilter.filters.fuelType = [];
        }

        applyThisFilter.filters.fuelType.push(item?.item?.name);

        return;
      }

      if (item?.title === PICKER_TITLES.Year) {
        let years = item?.item?.name.split('-');
        applyThisFilter.filters.minYear = years[0];
        applyThisFilter.filters.maxYear = years[1];

        return;
      }

      if (item?.title === PICKER_TITLES.MILEAGE) {
        let milage = item?.item?.name.split('-');
        applyThisFilter.filters.minMilage = milage[0];
        applyThisFilter.filters.maxMilage = milage[1];

        return;
      }

      if (item?.title === PICKER_TITLES.Price) {
        let price = item?.item?.name.split('-');
        applyThisFilter.filters.minPrice = price[0];
        applyThisFilter.filters.maxPrice = price[1];

        return;
      }
      if (item?.title === PICKER_TITLES.MonthlyPayment) {
        let monthlyPayment = item?.item?.name;
        applyThisFilter.filters.monthlyPayment = monthlyPayment;

        return;
      }
      if (item?.title === PICKER_TITLES.MAKE) {
        if (!applyThisFilter?.filters?.makes) {
          applyThisFilter.filters.makes = [];
        }
        applyThisFilter.filters.makes.push(item?.item?.name);
        return;
      }
      if (item?.title === PICKER_TITLES.MODEL) {
        if (!applyThisFilter?.filters?.models) {
          applyThisFilter.filters.models = [];
        }
        applyThisFilter.filters.models.push(item?.item?.name);
        return;
      }

      if (item?.title === PICKER_TITLES.COMFORT) {
        if (!applyThisFilter?.filters?.comfort) {
          applyThisFilter.filters.comfort = [];
        }
        applyThisFilter.filters.comfort.push(item?.item?.name);

        return;
      }

      if (item?.title === PICKER_TITLES.TECH) {
        if (!applyThisFilter?.filters?.tech) {
          applyThisFilter.filters.tech = [];
        }

        applyThisFilter.filters.tech.push(item?.item?.name);
        return;
      }

      if (item?.title === PICKER_TITLES.SAFETY) {
        if (!applyThisFilter?.filters?.safety) {
          applyThisFilter.filters.safety = [];
        }

        applyThisFilter.filters.safety.push(item?.item?.name);

        return;
      }

      if (item?.title === PICKER_TITLES.ENTERTAINMENT) {
        if (!applyThisFilter?.filters?.entertainment) {
          applyThisFilter.filters.entertainment = [];
        }
        applyThisFilter.filters.entertainment.push(item?.item?.name);

        return;
      }

      // if (item.title === LOCATION_FILTER.search) {
      //   applyThisFilter.filters.location = item.item.name;
      //   return;
      // }

      // if (item.title === LOCATION_FILTER.RADIUS) {
      //   applyThisFilter.searchFilter.radius = item.item.name;
      //   return;
      // }

      // if (item.title === LOCATION_FILTER.LIMIT_LOCATION) {
      //   if (item.item.id === 0) {
      //     applyThisFilter.searchFilter.limitToProvince = true;
      //     applyThisFilter.searchFilter.nationWide = false;
      //   } else {
      //     applyThisFilter.searchFilter.limitToProvince = false;
      //     applyThisFilter.searchFilter.nationWide = true;
      //   }

      //   return;
      // }

      if (item?.title === PICKER_TITLES.UTILITY) {
        if (!applyThisFilter?.filters?.utility) {
          applyThisFilter.filters.utility = [];
        }
        applyThisFilter.filters.utility.push(item?.item?.name);
        return;
      }

      // if (item.title === PICKER_TITLES.STAR_RATING) {
      //   applyThisFilter.searchFilter.rating = item.item.id + 1;
      //   return;
      // }
      // if (item.title === PICKER_TITLES.Language) {
      //   applyThisFilter.searchFilter.languageId.push(item.item.id + 1);
      //   return;
      // }
      // if (item.title === PICKER_TITLES.QUIZ_RESULTS) {
      //   applyThisFilter.searchFilter.quizAttempted = true;
      //   return;
      // }
    });

    return applyThisFilter;
  };

  const makeAddAlertObject = () => {
    let replaced = memberId.toString().replace(/\[.*\]/g, '');
    let payLoad = {
      type: 1,
      alertAssingedToUserIds: replaced ? replaced : user?.userId,
      // assignedById: 0,
      // userId: 193,
      // isSent: true,

      // price: null,
      // make: '',
      // model: '',
      // bodyType: 'HATCHBACK,COUPE,MINIVAN,SEDAN',
      // year: null,
      // milage: null,
      // comfort: '',
      // tech: '',
      // safety: '',
      // entertainment: '',
      // utility: '',
      // color: '',
      // fuel: '',
      // cylinder: '',
      // drive: '',
      // transmission: '',
      // type: 1,
      // language: '',
      // rating: '',
      // location: '',
      // quiz: false,
      // assignedById: 0,
      // alertAssingedToUserIds: '193, 113, 88',
      // assignedBy: null,
      // deleteAlertFor: null,
    };

    selectedFilters.forEach((item) => {
      if (item?.title === PICKER_TITLES.BODY) {
        payLoad.bodyType = makeAlertsField(payLoad?.bodyType, item?.item?.name);

        return;
      }

      if (item?.title === PICKER_TITLES.CYLINDER) {
        payLoad.cylinder = makeAlertsField(payLoad.cylinder, item?.item?.name);
        return;
      }
      if (item?.title === PICKER_TITLES.TRANSMISSIONS) {
        payLoad.transmission = makeAlertsField(
          payLoad.transmission,
          item.item.name
        );

        return;
      }

      if (item?.title === PICKER_TITLES.DRIVETYPES) {
        payLoad.drive = makeAlertsField(payLoad?.drive, item?.item?.name);

        return;
      }

      if (item?.title === PICKER_TITLES.ExteriorCOLOUR) {
        payLoad.color = makeAlertsField(payLoad.color, item?.item?.name);

        return;
      }

      if (item?.title === PICKER_TITLES.FUEL) {
        payLoad.fuel = makeAlertsField(payLoad.fuel, item?.item?.name);

        // applyThisFilter.searchFilter.fuelType.push(`\r\n${item.item.name}\r\n`);

        return;
      }

      if (item?.title === PICKER_TITLES.Year) {
        let years = item?.item?.name.split('-');
        payLoad.year = makeAlertsField(payLoad.year, `${years[0]}-${years[1]}`);

        return;
      }

      if (item.title === PICKER_TITLES.MILEAGE) {
        let milage = item?.item?.name.split('-');
        payLoad.milage = makeAlertsField(
          payLoad.milage,
          `${getCommaSeparatedValue(milage[0])}-${getCommaSeparatedValue(
            milage[1]
          )}`
        );
        return;
      }

      if (item?.title === PICKER_TITLES.Price) {
        let price = item?.item?.name.split('-');
        payLoad.price = makeAlertsField(
          payLoad.price,
          `$${getCommaSeparatedValue(price[0])}-$${getCommaSeparatedValue(
            price[1]
          )}`
        );
        return;
      }

      if (item?.title === PICKER_TITLES.MODEL) {
        payLoad.model = makeAlertsField(payLoad.model, item?.item?.name);
        return;
      }
      if (item?.title === PICKER_TITLES.MAKE) {
        payLoad.make = makeAlertsField(payLoad.make, item?.item?.name);
        return;
      }

      if (item?.title === PICKER_TITLES.COMFORT) {
        payLoad.comfort = makeAlertsField(payLoad.comfort, item?.item?.name);
        return;
      }
      if (item?.title === PICKER_TITLES.TECH) {
        payLoad.tech = makeAlertsField(payLoad.tech, item?.item?.name);
        return;
      }
      if (item?.title === PICKER_TITLES.SAFETY) {
        payLoad.safety = makeAlertsField(payLoad.safety, item?.item?.name);
        return;
      }

      if (item?.title === PICKER_TITLES.ENTERTAINMENT) {
        payLoad.entertainment = makeAlertsField(
          payLoad.entertainment,
          item?.item?.name
        );

        return;
      }
    });

    return payLoad;
  };

  const makeAlertsField = (value, newValue) => {
    if (value) {
      value += `, ${newValue}`;
    } else {
      value = `${newValue}`;
    }

    return value;
  };

  const onclearAllPressed = () => {
    selectedFilters.forEach((selectedItem) => {
      findAndUpdateList(selectedItem, true);
    });
    setselectedFilters([]);
    setselectedListingFilters([]);
    setYearFirstValue(0);
    setDefaultValue(0);
    setMonthlyPayments(0);
    setDefaultValue2(0);
    setYearSecondValue(0);
    setMilageFirst(0);
    setMilageSecond(0);
    //giving initial value

    dispatch(VehicleActions.getMarketPlaceListingRequest(filtersPayLoad));
    dispatch(VehicleActions.applyFilters(filtersPayLoad));
    closeModal();
  };

  const onSliderValueChange = (low, high, pickerName) => {
    let item = {
      id: 0,
      name:
        pickerName === PICKER_TITLES.MonthlyPayment ? high : low + '-' + high,
      checked: false,
    };

    changeSelectedFilters(pickerName, item);
  };

  useEffect(() => {
    if (firstTime.current) {
      firstTime.current = false;
      return;
    }
    let data = vehicleMetaData?.vehicleMakes
      ? vehicleMetaData?.vehicleMakes
      : vehiclesMetaData?.vehicleMakes;

    let newList = cloneDeep(data);
    newList = newList.map((item) => {
      item.models = item?.models.map((modelItem) => {
        delete modelItem?.trims;
        modelItem.checked = false;

        return modelItem;
      });

      return item;
    });
    let filters = cloneDeep(marketPlaceFilters);

    setmakeAndModalList(newList);
    for (const dataLocal of filters) {
      if (
        dataLocal.title === PICKER_TITLES?.MODEL ||
        dataLocal.title === PICKER_TITLES?.MODEL
      ) {
        const newMakeList = newList.map((item) => {
          if (dataLocal?.item?.makeId === item?.id) {
            const newArr = item.models.map((item2) => {
              if (dataLocal?.item?.name === item2?.name) {
                item2.checked = true;
              }
              return item2;
            });

            item.models = newArr;
          }

          return item;
        });

        setmakeAndModalList([...newMakeList]);
      } else if (dataLocal.title === 'Price') {
        setDefaultValue2(dataLocal?.item?.name.split('-')[1]);
        setDefaultValue(dataLocal?.item?.name.split('-')[0]);
      } else if (dataLocal.title === 'Year') {
        setYearFirstValue(dataLocal?.item?.name.split('-')[0]);
        setYearSecondValue(dataLocal?.item?.name.split('-')[1]);
      } else if (dataLocal.title === PICKER_TITLES.MILEAGE) {
        setMilageFirst(dataLocal?.item?.name.split('-')[0]);
        setMilageSecond(dataLocal?.item?.name.split('-')[1]);
      } else if (dataLocal.title === PICKER_TITLES.MonthlyPayment) {
        setMonthlyPayments(dataLocal?.item?.name);
      } else {
        checkPreSelectedFilters(dataLocal);
      }
    }

    setselectedFilters(marketPlaceFilters);
  }, [reload]);

  const checkPreSelectedFilters = (data) => {
    let found = findList(data);
    let list = found.list;
    let setList = found.setList;
    if (list) {
      const newArr = list.map((item) => {
        item.name = item?.name?.trim();
        if (item?.name === data?.item?.name) {
          item.checked = true;
        }
        return item;
      });

      setList([...newArr]);
    } else {
    }
  };

  const onGetAlertPressed = () => {
    let addTheseAlerts = makeAddAlertObject();
    dispatch(UserActions.addAlertsRequest(addTheseAlerts));
    filterSelected.current = false;
  };

  const onEyePressed = () => {
    setopenAllPicker((p) => !p);
  };
  // const onPressToNavigate = () => {
  //   closeModal();
  //   navigation.navigate(ROUTE.NOTIFICATIONSETTINGSCREEN);
  // };

  // const onPressMember = (value) => {
  //   const id = value.map((item, index) => {
  //     return item?.userId;
  //   });
  //   if (id) {
  //     let muverId = user?.userId;
  //     setMemberId([muverId, id]);
  //   }
  // };

  const filters = () => {
    return (
      <View style={styles.styleSheetRoleSecond}>
        <TouchableOpacity style={styles.getAlertButton}>
          <Text style={styles.alertText}>Get Alerts</Text>
        </TouchableOpacity>

        <FlatList
          style={styles.flatList}
          showsVerticalScrollIndicator={false}
          data={selectedFilters}
          // numColumns={4}
          contentContainerStyle={styles.columnWrapperStyle}
          keyExtractor={keyExtractor}
          renderItem={renderselectedFiltersItem}
        />

        <GradientButton
          title={'Save to my filters'}
          titleStyle={styles?.buttonTitle}
          onPress={onGetAlertPressed}
          style={styles.saveFilter}
        />

        <GradientButton
          color={['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.1)']}
          title={'Clear all'}
          onPress={onclearAllPressed}
          titleStyle={styles?.buttonTitle}
          style={styles.clearAll}
        />
      </View>
    );
  };

  const getLength = () => {
    let length = 0;
    length = selectedFilters?.length;
    return length;
  };

  return (
    <View style={styles.container}>
      <Loader fullScreen loading={addAlertsRequest?.loading} />
      <Header
        style={styles?.header}
        titleStyle={styles?.headerTextStyle}
        title={'Filters'}
        type={'Setting_Header'}
        onBackPress={closeModal}
        rightComponent={
          <ToggleButton
            size={responsiveFontSize(2.4)}
            onPress={onEyePressed}
            FirstIcon={Eye}
            SecondIcon={CloseEye}
          />
        }
      />

      <ScrollView
        disableScrollViewPanResponder={true}
        contentContainerStyle={{paddingBottom: responsiveFontSize(10)}}
        keyboardShouldPersistTaps={'handled'}>
        <View style={styles.inScroll}>
          <AddVehiclePicker
            delay={50}
            openPicker={openAllPicker}
            title={PICKER_TITLES.Price}
            type={'FilterPicker'}
            component={
              <Price
                minMaxPrice={minMaxPrice ? minMaxPrice : 160000}
                paymentDefaultValue={monthlyPayments}
                VehicleMaxMonthlyPayment={
                  monthlyPayment ? monthlyPayment : null
                }
                defaultValue2={defaultValue2}
                defaultValue={defaultValue}
                onPriceChange={(low, high) => {
                  onSliderValueChange(low, high, PICKER_TITLES.Price);
                }}
                onMonthlyPaymentChange={(low, high) => {
                  onSliderValueChange(low, high, PICKER_TITLES.MonthlyPayment);
                }}
              />
            }
          />

          <AddVehiclePicker
            delay={50 * 2}
            openPicker={openAllPicker}
            title={PICKER_TITLES.Year}
            type={'FilterPicker'}
            component={
              <Year
                minMaxYear={minMaxYear ? minMaxYear : 160000}
                defaultSecondValue={yearSecondValue}
                defaultFirstValue={yearFirstValue}
                onChange={(low, high) => {
                  onSliderValueChange(low, high, PICKER_TITLES.Year);
                }}
              />
            }
          />

          <AddVehiclePicker
            delay={50 * 3}
            openPicker={openAllPicker}
            title={PICKER_TITLES.MakeAndModel}
            type={'FilterPicker'}
            component={
              <MakeAndModal
                onMakeSelect={(item) => {
                  changeSelectedFilters(PICKER_TITLES.MAKE, item, true);
                }}
                onRemove={(item) => {
                  onRemove(PICKER_TITLES.MODEL, item);
                }}
                onAllSelected={onAllModelsSelected}
                onSelect={(item) => {
                  changeSelectedFilters(PICKER_TITLES.MODEL, item, true);
                }}
                makeAndModalList={makeAndModalList}
                setmakeAndModalList={setmakeAndModalList}
                setModel={setModel}
                updatedList={updatedList}
              />
            }
          />

          <AddVehiclePicker
            delay={50 * 3}
            openPicker={openAllPicker}
            title={PICKER_TITLES.BODY}
            type={'FilterPicker'}
            component={
              <Body
                onSelect={(item) => {
                  changeSelectedFilters(PICKER_TITLES.BODY, item, true);
                }}
                onRemove={(item) => {
                  onRemove(PICKER_TITLES.BODY, item);
                }}
                bodyType={bodyType}
                setbodyType={setbodyType}
              />
            }
          />
          <AddVehiclePicker
            delay={50 * 4}
            openPicker={openAllPicker}
            title={PICKER_TITLES.MILEAGE}
            type={'FilterPicker'}
            component={
              <Milage
                minMaxMilage={minMaxMilage ? minMaxMilage : 1600000}
                defaultMilageFirst={milageFirst}
                defaultMilageSecond={milageSecond}
                onChange={(low, high) => {
                  onSliderValueChange(low, high, PICKER_TITLES.MILEAGE);
                }}
              />
            }
          />

          <AddVehiclePicker
            delay={50 * 5}
            openPicker={openAllPicker}
            title={PICKER_TITLES.FUEL}
            component={
              <List
                onSelect={(item) => {
                  item.name = item?.name?.replace(/\r\n/gi, '');
                  changeSelectedFilters(PICKER_TITLES.FUEL, item, true);
                }}
                onRemove={(item) => {
                  onRemove(PICKER_TITLES.FUEL, item);
                }}
                list={fuelType}
                setlist={setfuelType}
              />
            }
            type={'FilterPicker'}
          />
          <AddVehiclePicker
            delay={50 * 6}
            openPicker={openAllPicker}
            title={PICKER_TITLES.FEATURES}
            type={'FilterPicker'}
            component={
              <Features
                onRemove={onRemove}
                onSelect={changeSelectedFilters}
                comfort={comfort}
                tech={tech}
                safety={safety}
                entertainment={entertainment}
                utility={utility}
                setcomfort={setcomfort}
                settech={settech}
                setsafety={setsafety}
                setentertainment={setentertainment}
                setutility={setutility}
              />
            }
          />

          <AddVehiclePicker
            delay={50 * 7}
            openPicker={openAllPicker}
            title={PICKER_TITLES.ExteriorCOLOUR}
            type={'FilterPicker'}
            component={
              <ColorPlette
                colors={exteriorColors}
                flatListStyle={styles?.colorsStyle}
                customStyleItems={styles?.customStyleItems}
                circleStyleChange={styles?.circleStyleChange}
                onPress={(item) => {
                  onColorPressed('ext', item);
                }}
              />
            }
          />
          {/* <AddVehiclePicker
            delay={500}
            openPicker={openAllPicker}
            title={PICKER_TITLES.InteriorCOLOUR}
            type={'FilterPicker'}
            component={
              <ColorPlette
                style={styles.colors}
                colors={interiorColors}
                onPress={(item) => {
                  onColorPressed('int', item);
                }}
              />
            }
          /> */}

          <AddVehiclePicker
            delay={50 * 8}
            openPicker={openAllPicker}
            title={PICKER_TITLES.DRIVETYPES}
            type={'FilterPicker'}
            component={
              <List
                onSelect={(item) => {
                  changeSelectedFilters(PICKER_TITLES.DRIVETYPES, item, true);
                }}
                list={driveType}
                setlist={setdriveType}
                onRemove={(item) => {
                  onRemove(PICKER_TITLES.DRIVETYPES, item);
                }}
              />
            }
          />

          <AddVehiclePicker
            delay={50 * 9}
            openPicker={openAllPicker}
            title={PICKER_TITLES.TRANSMISSIONS}
            type={'FilterPicker'}
            component={
              <List
                onSelect={(item) => {
                  changeSelectedFilters(
                    PICKER_TITLES.TRANSMISSIONS,
                    item,
                    true
                  );
                }}
                list={transmission}
                setlist={settransmission}
                onRemove={(item) => {
                  onRemove(PICKER_TITLES.TRANSMISSIONS, item);
                }}
              />
            }
          />

          <AddVehiclePicker
            delay={50 * 10}
            openPicker={openAllPicker}
            title={PICKER_TITLES.CYLINDER}
            type={'FilterPicker'}
            component={
              <List
                onSelect={(item) => {
                  changeSelectedFilters(PICKER_TITLES.CYLINDER, item, true);
                }}
                onRemove={(item) => {
                  onRemove(PICKER_TITLES.CYLINDER, item);
                }}
                list={cylinder}
                setlist={setcylinder}
              />
            }
          />
        </View>
      </ScrollView>

      {getLength() ? (
        <SelectedFilterSlider
          onGetAlertPressed={onGetAlertPressed}
          onClearAllPressed={onclearAllPressed}
          component={filters()}
        />
      ) : null}
      <View style={styles?.filterView}>
        <GradientButton
          style={styles.applyFilterButton}
          title={`Apply filters ${getLength() > 0 ? `(${getLength()})` : ''}`}
          onPress={onApply}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(100),
    justifyContent: 'space-between',
    backgroundColor: Colors.blackLight,
    height: '100%',
    ...(IOS ? {paddingBottom: responsiveFontSize(2)} : null),
  },
  styleSheetRoleSecond: {
    height: responsiveHeight(75),
    marginBottom: 0,
    backgroundColor: Colors?.garageRow,
  },

  applyFilterButton: {
    backgroundColor: Colors.primaryBorderColor,
    width: '92%',
    alignSelf: 'center',
    height: responsiveFontSize(7),
    ...BORDERRADIUSNew,
  },

  flatList: {
    width: responsiveWidth(94),
    alignSelf: 'center',
    minHeight: responsiveFontSize(10),
    maxHeight: responsiveFontSize(44),
  },
  colorsStyle: {
    width: '96%',
    alignSelf: 'center',
    backgroundColor: Colors?.garageRow,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    ...BORDERRADIUSNew,
    paddingBottom: responsiveHeight(3),
    marginBottom: responsiveFontSize(0.2),
    paddingRight: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  styleSheet: {
    flex: 1,
    backgroundColor: Colors?.garageRow,
  },
  titleStyle: {
    marginTop: '0%',
    marginBottom: '0%',
    flex: 1,
  },
  headerTextStyle: {
    fontSize: FONT_SIZE?.medium,
    fontFamily: Fonts?.regular,
  },
  columnWrapperStyle: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  selectedFilterbutton: {
    borderColor: Colors.dimWhite,
    backgroundColor: 'rgba(255,255,255,0.1)',
    margin: responsiveFontSize(0.3),
    height: responsiveFontSize(5.5),
    paddingHorizontal: responsiveWidth(3),
    ...BORDERRADIUSNew,
    color: Colors?.white,
  },

  selectedFilterbuttonText: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.regular,
  },
  filterButtonCloseIconStyle: {
    marginLeft: '4%',
    height: responsiveHeight(1.2),
    width: responsiveWidth(2),
  },
  //
  getAlertButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: '5%',
    paddingBottom: '5%',
    marginTop: responsiveFontSize(2),
  },
  bellIcon: {height: ICON_SIZE.m, width: ICON_SIZE.m},
  alertText: {
    fontSize: FONT_SIZE.x1Large,
    fontFamily: Fonts.bold,
    color: Colors.white,
    textTransform: 'capitalize',
    marginLeft: responsiveWidth(2),
  },
  clearAll: {
    alignSelf: 'center',
    marginTop: responsiveFontSize(2),
    width: responsiveWidth(92),
    ...BORDERRADIUSNew,
  },
  buttonStyle: {
    marginTop: responsiveHeight(13),
  },
  circleStyleChange: {
    alignSelf: 'center',
    height: responsiveFontSize(7),
    width: responsiveFontSize(7),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: responsiveFontSize(7) / 2,
  },
  customStyleItems: {
    // paddingRight: responsiveFontSize(4),
    marginRight: responsiveFontSize(3),
    marginLeft: responsiveWidth(4.9),
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerStyleColor: {
    paddingRight: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: '0.5%',
  },
  textStyle: {
    flex: 1,
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    textAlign: 'center',
    marginTop: responsiveFontSize(1),
  },
  secondTextStyle: {
    marginTop: responsiveFontSize(1),

    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    textAlign: 'center',
  },
  filterView: {
    paddingVertical: responsiveHeight(1),
    backgroundColor: Colors?.garageRow,
  },
  notificationSettingStyle: {
    color: Colors?.primaryButton,
    fontSize: FONT_SIZE.medium,
    textAlign: 'center',
    textDecorationColor: Colors?.primaryButton,
    textDecorationLine: 'underline',
    fontFamily: Fonts.bold,
  },
  saveFilter: {
    backgroundColor: Colors.primaryButton,
    width: responsiveWidth(92),
    marginTop: '10%',
    borderColor: Colors.primaryBorderColor,
    alignSelf: 'center',
    ...BORDERRADIUSNew,
  },
  notifiedText: {
    marginTop: responsiveFontSize(10),

    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    textAlign: 'center',
  },
  header: {
    backgroundColor: Colors?.settingHeader,
  },
  inScroll: {
    marginTop: responsiveHeight(1.2),
  },
  buttonTitle: {
    textTransform: 'none',
    fontSize: FONT_SIZE?.medium,
    fontFamily: Fonts?.bold,
  },
});

export default ListingsFilters;
