import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchSubscription = createAsyncThunk(
  "subscription/fetch",
  async () => {
    const res = await fetch("/api/subscription");
    if (!res.ok) throw new Error("Failed to fetch subscription");
    return res.json();
  }
);

export const updateSubscription = createAsyncThunk(
  "subscription/update",
  async (data, { rejectWithValue }) => {
    try {
      const res = await fetch("/api/subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to update subscription");
      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const initialState = {
  currentPlan: null,
  status: "idle",
  error: null,
};


const subscriptionSlice = createSlice({
  name: "subscription",
  initialState,
  reducers: {
    setSubscription: (state, action) => {
      state.currentPlan = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch subscription
      .addCase(fetchSubscription.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchSubscription.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.currentPlan = action.payload.subscription || null;
      })
      .addCase(fetchSubscription.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })

      // Update subscription
      .addCase(updateSubscription.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(updateSubscription.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.currentPlan = action.payload.subscription;
      })
      .addCase(updateSubscription.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { setSubscription } = subscriptionSlice.actions;
export default subscriptionSlice.reducer;
