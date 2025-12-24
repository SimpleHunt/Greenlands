"use client";

import { useState, useEffect } from 'react';
import { User, Report } from '@/app/page';
import { supabase } from '@/lib/supabase';
import { Header } from '@/components/Header';
import { ProfilePage } from '@/components/ProfilePage';
import { ReviewReportModal } from '@/components/ReviewReportModal';
import { FileText, Clock, CheckCircle } from 'lucide-react';
import Footer from './Footer';
import { CustomerStatusModal } from './CustomerStatusModal';

interface BDMDashboardProps {
  user: User;
  onLogout: () => void;
}

export function BDMDashboard({ user, onLogout }: BDMDashboardProps) {
  const [activeTab, setActiveTab] = useState<'reports' | 'profile'>('reports');
  const [reports, setReports] = useState<Report[]>([]);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [customerStatusReport, setCustomerStatusReport] = useState<Report | null>(null);
  const [bdmList, setBdmList] = useState<{ id: string; name: string }[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'done'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
    fetchBDMs();
    
    
    const subscription = supabase
      .channel('all_reports_changes')
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: 'reports'
        }, 
        () => {
          fetchReports();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const fetchReports = async () => {
    const { data, error } = await supabase
      .from('reports')
      .select('*')
      .eq("bdm_id", user.id)
      .order('created_at', { ascending: false });

    if (data && !error) {
      setReports(data as Report[]);
    }
    setLoading(false);
  };

  const fetchBDMs = async () => {
  const { data, error } = await supabase
    .from("users")
    .select("id, name, role")
    .eq("role", "bdm"); 

  if (data && !error) {
    setBdmList(data as any);
  }
};

const handleTransfer = async (reportId: string, newBdmId: string) => {
  const { data, error } = await supabase
    .from("reports")
    .update({
      bdm_id: newBdmId,
      status: "pending", 
      updated_at: new Date().toISOString()
    })
    .eq("id", reportId)
    .select()
    .single();

  if (error) {
    alert("Failed to transfer report: " + error.message);
    return;
  }

  alert("Report transferred successfully!");

 
  setReports((prev) =>
    prev.filter((r) => r.id !== reportId)
  );

  setSelectedReport(null);
};

  const pendingReports = reports.filter((r) => r.status === 'pending');
  const doneReports = reports.filter((r) => r.status !== 'pending');

  const filteredReports = 
    filter === 'pending' ? pendingReports :
    filter === 'done' ? doneReports :
    reports;

    const handleCustomerStatusSave = async (
  reportId: string,
  customer_status: string,
  inside_sales_feedback: string
) => {
  await supabase
    .from("reports")
    .update({
      customer_status,
      inside_sales_feedback,
      updated_at: new Date().toISOString(),
    })
    .eq("id", reportId);

  fetchReports();
  setCustomerStatusReport(null);
};

  const handleReview = async (
     reportId: string,
      status: "pending" |"accepted" | "rejected" | "rescheduled",
      remarks: string | null,
      rescheduled_date: string | null,
      rescheduled_time: string | null,
      customer_status: string,
      inside_sales_feedback: string
) => {
    const { data, error } = await supabase
      .from('reports')
      .update({
        status,
        bdm_remarks: remarks || null,
        rescheduled_date: rescheduled_date || null,
        rescheduled_time: rescheduled_time  || null,
        reviewed_by_name: user.name,
        customer_status: customer_status || null,           
        inside_sales_feedback: inside_sales_feedback || null, 
        updated_at: new Date().toISOString()
      })
      .eq('id', reportId)
      .select()
      .single();

    if (data && !error) {
      setReports(reports.map((r) =>  r.id === reportId
      ? {
          ...r,
          status,
          ...(customer_status
            ? {
                customer_status,
                inside_sales_feedback,
              }
            : {}),
        }
      : r
  )
);
      setSelectedReport(null);
    } else {
      alert('Error updating report: ' + error?.message);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'accepted':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'rescheduled':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <Header user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex gap-6 border-b mb-6 overflow-x-auto whitespace-nowrap">
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-6 py-3 border-b-2 transition-colors ${
              activeTab === 'reports'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Appointment
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-3 border-b-2 transition-colors ${
              activeTab === 'profile'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Profile
          </button>
        </div>

        {activeTab === 'reports' && (
          <div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <p className="text-gray-600 mb-1">Total Appointments</p>
                <p className="text-gray-900">{reports.length}</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-yellow-600" />
                  </div>
                </div>
                <p className="text-gray-600 mb-1">Pending Review</p>
                <p className="text-gray-900">{pendingReports.length}</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <p className="text-gray-600 mb-1">Reviewed</p>
                <p className="text-gray-900">{doneReports.length}</p>
              </div>
            </div>

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-gray-900">All Appointment</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    filter === 'all'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('pending')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    filter === 'pending'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Pending
                </button>
                <button
                  onClick={() => setFilter('done')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    filter === 'done'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Done
                </button>
              </div>
            </div>

            <div className="space-y-4">
                {filteredReports.map((report) => (
                  <div
                    key={report.id}
                    className={`bg-white rounded-xl shadow-sm border-2 ${getStatusColor(
                      report.status
                    )} p-4 sm:p-6`}
                  >
                    <div className="flex flex-col gap-3">

                      {/* HEADER */}
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div className="flex flex-col gap-1 text-sm sm:text-base wrap-break-words">
                          <h3 className="text-gray-900 font-semibold">Farm Name: {report.farm_name}</h3>
                          <p className="text-gray-900"><b>Customer Name: </b>{report.name}</p>
                          <p className="text-gray-900"><b>Customer Number: </b>{report.contact_number}</p>
                          <p className="text-gray-900 wrap-break-words"><b>Address: </b>{report.address}</p>
                          <p className="text-gray-900"><b>Scheduled Date & Time: </b>
                            {report.scheduled_date} • {report.scheduled_time}
                          </p>
                        </div>

                        

                        <span
                          className={`self-start sm:self-center px-3 py-1 rounded-full text-xs sm:text-sm capitalize ${getStatusColor(
                            report.status
                          )}`}
                        >
                          {report.status}
                        </span>
                        {report.status === "accepted" && report.customer_status === null && (
                            <button
                              onClick={() => setCustomerStatusReport(report)}
                              className="mt-4 bg-green-600 text-white px-5 py-2 rounded-lg"
                            >
                              Update Customer Status
                            </button>
                          )}
                      </div>

                      {/* DESCRIPTION */}
                      <p className="text-gray-600 text-sm wrap-break-words">
                        <b>Description: </b> {report.description}
                      </p>

                      {/* META */}
                      <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 text-xs sm:text-sm text-gray-500">
                        <span>Sales Appointment: {report.inside_sales_name}</span>
                        <span>Created: {new Date(report.created_at).toLocaleDateString()}</span>
                      </div>

                      {/* BDM FEEDBACK */}
                      {report.bdm_remarks && (
                        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 sm:p-4 text-sm">
                          <p className="text-indigo-900 font-medium mb-1">Your Feedback</p>
                          <p className="text-indigo-700">
                            Rescheduled Date: {report.rescheduled_date}
                          </p>
                          <p className="text-indigo-700">
                            Rescheduled Time: {report.rescheduled_time}
                          </p>
                          <p className="text-indigo-700 `wrap-break-word">
                            Remarks: {report.bdm_remarks}
                          </p>
                        </div>
                      )}

                      {/* ACTION */}
                      {report.status === "pending" && (
                        <button
                          onClick={() => setSelectedReport(report)}
                          className="w-full sm:w-auto bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                          Review Appointment
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {filteredReports.length === 0 && (
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 sm:p-12 text-center">
                    <FileText className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-gray-900 mb-2">No Appointment found</h3>
                    <p className="text-gray-600 text-sm">
                      {filter === "pending" && "All reports have been reviewed"}
                      {filter === "done" && "No reviewed reports yet"}
                      {filter === "all" && "No reports available"}
                    </p>
                  </div>
                )}
              </div>

          </div>
        )}

        {activeTab === 'profile' && <ProfilePage user={user} />}
      </div>

      {selectedReport && (
        <ReviewReportModal
          report={selectedReport}
           onClose={() => {
              setSelectedReport(null);
              fetchReports(); 
            }}
          onReview={handleReview}
           onTransfer={handleTransfer}  
           bdmList={bdmList} 
        />
      )}

      {customerStatusReport && (
        <CustomerStatusModal
          report={customerStatusReport}
          onClose={() => { setCustomerStatusReport(null);
            fetchReports(); 
          }}
          onSave={handleCustomerStatusSave}
        />
      )}
      <div className="pb-24">
      <Footer/>
      </div>
    </div>
  );
}
