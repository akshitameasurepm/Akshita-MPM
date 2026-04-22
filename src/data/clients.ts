import { Client } from "../services/clientService";

export const MOCK_CLIENTS: Client[] = [
  {
    id: "1",
    firstName: "John",
    lastName: "Doe",
    caseManager: "Alice Smith",
    language: "English",
    supervisor: "Bob Johnson",
    allergyToPeanuts: "No",
    color: "Blue",
    fundingSource: "Government",
    intakeFilledOut: "Yes",
    momPhone: "555-1234",
    parentPresent: "Yes",
    phone: "555-5678",
    status: "Active",
    zone: "North",
  },
  {
    id: "2",
    firstName: "Jane",
    lastName: "Smith",
    caseManager: "Charlie Brown",
    language: "Spanish",
    supervisor: "Diana Prince",
    allergyToPeanuts: "Yes",
    color: "Green",
    fundingSource: "Private",
    intakeFilledOut: "No",
    momPhone: "555-9876",
    parentPresent: "No",
    phone: "555-4321",
    status: "Inactive",
    zone: "South",
  },
  // Add more mock clients as needed
];