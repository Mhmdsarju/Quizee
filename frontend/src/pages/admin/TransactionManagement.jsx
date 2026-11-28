import React, { useEffect, useState } from "react";
import Pagination from "../../components/Pagination";
import SearchBar from "../../components/SearchBar";
import {
  ArrowUpCircle,
  ArrowDownCircle,
  Wallet,
  Calendar,
  ArrowRightLeft,
  RefreshCw,
} from "lucide-react";
import {
  fetchTransactions,
  fetchTransactionSummary,
} from "../../api/adminTransactionApi";

export default function TransactionManagement() {
  const [summary, setSummary] = useState({});
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Load summary once
  useEffect(() => {
    loadSummary();
  }, []);

  // Load transactions when page/search changes
  useEffect(() => {
    loadTransactions();
  }, [page, search]);

  const loadSummary = async () => {
    try {
      const res = await fetchTransactionSummary();
      setSummary(res.data);
    } catch {
      setError("Failed to load summary stats");
    }
  };

  const loadTransactions = async () => {
    try {
      setLoading(true);
      const res = await fetchTransactions(page, 10, search);
      setTransactions(res.data.data || []);
      setTotalPages(res.data.pagination?.totalPages || 1);
    } catch {
      setError("Failed to load transactions");
    } finally {
      setLoading(false);
    }
  };

  const getReasonBadge = (reason) => {
    const styles = {
      add_money: "bg-green-100 text-green-700 border-green-200",
      contest_fee: "bg-blue-100 text-blue-700 border-blue-200",
      reward: "bg-purple-100 text-purple-700 border-purple-200",
      refund: "bg-pink-100 text-pink-700 border-pink-200",
    };
    return styles[reason] || "bg-gray-100 text-gray-700 border-gray-200";
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-3 rounded-2xl shadow-lg shadow-indigo-100">
              <ArrowRightLeft className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-800 tracking-tight">
                Wallet Transactions
              </h1>
              <p className="text-slate-500 text-sm">
                Monitor all platform financial movements
              </p>
            </div>
          </div>

          {/* SEARCH */}
          <SearchBar
            value={search}
            onChange={(val) => {
              setPage(1);
              setSearch(val);
            }}
            placeholder="Search by userId / contest / reason"
          />
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <StatCard title="Total Income" value={summary.totalIncome} icon={<ArrowUpCircle />} color="emerald" />
          <StatCard title="Total Expense" value={summary.totalExpense} icon={<ArrowDownCircle />} color="rose" />
          <StatCard title="Net Profit" value={summary.netProfit} icon={<Wallet />} color="indigo" />
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden">
          
          <div className="p-5 border-b flex justify-between items-center bg-white">
            <h2 className="text-lg font-bold text-slate-800">
              Transaction History
            </h2>
          </div>

          {loading ? (
            <div className="py-20 flex flex-col items-center text-slate-400 gap-3">
              <RefreshCw className="animate-spin" size={32} />
              <p className="font-medium">Fetching transactions...</p>
            </div>
          ) : error ? (
            <div className="p-10 text-center text-rose-500 font-medium">
              {error}
            </div>
          ) : transactions.length === 0 ? (
            <div className="p-20 text-center text-slate-400 font-medium">
              No transactions found {search && `for "${search}"`}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-[11px] uppercase font-bold border-b">
                    <th className="px-6 py-4">Transaction Details</th>
                    <th className="px-6 py-4">UserId</th>
                    <th className="px-6 py-4">Reason</th>
                    <th className="px-6 py-4 text-right">Amount</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {transactions.map((t) => {
                    const shortUserId = t.user?._id
                      ? t.user._id.slice(-6).toUpperCase()
                      : "N/A";

                    const isIncome =
                      t.reason === "add_money" ||
                      t.reason === "contest_fee" ||
                      t.reason === "referral_reward";

                    return (
                      <tr key={t._id} className="hover:bg-slate-50">
                        <td className="px-6 py-4">
                          <div>
                            <div className="font-bold">
                              {new Date(t.createdAt).toLocaleDateString("en-GB")}
                            </div>
                            <div className="text-xs text-gray-400 flex items-center gap-1">
                              <Calendar size={10} />
                              {new Date(t.createdAt).toLocaleTimeString()}
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <span className="font-mono text-indigo-600">
                            #{shortUserId}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded ${getReasonBadge(t.reason)}`}>
                            {t.reason.replace("_", " ")}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-right font-bold">
                          <span className={isIncome ? "text-green-600" : "text-red-600"}>
                            {isIncome ? "+" : "-"} ₹{t.amount}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div className="p-5 border-t">
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </div>
      </div>
    </div>
  );
}






// ✅ FIXED ERROR: StatCard added here
const StatCard = ({ title, value, icon, color }) => {
  const themes = {
    emerald: "from-emerald-500 to-teal-600",
    rose: "from-rose-500 to-red-600",
    indigo: "from-indigo-500 to-blue-600",
  };

  return (
    <div className={`p-6 rounded-xl text-white bg-gradient-to-br ${themes[color]}`}>
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <p className="text-xs uppercase">{title}</p>
      </div>
      <h2 className="text-2xl font-bold">₹ {(value || 0)}</h2>
    </div>
  );
};
