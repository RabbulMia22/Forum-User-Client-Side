import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hook/useAxiosSecure";

const AdminReportsPage = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["reports"],
    queryFn: async () => {
      const res = await axiosSecure.get("/reports");
      return res.data;
    },
    // No initialData here to avoid masking issues
  });

  // Defensive assignment: if data is not array, fallback to empty array
  const reports = Array.isArray(data) ? data : [];

  React.useEffect(() => {
    console.log("Reports fetched:", data);
  }, [data]);

  const handleActionMutation = useMutation({
    mutationFn: async ({ reportId, action }) => {
      return axiosSecure.patch(`/reports/${reportId}/action`, { action });
    },
    onSuccess: () => {
      Swal.fire("Success", "Action performed successfully", "success");
      queryClient.invalidateQueries(["reports"]);
    },
    onError: () => {
      Swal.fire("Error", "Failed to perform action", "error");
    },
  });

  if (isLoading) {
    return <div className="text-center p-10">Loading reports...</div>;
  }

  if (isError) {
    return (
      <div className="text-center p-10 text-red-500">
        Error loading reports: {error?.message || "Unknown error"}
      </div>
    );
  }

  if (reports.length === 0) {
    return <div className="text-center p-10">No reports found.</div>;
  }

  const actions = [
    { label: "Dismiss", value: "dismiss" },
    { label: "Delete Comment", value: "delete_comment" },
    { label: "Ban User", value: "ban_user" },
  ];

  const handleActionClick = (reportId, action) => {
    Swal.fire({
      title: `Are you sure you want to ${action.replace("_", " ")}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        handleActionMutation.mutate({ reportId, action });
      }
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6 text-center">Reported Comments</h2>
      <div className="overflow-x-auto">
        <table className="table w-full border-collapse border border-gray-600 text-white bg-gray-900 rounded">
          <thead>
            <tr className="bg-gray-800">
              <th className="border border-gray-600 px-4 py-2">Commenter Email</th>
              <th className="border border-gray-600 px-4 py-2">Comment</th>
              <th className="border border-gray-600 px-4 py-2">Feedback</th>
              <th className="border border-gray-600 px-4 py-2">Post ID</th>
              <th className="border border-gray-600 px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => (
              <tr key={report._id} className="hover:bg-gray-700">
                <td className="border border-gray-600 px-4 py-2 break-all">{report.email}</td>
                <td
                  className="border border-gray-600 px-4 py-2 break-words max-w-xs truncate"
                  title={report.comment}
                >
                  {report.comment?.length > 50
                    ? report.comment.slice(0, 50) + "..."
                    : report.comment}
                </td>
                <td className="border border-gray-600 px-4 py-2">{report.feedback}</td>
                <td className="border border-gray-600 px-4 py-2 break-all">{report.postId}</td>
                <td className="border border-gray-600 px-4 py-2 space-x-2">
                  {actions.map(({ label, value }) => (
                    <button
                      key={value}
                      disabled={handleActionMutation.isLoading}
                      onClick={() => handleActionClick(report._id, value)}
                      className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {label}
                    </button>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminReportsPage;
