export const ENDPOINTS = {
    auth: "/auth",
    bookings: "/booking",
    bookingById: (id: number) => `/booking/${id}`,
} as const;