import { Search } from "lucide-react";
import api from "./axios";

export const fetchTransactionSummary = () =>
  api.get("/admin/reports/summary");

export const fetchTransactions = (page, limit = 10,search) =>
  api.get("/admin/reports/transactions", {
    params: { page, limit ,search},
  });
