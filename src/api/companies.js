import client from "./client";

// Mirrors com.Medical.Store.controller.CompanyController
export const companiesApi = {
  getAll: () => client.get("/companies").then((r) => r.data),
  getById: (id) => client.get(`/companies/${id}`).then((r) => r.data),
  create: (company) => client.post("/companies", company).then((r) => r.data),
  searchByName: (name) =>
    client.get("/companies/search", { params: { name } }).then((r) => r.data),
};
