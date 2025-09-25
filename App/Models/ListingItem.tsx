export interface ListingItem {
  garageName: string;
  garageThumbnail: string;
  garageId: number;
  addedById: number;
  listingPrice: number;
  estPayment: number;
  listedBy: number;
  listedByUser: number;
  listedByThumbnail: string;
  isCompleted: boolean;
  isFavourite: boolean;
  isMemberGarage: boolean;
  milage: number;
  milageUnit: 'KMS' | 'MI';
  garageVerifiedBy: number;
  totalRecords: number;
  totalPages: number;
  trimName: string;
  filters: null;
  singleImagePath: any;
  year: any;
  vehicleTrim: {name: any};
  orderFunnel: number;
  approvedPrice: number;
  vehicleMake: any;
  vehicleModel: any;
  ownerLocation?: string;
  /**
   *  3: Active Vehicle;
   *
   */
  vehicleStatus: 1 | 2 | 3 | 4;
  listingEndDate: Date;
}
