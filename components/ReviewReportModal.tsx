"use client";

import { useState } from 'react';
import { Report } from '../app/page';
import { X, CheckCircle, XCircle, Calendar, Share2 } from 'lucide-react';

interface ReviewReportModalProps {
  report: Report;
  onClose: () => void;
  onReview: (
    reportId: string, 
    status: 'pending' | 'accepted' | 'rejected' | 'rescheduled',
     remarks: string | null,
    rescheduled_date: string | null,
    rescheduled_time: string | null, 
    customer_status:string,
    inside_sales_feedback:string,) => void;

   

  onTransfer:(reportId: string, newBdmId: string)=>void;
  bdmList: { id: string; name: string }[];
}

export function ReviewReportModal({ report, onClose, onReview,onTransfer,bdmList }: ReviewReportModalProps) {
  const [status, setStatus] = useState<
  'pending' | 'accepted' | 'rejected' | 'rescheduled'
>(report.status);
  const [remarks, setRemarks] = useState('');
  const [rescheduled_date, setRescheduledDate] = useState('');
  const [rescheduled_time, setRescheduledtime] = useState('');
  const [customer_status, setCustomerStatus] = useState('');
  const [inside_sales_feedback, setInsideSalesFeedback] = useState('');

  // Transfer State
  const [showTransferBox, setShowTransferBox] = useState(false);
  const [selectedBdm, setSelectedBdm] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
     if (
      (status === "rescheduled" || status === "rejected") &&
      !remarks
    ) {
      alert("Please enter remarks");
      return;
    }

    if (
      status === "rescheduled" &&
      (!rescheduled_date || !rescheduled_time)
    ) {
      alert("Please fill all reschedule fields");
      return;
    }
    // // ✅ validation for accepted
    // if (status === "accepted") {
    //   if (!customer_status || !inside_sales_feedback) {
    //     alert("Please fill Customer Status & Inside Sales Feedback");
    //     return;
    //   }
    // }
    //alert(customer_status);
    onReview(report.id, 
      status ,
      remarks,
      status === "rescheduled" ? rescheduled_date : null,
      status === "rescheduled" ? rescheduled_time : null,
      customer_status,inside_sales_feedback,);
  };

   const handleTransferSubmit = () => {
    if (!selectedBdm) return alert("Please select a BDM");
    
    //console.log(report.id, selectedBdm);
    onTransfer(report.id, selectedBdm);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-gray-900">Review Appointment</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-gray-900 mb-2">Farm Name:   <span className="text-gray-600" >{report.farm_name}</span></h3>
                <h3 className="text-gray-900 mb-2">Customer Name:   <span className="text-gray-600" >{report.name}</span></h3>
                <h3 className="text-gray-900 mb-2">Customer Number: <span className="text-gray-600" >{report.contact_number}</span></h3>
                <h3 className="text-gray-900 mb-2">Address: <span className="text-gray-600" >{report.address}</span></h3>
                <h3 className="text-gray-900 mb-2">Scheduled Date: <span className="text-gray-600" >{report.scheduled_date}</span></h3>
                <h3 className="text-gray-900 mb-2">Scheduled Time: <span className="text-gray-600" >{report.scheduled_time}</span></h3>
                <h3 className="text-gray-900 mb-2">Cab Required: <span className="text-gray-600" >{report.cab_required}</span></h3>
                <h3 className="text-gray-900 mb-2">Food required: <span className="text-gray-600" >{report.food_required}</span></h3>
                <h3 className="text-gray-900 mb-2">No of Peoples: <span className="text-gray-600" >{report.no_of_people}</span></h3>
                <h3 className="text-gray-900 mb-2">Lead Source: <span className="text-gray-600" >{report.lead_source}</span></h3>
                <p className="text-gray-900 mb-3">Description: <span className="text-gray-600" >{report.description}</span></p>
             {/* TRANSFER BUTTON */}
         
            <button
              type="button"
              onClick={() => setShowTransferBox(!showTransferBox)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-yellow-500 text-white rounded-lg"
            >
              <Share2 className="w-5 h-5" />
              Transfer Report to Another BDM
            </button>
         

          {/* TRANSFER BOX */}
          {showTransferBox && (
            <div className="border p-4 rounded-lg bg-yellow-50 space-y-4">
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                value={selectedBdm}
                onChange={(e) => setSelectedBdm(e.target.value)}
              >
                <option value="">Select BDM</option>
                {bdmList.map((bdm) => (
                  <option key={bdm.id} value={bdm.id}>
                    {bdm.name}
                  </option>
                ))}
              </select>

              <button
                onClick={handleTransferSubmit}
                className="w-full px-4 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
              >
                Transfer Now
              </button>
            </div>
          )} 
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>Sales Rep: {report.inside_sales_name}</span>
              <span>•</span>
              <span>Created: {new Date(report.created_at).toLocaleDateString()}</span>
            </div>
          </div>

          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div>
              <label className="block text-gray-700 mb-3">
                Feedback Status *
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setStatus('accepted')}
                  className={`flex items-center gap-3 p-4 border-2 rounded-lg transition-all ${
                    status === 'accepted'
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-green-300'
                  }`}
                >
                  <CheckCircle className={`w-6 h-6 ${status === 'accepted' ? 'text-green-600' : 'text-gray-400'}`} />
                  <div className="text-left">
                    <p className="text-gray-900">Accepted</p>
                    <p className="text-gray-600 text-sm">Approve report</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setStatus('rescheduled')}
                  className={`flex items-center gap-3 p-4 border-2 rounded-lg transition-all ${
                    status === 'rescheduled'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <Calendar className={`w-6 h-6 ${status === 'rescheduled' ? 'text-blue-600' : 'text-gray-400'}`} />
                  <div className="text-left">
                    <p className="text-gray-900">Reschedule</p>
                    <p className="text-gray-600 text-sm">Follow up later</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setStatus('rejected')}
                  className={`flex items-center gap-3 p-4 border-2 rounded-lg transition-all ${
                    status === 'rejected'
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-200 hover:border-red-300'
                  }`}
                >
                  <XCircle className={`w-6 h-6 ${status === 'rejected' ? 'text-red-600' : 'text-gray-400'}`} />
                  <div className="text-left">
                    <p className="text-gray-900">Rejected</p>
                    <p className="text-gray-600 text-sm">Decline report</p>
                  </div>
                </button>
              </div>
            </div>
              

            {status === "rescheduled" && (
              <>
                <div>
                  <label className="block text-gray-700 mb-2">
                    Rescheduled Date *
                  </label>
                  <input
                    type="date"
                    value={rescheduled_date}
                    onChange={(e) => setRescheduledDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Rescheduled Time *
                  </label>
                  <input
                    type="time"
                    value={rescheduled_time}
                    onChange={(e) => setRescheduledtime(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    required
                  />
                </div>
              </>
            )}

            {(status === "rescheduled" || status === "rejected") && (
              <div>
                <label className="block text-gray-700 mb-2">
                  Remarks *
                </label>
                <textarea
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg min-h-32 focus:ring-2 focus:ring-indigo-500"
                  placeholder={
                    status === "rejected"
                      ? "Reason for rejection"
                      : "Provide reschedule reason"
                  }
                  required
                />
              </div>
            )}


            
         
            
           



            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Submit Review
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
