import type { ISODateString } from "./common";

export type ReviewStatus = "pending" | "approved" | "rejected" | "hidden";

export interface ProductReview {
  id: string;
  productId: string;
  productNameSnapshot: string;
  customerId: string;
  customerName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title?: string;
  body: string;
  /** Derived strictly from completed/confirmed order history (never user-editable). */
  isVerifiedBuyer: boolean;
  status: ReviewStatus;
  /** Mandatory when status === "rejected"; displayed to the customer (Q14). */
  rejectionReason?: string;
  createdAt: ISODateString;
  moderatedAt?: ISODateString;
}
