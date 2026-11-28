import { useEffect, useState } from "react";
import api from "../../api/axios";
import SearchBar from "../../components/SearchBar";
import Pagination from "../../components/Pagination";
import AddContestModal from "./AddContestModal";
import ContestCard from "./rows/ContestCard";
import EditContestModal from "./EditContestModal";

export default function ContestManagement() {

  const [status, setStatus] = useState("COMPLETED");
  const [contests, setContests] = useState([]);
  const [openAdd, setOpenAdd] = useState(false);
  const [editContest, setEditContest] = useState(null);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchContests = async () => {
      try {
        setLoading(true);

        const res = await api.get("/admin/contest", {
          params: {
            search,
            page,
            limit: 6,
            status, 
          },
        });

        setContests(res.data.data || []);
        setPagination(res.data.pagination);

      } catch (err) {
        console.error("Fetch failed", err);
        setContests([]);
      } finally {
        setLoading(false);
      }
    };

    fetchContests();
  }, [search, page, status]); 

  const handleUpdateContest = (updatedContest) => {
    setEditContest(null);
    setContests((prev) =>
      prev.map((c) =>
        c._id === updatedContest._id ? updatedContest : c
      )
    );
  };

  const handleAddSuccess = (newContest) => {
    setOpenAdd(false);
    setContests((prev) => [newContest, ...prev]);
  };

  return (
    <div className="p-2">

      <div className="flex justify-between items-center mb-6 mt-6">
        <h1 className="text-lg font-semibold text-blue-quiz">
          Contest Management
        </h1>

        <SearchBar
          value={search}
          onChange={(val) => {
            setPage(1);
            setSearch(val);
          }}
          placeholder="Search contests..."
        />
      </div>

      <div className="flex gap-2 mb-6 flex-wrap">
        {["LIVE", "UPCOMING", "COMPLETED"].map((s) => (
          <button
            key={s}
            onClick={() => {
              setStatus(s);
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${
              status === s
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-600 hover:bg-gray-300"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex justify-end mb-6">
        <button
          onClick={() => setOpenAdd(true)}
          className="h-10 px-4 bg-green-600 text-white rounded-md hover:bg-green-700"
        >
          + Add Contest
        </button>
      </div>

      {loading ? (
        <p className="text-center text-gray-400">Loading...</p>
      ) : contests.length === 0 ? (
        <p className="text-center text-gray-400">
          No {status !== "ALL" ? status.toLowerCase() : ""} contests found
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {contests.map((contest) => (
            <ContestCard
              key={contest._id}
              contest={contest}
              onUpdate={handleUpdateContest}
              onEdit={() => setEditContest(contest)}
            />
          ))}
        </div>
      )}

      {pagination?.totalPages > 1 && (
        <Pagination
          page={page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
        />
      )}

      {openAdd && (
        <AddContestModal
          onClose={() => setOpenAdd(false)}
          onSuccess={handleAddSuccess}
        />
      )}

      {editContest && (
        <EditContestModal
          contest={editContest}
          onClose={() => setEditContest(null)}
          onSuccess={handleUpdateContest}
        />
      )}
    </div>
  );
}
