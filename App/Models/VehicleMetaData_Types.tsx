export interface vehicleBasic {
  id: number;
  name: string;
  value: string;
  vehicleTransmissions: string;
}

interface vehicleSubTrim extends vehicleBasic {
  trimId: number;
}

interface vehicleTrim extends vehicleBasic {
  modelId: number;
  vehicleSubTrims: Array<vehicleSubTrim>;
}

interface vehicleModel extends vehicleBasic {
  makeId: number;
  trims: Array<vehicleTrim>;
}

interface vehicleMake extends vehicleBasic {
  models: Array<vehicleModel>;
}

export interface vehiclesMetaData {
  vehicleYears: Array<number>;
  vehicleMakes: Array<vehicleMake>;
  vehicleBodyTypes: Array<vehicleBasic>;
  vehicleColors: Array<vehicleBasic>;
  vehicleComforts: Array<vehicleBasic>;
  vehicleCylinders: Array<vehicleBasic>;
  vehicleDeclarations: Array<vehicleBasic>;
  vehicleDoors: Array<vehicleBasic>;
  vehicleDriveTypes: Array<vehicleBasic>;
  vehicleEntertainments: Array<vehicleBasic>;
  vehicleFuelTypes: Array<vehicleBasic>;
  vehiclePassengers: Array<vehicleBasic>;
  vehicleTechs: Array<vehicleBasic>;
  vehicleTireConditions: Array<vehicleBasic>;
  vehicleTireDetails: Array<vehicleBasic>;
  vehicleTransmissions: Array<vehicleBasic>;
  vehicleUtilitys: Array<vehicleBasic>;
  vehilceDisplacement: Array<vehicleBasic>;
  vehicleSafety: Array<vehicleBasic>;
  vehicleTerm: Array<vehicleBasic>;
  vehicleRate: Array<vehicleBasic>;
}
