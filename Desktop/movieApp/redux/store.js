import { configureStore } from '@reduxjs/toolkit';
import authReducer from './auth/authSlice';
import userReducer from './auth/userSlice';
import watchlistReducer from './auth/watchlistSlice';
import subscriptionReducer from './auth/subscriptionSlice';
import mediaReducer from './mediaSlice';
import searchReducer from './searchSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    watchlist: watchlistReducer,
    subscription: subscriptionReducer,
    media: mediaReducer,
    search: searchReducer,
  
  },
});
export default store; 