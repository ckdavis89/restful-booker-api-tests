import { z } from 'zod';

export const AuthSuccessSchema = z.object({
  token: z.string().min(1),
});

export const BookingDatesSchema = z.object({
  checkin: z.string(),
  checkout: z.string(),
});

export const BookingSchema = z.object({
  firstname: z.string(),
  lastname: z.string(),
  totalprice: z.number(),
  depositpaid: z.boolean(),
  bookingdates: BookingDatesSchema,
  additionalneeds: z.string().optional(),
});

export const BookingResponseSchema = z.object({
  bookingid: z.number(),
  booking: BookingSchema,
});

export const BookingListSchema = z.array(
  z.object({ bookingid: z.number() })
);
