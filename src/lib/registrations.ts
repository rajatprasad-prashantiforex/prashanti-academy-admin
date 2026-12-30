export type PaymentStatus = "pending" | "paid" | "failed";
export type CourseInterest = "none" | "interested" | "not_interested";

export interface RegistrationDoc {
  _id?: string;
  uid: string;
  name: string;
  mobile: string;
  email: string;
  paymentStatus: PaymentStatus;
  transactionId?: string;
  amount?: number;
  utm?: {
    source?: string;
    medium?: string;
    campaign?: string;
  };
  courseInterest?: CourseInterest;
  createdAt: string;
  updatedAt: string;
}

export function generateUid() {
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `PA-${new Date().getFullYear()}-${rand}`;
}
