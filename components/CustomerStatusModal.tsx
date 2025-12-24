"use client";

import { useState } from "react";
import { Report } from "@/app/page";
import { X } from "lucide-react";

interface Props {
  report: Report;
  onClose: () => void;
  onSave: (reportId: string, customer_status: string, inside_sales_feedback: string) => void;
}

export function CustomerStatusModal({ report, onClose, onSave }: Props) {
  const [customerStatus, setCustomerStatus] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = () => {
    if (!customerStatus || !feedback) {
      alert("All fields required");
      return;
    }
    onSave(report.id, customerStatus, feedback);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-full max-w-md p-6 space-y-4">
        <div className="flex justify-between">
          <h2 className="font-semibold">Update Customer Status</h2>
          <button onClick={onClose}><X /></button>
        </div>

        <select
          className="w-full border p-3 rounded"
          onChange={(e) => setCustomerStatus(e.target.value)}
        >
          <option value="">Select Status</option>
          <option value="Re-Visit">Re-Visit</option>
          <option value="Token Advance Paid">Token Advance Paid</option>
          <option value="Not Interested">Not Interested</option>
          <option value="Legal Document Submitted">Legal Document Submitted</option>
          <option value="Awaiting Customer Response">Awaiting Customer Response</option>
          <option value="Future Sales">Future Sales</option>
          <option value="Partial Payment">Partial Payment</option>
          <option value="Full Payment">Full Payment</option>
        </select>

        <textarea
          className="w-full border p-3 rounded min-h-28"
          placeholder="Inside Sales Feedback"
          onChange={(e) => setFeedback(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 text-white py-3 rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
}
