import { gql } from "@apollo/client";

export const GET_EMPLOYEE = gql`
  query GetEmployee($id: ID!) {
    employee(id: $id) {
      employeeId
      salutation
      fullName {
        first
        middle
        last
      }
      gender
      mobileNo
      altMobileNo
      dob
      maritalStatus
      pancardNo
      aadharcardNo
      bloodGroup
      countryOfOrigin
      permanentAddress
      currentAddress
      biometricNo
      officeEmail
      companyId
      branchOfficeIds
      departmentIds
      designationId
      managerEmployeeNo
      employeeStatus
      profilePic
      createdOn
      createdBy
      modifiedOn
      modifiedBy
      isActive
      isDeleted
    }
  }
`;
