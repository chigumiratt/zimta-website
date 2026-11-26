
export interface MembershipApplication {

  personal: {
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    gender: string;
  };

  contact: {
    email: string;
    phone: string;
    address: string;
  };

  employment: {
    province: string;
    district: string;
    schoolName: string;
    employmentStatus: string;
    position: string;
  };

  membership: {
    applicationType: string;
    previousMembershipNumber: string;
  };

  declaration: {
    informationAccurate: boolean;
    consent: boolean;
  };
}
