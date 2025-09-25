import { Iagreement } from "./Iagreement";

export interface IorderFunnel {
  orderFunnelId: number;
  garageId: number;
  tradeInGarageId: number;
  stepNumber: number;
  orderFunnelTypeId: number;
  isCompleted: boolean;
  agreement:Iagreement
}

