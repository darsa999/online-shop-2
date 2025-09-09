export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  "firstName": string,
  "lastName": string,
  "age": number,
  "email": string,
  "password": string,
  "address": string,
  "phone": string,
  "zipcode": string,
  "avatar": string,
  "gender": string
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

export enum Gender {
  male,
  female
}