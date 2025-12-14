export interface SignupStepOneRequest {
  firstname: string;
  lastname: string;
  phoneNumber: string;
  discoveryMethod: string;
  familyName: string;
  ice: string;
  email: string;
  password: string;
  address: AddressDto;
}

export interface SignupStepTwoRequest {
  uuid: string;
}

export interface AddressDto {
  street: string;
  postalCode: string;
  city: string;
  country: string;
}


