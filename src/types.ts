/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  category: string;
  iconName: string;
  image: string;
  specialistName: string;
  specialistRole: string;
  priceGuide: string;
  location: string;
  features: string[];
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  specialty: string;
  rating: number;
  patientsCount: number;
  image: string;
  availability: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  age: number;
  condition: string;
  comment: string;
  rating: number;
  date: string;
  image: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  duration: string;
}

export interface AppointmentInput {
  fullName: string;
  email: string;
  phone: string;
  department: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

export interface AppointmentSlip {
  bookingId: string;
  fullName: string;
  email: string;
  phone: string;
  department: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  assignedDoctor: string;
  roomNumber: string;
  checkInTime: string;
  preparationAdvice: string;
}
