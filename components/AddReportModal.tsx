"use client";

import { useState } from 'react';
import {  X } from 'lucide-react';

interface AddReportModalProps {
  onClose: () => void;
  onAdd: (report: { 
  farm_name: string;
  name: string;
  contact_number: string;
  address: string;
  description: string;

  inside_sales_id: string;
  inside_sales_name: string;

  scheduled_date:string;
  scheduled_time:string;

  lead_source:string;
  no_of_people:string;
  food_required:string;
  cab_required:string;
  bdm_id:string;

  created_at: string;  
  updated_at: string;
    }) => void;
  bdmList:{id:string;name:string}[];
}

export function AddReportModal({ onClose, onAdd,bdmList }: AddReportModalProps) {
  const [formData, setFormData] = useState({
    farm_name: '',
    name:'',
    contact_number:'',
    address:'',
    description: '',
    lead_source:'',
   

    scheduled_date: '',
    scheduled_time: '',
    inside_sales_id: '',
  inside_sales_name: '',

    no_of_people:'',
    food_required:'',
    cab_required:'',

    bdm_id: "",
    created_at: '',
  updated_at: '',

  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    //console.log(formData)
    onAdd(formData);
  };


  return (
    <div className="fixed  inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white  max-w-2xl max-h-[90vh] overflow-y-auto  w-full rounded-xl">
        <div className="border-b border-gray-200 px-2 py-2 flex items-center justify-between">
          <h2 className="text-gray-900">Create New Appointment</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label htmlFor="company_name" className="block text-gray-700 mb-2">
              Farm Name *
            </label>
            <input
              id="company_name"
              type="text"
              value={formData.farm_name}
              onChange={(e) => setFormData({ ...formData, farm_name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Enter a Company Name"
              required
            />
          </div>

          <div>
            <label htmlFor="contact_person" className="block text-gray-700 mb-2">
               Customer Name *
            </label>
            <input
              id="contact_person"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Enter a Contact Person Name"
              required
            />
          </div>

          <div>
            <label htmlFor="contact_number" className="block text-gray-700 mb-2">
              Customer Number *
            </label>
            <input
              id="contact_number"
              type="text"
              value={formData.contact_number}
              onChange={(e) => setFormData({ ...formData, contact_number: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Enter a Contact Number"
              required
            />
          </div>

          <div>
            <label htmlFor="schedule-date" className="block text-gray-700 mb-2">
              Site Visit Date *
            </label>
            <input
              id="schedule-date"
              type="Date"
              value={formData.scheduled_date}
              onChange={(e) => setFormData({ ...formData, scheduled_date: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label htmlFor="schedule-time" className="block text-gray-700 mb-2">
              Starting Time *
            </label>
            <input
              id="schedule-time"
              type="time"
              value={formData.scheduled_time}
              onChange={(e) => setFormData({ ...formData, scheduled_time: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          <div>
              <label htmlFor="source" className="block text-gray-700 mb-2">
                 No of People *
              </label>
              <select
                id="source"
                value={formData.no_of_people}
                onChange={(e) => setFormData({ ...formData, no_of_people: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              >
                <option value="">Select No of People</option>
                <option value="1">1</option>
                <option value="2">2</option>
                 <option value="3">3</option>
                <option value="4">4 </option>
                 <option value="5">5</option>
                 <option value="6">6</option>
                <option value="Above 6">Above 6</option>
              </select>
            </div>

          <div>
              <label htmlFor="source" className="block text-gray-700 mb-2">
                 Cab  *
              </label>
              <select
                id="source"
                value={formData.cab_required}
                onChange={(e) => setFormData({ ...formData, cab_required: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              >
                <option value="">Select Cab Options</option>
                <option value="Required">Required</option>
                <option value="Not Required">Not Required</option>
              </select>
            </div>


           <div>
              <label htmlFor="source" className="block text-gray-700 mb-2">
                 Food  *
              </label>
              <select
                id="source"
                value={formData.food_required}
                onChange={(e) => setFormData({ ...formData, food_required: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              >
                <option value="">Select Food Options</option>
                <option value="Required">Required</option>
                <option value="Not Required">Not Required</option>
              </select>
            </div>


          <div>
              <label htmlFor="source" className="block text-gray-700 mb-2">
                Lead Source *
              </label>
              <select
                id="source"
                value={formData.lead_source}
                onChange={(e) => setFormData({ ...formData, lead_source: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              >
                <option value="">Select Lead Source</option>
                <option value="Amey Leads">Amey Leads</option>
                <option value="Activity leads">Activity Leads</option>
                <option value="Corporate leads">Corporate Leads</option>
              </select>
            </div>

           <div>
            <label className="block text-gray-700 mb-2">Assign to BDM *</label>
            <select
              value={formData.bdm_id}
              onChange={(e) =>
                setFormData({ ...formData, bdm_id: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              required
            >
              <option value="">Select BDM</option>
              { bdmList.map((bdm) => (
                <option key={bdm.id} value={bdm.id}>
                  {bdm.name}
                </option>
              ))}
            </select>
          </div>

           <div>
            <label htmlFor="address" className="block text-gray-700 mb-2">
              Address *
            </label>
            <textarea
              id="address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent min-h-32"
              placeholder="Provide address"
              required
            />
          </div>
           


          <div>
            <label htmlFor="description" className="block text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent min-h-32"
              placeholder="Provide detailed information about your sales activities, client interactions, and outcomes"
              required
            />
          </div>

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
              Create Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
