import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getLeaderboard } from "../../../api/contestApi";

export default function AdminContestWinners() {
  const { contestId } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getLeaderboard(contestId)
      .then((res) => {
        setData(res.data || []);
      })
      .finally(() => setLoading(false));
  }, [contestId]);

  return (
    <div className="p-6 min-h-screen ">
      <div className="max-w-3xl mx-auto">

        <button
          onClick={() => navigate("/contests")}
          className="mb-4 px-4 py-2 text-sm font-medium bg-white border rounded-md shadow-sm hover:bg-gray-100"
        >
          ← Back
        </button>

        <h1 className="text-2xl font-bold mb-6 text-gray-800">
           Contest Winners
        </h1>

        {loading ? (
          <p className="text-center text-gray-400">Loading...</p>
        ) : data.length === 0 ? (

          <div className="text-center py-20 bg-white rounded-xl shadow-sm border">
            <p className="text-gray-500 text-sm">
              No participants have completed this contest yet.
            </p>
          </div>

        ) : (

          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">

            <div className="grid grid-cols-3 px-6 py-3 bg-gray-100 text-xs font-semibold text-gray-500 uppercase">
              <span>Rank</span>
              <span>User</span>
              <span className="text-right">Score</span>
            </div>

            {data.map((u, index) => (
              <div
                key={u._id}
                className={`grid grid-cols-3 px-6 py-4 items-center border-t text-sm ${
                  index < 3 ? "bg-yellow-50" : "bg-white"
                }`}
              >
                <span className="font-bold text-gray-700">
                  #{u.rank}
                </span>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">
                    {u.userId?.name?.charAt(0)}
                  </div>
                  <span className="font-medium text-gray-800">
                    {u.userId?.name || "Unknown"}
                  </span>
                </div>
                <span className="text-right font-semibold text-indigo-600">
                  {u.score} pts
                </span>
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}
