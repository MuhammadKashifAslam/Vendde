import { ReduxValues } from '../ReduxValues';
import { QuizLookingForSellRequest } from '../ApiResponseModals/LifeStyleQuiz_Values'
interface LookingForSell extends ReduxValues {
  data: QuizLookingForSellRequest
}

export interface LifeStyleQuiz_types {
  QuizLookingForSell: LookingForSell;
  setQuizForSell: ReduxValues;
  setQuizPayload: ReduxValues;
  getQuizTypeStatus: ReduxValues;
  merge: any;
}
