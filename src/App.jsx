import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import { 
  Search, Plus, Trash2, Edit3, LogOut, 
  LayoutDashboard, User, Briefcase, CheckCircle 
} from 'lucide-react';

const App = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Exactly matching your SQL Table structure
  const initialFormState = {
    full_name: '',
    service: 'website development',
    passport_type: 'new passport',
    appointment_date: '',
    birth_date: '',
    phone_number: '',
    address: '',
    passport_status: 'Not started',
    application_number: '',
    amount_money: '',
    date_of_issue: '',
    gender: 'Male',
    served_by: '',
    marital_status: 'single',
    immigration_place: '',
    work_type: ''
  };

  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    fetchCustomers();
  }, []);

  async function fetchCustomers() {
    setLoading(true);
    let { data, error } = await supabase.from('customers').select('*').order('created_at', { ascending: false });
    if (!error) setCustomers(data);
    setLoading(false);
  }

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);

    // FIX: Convert empty strings to null so PostgreSQL doesn't throw date/number errors
    const submissionData = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [key, value === "" ? null : value])
    );

    const { error } = await supabase.from('customers').insert([submissionData]);
    
    if (error) {
      alert("Error: " + error.message);
    } else {
      alert("Registration Successful!");
      setFormData(initialFormState);
      fetchCustomers();
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this record?")) {
      await supabase.from('customers').delete().eq('id', id);
      fetchCustomers();
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6 hidden lg:flex flex-col fixed h-full">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-blue-600 p-2 rounded-lg"><LayoutDashboard size={20} /></div>
          <span className="text-lg font-bold tracking-tight">AdminPanel</span>
        </div>
        <nav className="space-y-2">
          <div className="flex items-center gap-3 p-3 bg-blue-600 rounded-xl font-medium"><User size={18} /> Customers</div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-64 p-6 md:p-10">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800">New Customer Registration</h1>
          <p className="text-slate-500">Ensure all information matches the official documents.</p>
        </header>

        {/* 17-Field Registration Form */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 mb-10 overflow-hidden">
          <div className="bg-slate-50 px-6 py-3 border-b border-slate-200">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Entry Form</span>
          </div>
          
          <form onSubmit={handleSave} className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              
              {/* Row 1 */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Full Name *</label>
                <input type="text" className="form-input" required value={formData.full_name} 
                  onChange={e => setFormData({...formData, full_name: e.target.value})} placeholder="Full legal name" />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Service</label>
                <select className="form-input" value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})}>
                  {['website development', 'Smm', 'passport', 'Real estate', 'Training', 'Travel'].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Passport Type</label>
                <select className="form-input" value={formData.passport_type} onChange={e => setFormData({...formData, passport_type: e.target.value})}>
                  {['new passport', 'expired passport', 'damaged passport', 'lost/stolen passport', 'change of passport data', 'applicant is under 18'].map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Passport Status</label>
                <select className="form-input font-bold text-blue-600" value={formData.passport_status} onChange={e => setFormData({...formData, passport_status: e.target.value})}>
                  {['Not started', 'in progress', 'Done'].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {/* Row 2 */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Appointment Date</label>
                <input type="date" className="form-input" value={formData.appointment_date} onChange={e => setFormData({...formData, appointment_date: e.target.value})} />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Birth Date</label>
                <input type="date" className="form-input" value={formData.birth_date} onChange={e => setFormData({...formData, birth_date: e.target.value})} />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Date of Issue</label>
                <input type="date" className="form-input" value={formData.date_of_issue} onChange={e => setFormData({...formData, date_of_issue: e.target.value})} />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Phone Number</label>
                <input type="text" className="form-input" value={formData.phone_number} onChange={e => setFormData({...formData, phone_number: e.target.value})} placeholder="+251..." />
              </div>

              {/* Row 3 */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Application Number</label>
                <input type="text" className="form-input" value={formData.application_number} onChange={e => setFormData({...formData, application_number: e.target.value})} placeholder="APP-123" />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Amount of Money</label>
                <input type="number" step="0.01" className="form-input" value={formData.amount_money} onChange={e => setFormData({...formData, amount_money: e.target.value})} placeholder="0.00" />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Gender</label>
                <select className="form-input" value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Marital Status</label>
                <select className="form-input" value={formData.marital_status} onChange={e => setFormData({...formData, marital_status: e.target.value})}>
                  <option value="single">Single</option>
                  <option value="married">Married</option>
                </select>
              </div>

              {/* Row 4 */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Immigration Place</label>
                <input type="text" className="form-input" value={formData.immigration_place} onChange={e => setFormData({...formData, immigration_place: e.target.value})} />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Work Type</label>
                <input type="text" className="form-input" value={formData.work_type} onChange={e => setFormData({...formData, work_type: e.target.value})} />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Served By</label>
                <input type="text" className="form-input" value={formData.served_by} onChange={e => setFormData({...formData, served_by: e.target.value})} />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Address</label>
                <input type="text" className="form-input" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button type="submit" disabled={loading} className="w-full md:w-auto px-12 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2">
                {loading ? 'Processing...' : <><CheckCircle size={18}/> Submit Registration</>}
              </button>
            </div>
          </form>
        </section>

        {/* Database List */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <h3 className="font-bold text-slate-800">Registered Customers</h3>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
              <input type="text" placeholder="Search by name..." className="w-full pl-10 pr-4 py-2 border rounded-xl bg-slate-50 text-sm focus:ring-2 focus:ring-blue-500 outline-none" onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black">
                <tr>
                  <th className="px-6 py-4">Full Name</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">App Number</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customers.filter(c => c.full_name.toLowerCase().includes(searchTerm.toLowerCase())).map(c => (
                  <tr key={c.id} className="hover:bg-blue-50/50 transition">
                    <td className="px-6 py-4 font-bold text-slate-700">{c.full_name}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${c.passport_status === 'Done' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {c.passport_status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-400 text-xs font-mono">{c.application_number || '-'}</td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => handleDelete(c.id)} className="text-slate-300 hover:text-red-500 transition"><Trash2 size={16}/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <style>{`
        .form-input {
          width: 100%;
          padding: 0.75rem 1rem;
          background-color: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 0.75rem;
          font-size: 0.875rem;
          transition: all 0.2s;
          outline: none;
        }
        .form-input:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
          background-color: #ffffff;
        }
      `}</style>
    </div>
  );
};

export default App;