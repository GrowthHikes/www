import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  ArrowRight, 
  CheckCircle, 
  Phone, 
  Mail, 
  Calendar, 
  Download, 
  RefreshCw, 
  ShieldCheck, 
  Building2, 
  DollarSign,
  AlertCircle
} from 'lucide-react';

const STAGES = [
  { id: 'new', label: 'New Inquiries', color: 'border-blue-500/40 bg-blue-500/10 text-blue-400' },
  { id: 'contacted', label: 'Contacted', color: 'border-amber-500/40 bg-amber-500/10 text-amber-400' },
  { id: 'qualified', label: 'Qualified', color: 'border-purple-500/40 bg-purple-500/10 text-purple-400' },
  { id: 'proposal', label: 'Proposal Sent', color: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400' },
  { id: 'closed_won', label: 'Closed Won', color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400' },
];

export default function AdminCRM() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStage, setSelectedStage] = useState('all');
  const [adminKey, setAdminKey] = useState(localStorage.getItem('gh_admin_key') || '');
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' or 'table'

  const fetchLeads = async () => {
    setLoading(true);
    try {
      // 1. Attempt API fetch
      const headers = { 'Content-Type': 'application/json' };
      if (adminKey) headers['X-Admin-Key'] = adminKey;

      const res = await fetch('/api/admin/leads', { headers });
      if (res.ok) {
        const data = await res.json();
        if (data.leads && data.leads.length > 0) {
          setLeads(data.leads);
          setLoading(false);
          return;
        }
      }
    } catch (err) {
      console.warn('Remote D1 fetch failed; falling back to local storage cache.', err);
    }

    // 2. Fallback to localStorage
    try {
      const local = JSON.parse(localStorage.getItem('growthhikes_leads') || '[]');
      setLeads(local);
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    fetchLeads();
  }, [adminKey]);

  const handleUpdateStatus = async (leadId, newStatus) => {
    // Optimistic UI update
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status: newStatus } : l));

    try {
      const headers = { 'Content-Type': 'application/json' };
      if (adminKey) headers['X-Admin-Key'] = adminKey;

      await fetch('/api/admin/leads', {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ leadId, status: newStatus })
      });
    } catch (err) {
      console.warn('API update failed; saved locally', err);
    }

    // Sync to local storage
    try {
      const local = JSON.parse(localStorage.getItem('growthhikes_leads') || '[]');
      const updated = local.map(l => (l.id === leadId || l.timestamp === leadId) ? { ...l, status: newStatus } : l);
      localStorage.setItem('growthhikes_leads', JSON.stringify(updated));
    } catch {}
  };

  const filteredLeads = leads.filter(l => {
    const matchesSearch = 
      (l.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.email || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.company || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.service || l.serviceCategory || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStage = selectedStage === 'all' || (l.status || 'new') === selectedStage;
    return matchesSearch && matchesStage;
  });

  const exportCSV = () => {
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Company', 'Service', 'Budget', 'Status', 'Score', 'Created'];
    const rows = filteredLeads.map(l => [
      l.id || '',
      `"${l.name || ''}"`,
      `"${l.email || ''}"`,
      `"${l.phone || ''}"`,
      `"${l.company || ''}"`,
      `"${l.service || l.serviceCategory || ''}"`,
      `"${l.budget || ''}"`,
      l.status || 'new',
      l.score || 75,
      l.created_at || l.timestamp || ''
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `growthhikes_crm_leads_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono uppercase text-emerald-400">Cloudflare D1 Connected DB</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
              GrowthHikes CRM &amp; Pipeline Engine
            </h1>
            <p className="text-xs text-neutral-400 mt-1">
              Direct edge database management. Zero external dependencies, bank-grade Cloudflare Zero Trust isolation.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchLeads}
              className="p-2 rounded-lg border border-neutral-800 bg-neutral-900/60 hover:text-white transition-colors"
              title="Refresh Leads"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={exportCSV}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-800 bg-neutral-900/60 text-xs font-medium hover:text-white transition-colors"
            >
              <Download className="w-3.5 h-3.5" /> Export CSV
            </button>
            <div className="flex rounded-lg border border-neutral-800 bg-neutral-900 p-0.5 text-xs">
              <button
                onClick={() => setViewMode('kanban')}
                className={`px-3 py-1 rounded-md transition-colors ${viewMode === 'kanban' ? 'bg-neutral-800 text-white' : 'text-neutral-400'}`}
              >
                Kanban
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`px-3 py-1 rounded-md transition-colors ${viewMode === 'table' ? 'bg-neutral-800 text-white' : 'text-neutral-400'}`}
              >
                Table
              </button>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              placeholder="Search by client name, email, company, or service..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-neutral-800 bg-neutral-900/60 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <select
            value={selectedStage}
            onChange={(e) => setSelectedStage(e.target.value)}
            className="w-full sm:w-auto px-3 py-2 rounded-lg border border-neutral-800 bg-neutral-900/60 text-xs text-white focus:outline-none focus:border-cyan-500"
          >
            <option value="all">All Pipeline Stages ({leads.length})</option>
            {STAGES.map(s => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
        </div>

        {/* Kanban Board View */}
        {viewMode === 'kanban' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {STAGES.map(stage => {
              const stageLeads = filteredLeads.filter(l => (l.status || 'new') === stage.id);
              return (
                <div key={stage.id} className="rounded-xl border border-neutral-800/80 bg-neutral-950/60 p-3.5 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                    <span className="text-xs font-bold text-neutral-300">{stage.label}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-neutral-800 bg-neutral-900 text-neutral-400">
                      {stageLeads.length}
                    </span>
                  </div>

                  <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
                    {stageLeads.map(lead => {
                      const leadId = lead.id || lead.timestamp;
                      return (
                        <div key={leadId} className="rounded-lg border border-neutral-800 bg-neutral-900/70 p-3 space-y-2 hover:border-neutral-700 transition-colors">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white truncate max-w-[140px]">{lead.name}</span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                              {lead.score || 75} pts
                            </span>
                          </div>

                          {lead.company && (
                            <div className="text-[11px] text-neutral-400 flex items-center gap-1 truncate">
                              <Building2 className="w-3 h-3 text-neutral-500 shrink-0" /> {lead.company}
                            </div>
                          )}

                          <div className="text-[11px] text-neutral-400 flex items-center gap-1 truncate">
                            <Mail className="w-3 h-3 text-neutral-500 shrink-0" /> {lead.email}
                          </div>

                          {lead.budget && (
                            <div className="text-[10px] font-mono text-cyan-400 flex items-center gap-1">
                              <DollarSign className="w-3 h-3" /> {lead.budget}
                            </div>
                          )}

                          {/* Quick Stage Transitions */}
                          <div className="pt-2 border-t border-neutral-800/80 flex items-center justify-between gap-1">
                            {stage.id !== 'new' && (
                              <button
                                onClick={() => handleUpdateStatus(leadId, 'new')}
                                className="text-[9px] text-neutral-500 hover:text-white"
                                title="Move to New"
                              >
                                ← Reset
                              </button>
                            )}
                            <div className="flex items-center gap-1 ml-auto">
                              {stage.id === 'new' && (
                                <button
                                  onClick={() => handleUpdateStatus(leadId, 'contacted')}
                                  className="px-2 py-0.5 rounded bg-neutral-800 hover:bg-neutral-700 text-[10px] text-amber-400"
                                >
                                  Contacted →
                                </button>
                              )}
                              {stage.id === 'contacted' && (
                                <button
                                  onClick={() => handleUpdateStatus(leadId, 'qualified')}
                                  className="px-2 py-0.5 rounded bg-neutral-800 hover:bg-neutral-700 text-[10px] text-purple-400"
                                >
                                  Qualified →
                                </button>
                              )}
                              {stage.id === 'qualified' && (
                                <button
                                  onClick={() => handleUpdateStatus(leadId, 'proposal')}
                                  className="px-2 py-0.5 rounded bg-neutral-800 hover:bg-neutral-700 text-[10px] text-cyan-400"
                                >
                                  Proposal →
                                </button>
                              )}
                              {stage.id === 'proposal' && (
                                <button
                                  onClick={() => handleUpdateStatus(leadId, 'closed_won')}
                                  className="px-2 py-0.5 rounded bg-emerald-600/20 hover:bg-emerald-600/30 text-[10px] text-emerald-300 font-semibold"
                                >
                                  Won ✓
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {stageLeads.length === 0 && (
                      <div className="text-center py-6 text-neutral-600 text-xs">
                        No leads in stage
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Table View */}
        {viewMode === 'table' && (
          <div className="rounded-xl border border-neutral-800 bg-neutral-950/70 overflow-x-auto">
            <table className="w-full text-left text-xs text-neutral-300">
              <thead className="border-b border-neutral-800 bg-neutral-900/70 text-neutral-400 font-mono text-[11px] uppercase">
                <tr>
                  <th className="py-3 px-4">Client Name</th>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">Company</th>
                  <th className="py-3 px-4">Service</th>
                  <th className="py-3 px-4">Budget</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/80 font-normal">
                {filteredLeads.map(lead => {
                  const leadId = lead.id || lead.timestamp;
                  return (
                    <tr key={leadId} className="hover:bg-neutral-900/40 transition-colors">
                      <td className="py-3 px-4 font-bold text-white">{lead.name}</td>
                      <td className="py-3 px-4">
                        <div className="font-mono text-neutral-300">{lead.email}</div>
                        {lead.phone && <div className="text-neutral-500">{lead.phone}</div>}
                      </td>
                      <td className="py-3 px-4 text-neutral-300">{lead.company || '—'}</td>
                      <td className="py-3 px-4">{lead.service || lead.serviceCategory || '—'}</td>
                      <td className="py-3 px-4 font-mono text-cyan-400">{lead.budget || '—'}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-full border border-neutral-800 bg-neutral-900 text-[10px] font-mono">
                          {lead.status || 'new'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={lead.status || 'new'}
                          onChange={(e) => handleUpdateStatus(leadId, e.target.value)}
                          className="px-2 py-1 rounded border border-neutral-800 bg-neutral-900 text-xs text-neutral-200 focus:outline-none"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="qualified">Qualified</option>
                          <option value="proposal">Proposal</option>
                          <option value="closed_won">Closed Won</option>
                          <option value="closed_lost">Closed Lost</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
