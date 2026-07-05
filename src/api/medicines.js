import client from "./client";

// Mirrors com.Medical.Store.controller.MedicineController
export const medicinesApi = {
  getAll: () => client.get("/medicines").then((r) => r.data),
  getById: (id) => client.get(`/medicines/${id}`).then((r) => r.data),
  create: (medicine) => client.post("/medicines", medicine).then((r) => r.data),
  update: (id, medicine) => client.put(`/medicines/${id}`, medicine).then((r) => r.data),
  remove: (id) => client.delete(`/medicines/${id}`).then((r) => r.data),
  searchByName: (name) =>
    client.get("/medicines/search", { params: { name } }).then((r) => r.data),
};
