import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hook/useAxiosSecure";
import Swal from "sweetalert2";

const feedbackOptions = [
  "Spam or misleading",
  "Harassment or hate speech",
  "Off-topic or irrelevant",
];

const CommentsPage = () => {
  const { postId } = useParams();
  const axiosSecure = useAxiosSecure();
  const [selectedFeedback, setSelectedFeedback] = useState({});
  const [reported, setReported] = useState({});
  const [modalComment, setModalComment] = useState(null);

  const { data: comments = [] } = useQuery({
    queryKey: ["comments", postId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/comments/${postId}`);
      return res.data;
    },
  });
  
  

  const handleFeedbackChange = (commentId, value) => {
    setSelectedFeedback((prev) => ({ ...prev, [commentId]: value }));
  };

  const handleReport = async (comment) => {
    try {
      await axiosSecure.post("/reports", {
        commentId: comment._id,
        email: comment.email,
        feedback: selectedFeedback[comment._id],
        comment: comment.text,
        email: comment.email,
        postId,
      });

      setReported((prev) => ({ ...prev, [comment._id]: true }));
      Swal.fire("Reported", "The comment has been reported.", "success");
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to report comment.", "error");
    }
  };

  const renderCommentPreview = (comment) => {
  if (!comment || typeof comment !== "string") return "";

  if (comment.length > 20) {
    return (
      <>
        {comment.slice(0, 20)}...
        <button onClick={() => handleReadMore(comment)} className="text-blue-500 ml-1">
          Read More
        </button>
      </>
    );
  }
  return comment;
};

  return (
    <div className="max-w-6xl mx-auto p-4 text-white">
      <h2 className="text-2xl font-semibold mb-6 text-center">Comments</h2>
      <div className="overflow-x-auto">
        <table className="table w-full border border-gray-700 text-white">
          <thead className="bg-gray-800 text-gray-200">
            <tr>
              <th className="p-2 border border-gray-700">Email</th>
              <th className="p-2 border border-gray-700">Comment</th>
              <th className="p-2 border border-gray-700">Feedback</th>
              <th className="p-2 border border-gray-700">Report</th>
            </tr>
          </thead>
          <tbody>
            {comments.map((cmt) => (
              <tr key={cmt._id} className="border-t border-gray-700">
                <td className="p-2 border border-gray-700">{cmt.userEmail}</td>
                <td className="p-2 border border-gray-700">
                  {renderCommentPreview(cmt.comment, cmt._id)}
                </td>
                <td className="p-2 border border-gray-700">
                  <select
                    className="bg-gray-900 border border-gray-600 text-white rounded px-2 py-1"
                    onChange={(e) =>
                      handleFeedbackChange(cmt._id, e.target.value)
                    }
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select feedback
                    </option>
                    {feedbackOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="p-2 border border-gray-700">
                  <button
                    disabled={!selectedFeedback[cmt._id] || reported[cmt._id]}
                    onClick={() => handleReport(cmt)}
                    className={`px-3 py-1 rounded text-white ${
                      !selectedFeedback[cmt._id] || reported[cmt._id]
                        ? "bg-gray-600 cursor-not-allowed"
                        : "bg-red-600 hover:bg-red-700"
                    }`}
                  >
                    {reported[cmt._id] ? "Reported" : "Report"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal for full comment */}
      {modalComment && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-gray-900 text-white p-6 rounded shadow-lg max-w-md w-full">
            <h3 className="text-lg font-semibold mb-2">Full Comment</h3>
            <p className="mb-4">{modalComment}</p>
            <button
              onClick={() => setModalComment(null)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentsPage;
