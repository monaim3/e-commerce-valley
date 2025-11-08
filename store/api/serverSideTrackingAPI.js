import api from "./api";

const serverSideTrackingAPI = api.injectEndpoints({
	endpoints: (builder) => ({
		addToTracking: builder.mutation({
			query: (payload) => ({
				url: "server-side-tracking",
				method: "POST",
				body: payload,
			}),
		}),
	}),
});

export const {
	useAddToTrackingMutation,
} = serverSideTrackingAPI;