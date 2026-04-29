import { request } from "./api";

import { Client } from "../hooks/useClientList";
//import { Client } from "../components/clientList/ClientTable";
export const clientService = {
  getAll: (
    siteId: number,
    employeeId: number,
    isInternalClient: boolean,
    statusId: number,
    zoneIds: string,
    teamOnly: boolean,
    pageNumber:number,
    pageSize:number,
    signal?: AbortSignal
  ) =>
    request<Client[]>("/Patient/GetAllPatients", signal, {
      siteId,
      employeeId,
      isInternalClient,
      statusId,
      zoneIds,
      teamOnly,
      pageNumber,
      pageSize
    }),

  getById: (id: string, signal?: AbortSignal) =>
    request<Client>(`/Patient/GetPatient/${id}`, signal),

  // add more client endpoints here as needed
};