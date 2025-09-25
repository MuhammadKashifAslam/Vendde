import {ReduxValues} from '../ReduxValues';

export interface MuverReview_types {
  getMuverReviewByMember: ReduxValues;
  getReviewsGivenToMuver: ReduxValues;
  addReviewToMuver: ReduxValues;
  getReviewOfMuverById: ReduxValues;
  getOneReviewByMuverId: ReduxValues;
  searchMuver: ReduxValues;
  searchMuverFilter: ReduxValues;
  getUserReviews: ReduxValues;
  addEditReviews: ReduxValues;
  merge: any;
  recentReviews: any;
}
