export interface ILicense {
  placeHolder: string;
  title: string;
  sliderText: string;
  heading: string;
  imageType: number;
  image: {
    uri: string;
    imagePath: string;
  };
  garageId: number;
  isMandatory: boolean;
  hide: boolean;
  notApplicable: boolean;
}
