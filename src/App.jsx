import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import UrlForm from './components/UrlForm';
import SuccessCard from './components/SuccessCard';
import UrlTable from './components/UrlTable';
import AnalyticsPanel from './components/AnalyticsPanel';
import HowItWorks from './components/HowItWorks';
import EditModal from './components/EditModal';
import { api } from './services/api';

export default function App() {
  const [urls, setUrls] = useState([]);
  const [latestCreatedUrl, setLatestCreatedUrl] = useState(null);
  const [activeUrl, setActiveUrl] = useState(null);
  const [analyticsData, setAnalyticsData] = useState({ clicks: 0, analytics: [] });
  const [editingItem, setEditingItem] = useState(null);
  const [formError, setFormError] = useState(null);
  const [deleteCandidate, setDeleteCandidate] = useState(null);
  const [editError, setEditError] = useState(null);

  useEffect(() => {
    fetchUrls(true);
  }, []);

  const fetchUrls = async (shouldSelectFirst = false) => {
    try {
      const data = await api.getAllUrls();
      const urlsArray = Array.isArray(data) ? data : data?.data ?? [];
      setUrls(urlsArray);
      
      if (shouldSelectFirst && urlsArray.length > 0) {
        handleSelectAnalytics(urlsArray[0]);
      }
    } catch (error) {
      console.error("Error loading URL list:", error);
    }
  };

  const handleUrlCreated = async (original, alias) => {
    try {
      const freshUrl = await api.createShortUrl(original, alias);
      setLatestCreatedUrl(freshUrl.shortUrl || `http://localhost:5000/${freshUrl.alias || freshUrl.shortCode}`);
      setFormError(null);
      fetchUrls();
    } catch (error) {
      console.error("Error creating shortened endpoint:", error);
      setFormError(error.message || 'Unable to create shortened URL');
    }
  };

  const handleSelectAnalytics = async (item) => {
    if (!item) return;
    setActiveUrl(item);
    try {
      const shortCode = item.alias || item.shortCode || item.shortUrl.split('/').pop();
      const analyticsRes = await api.getAnalytics(shortCode);

      let analyticsList = [];
      if (Array.isArray(analyticsRes)) {
        analyticsList = analyticsRes;
      } else if (Array.isArray(analyticsRes.analytics)) {
        analyticsList = analyticsRes.analytics;
      } else if (Array.isArray(analyticsRes.data)) {
        analyticsList = analyticsRes.data;
      } else if (Array.isArray(analyticsRes.data?.analytics)) {
        analyticsList = analyticsRes.data.analytics;
      }

      setAnalyticsData({
        clicks: item.clicks ?? 0,
        analytics: analyticsList
      });
    } catch (error) {
      console.error("Could not load tracking information from code:", error);
      setAnalyticsData({ clicks: item.clicks || 0, analytics: [] });
    }
  };

  const handleEditSave = async (id, updatedOriginal, updatedAlias) => {
    try {
      const updated = await api.updateUrl(id, updatedOriginal, updatedAlias);
      setEditingItem(null);
      setEditError(null);
      await fetchUrls();
      
      const activeId = activeUrl?.id || activeUrl?._id;
      if (activeUrl && activeId === id) {
        handleSelectAnalytics(updated);
      }
    } catch (error) {
      console.error("Error managing modification state:", error);
      setEditError(error.message || 'Unable to update URL');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteUrl(id);
      const activeId = activeUrl?.id || activeUrl?._id;
      const shouldResetPanel = activeUrl && activeId === id;
      
      await fetchUrls(shouldResetPanel);
      if (shouldResetPanel) {
        setActiveUrl(null);
        setAnalyticsData({ clicks: 0, analytics: [] });
      }
    } catch (error) {
      console.error("Error executing database line deletion:", error);
    }
  };

  const requestDelete = (item) => {
    setDeleteCandidate(item);
  };

  const cancelDelete = () => {
    setDeleteCandidate(null);
  };

  const confirmDelete = async () => {
    if (!deleteCandidate) return;
    const id = deleteCandidate.id || deleteCandidate._id;
    await handleDelete(id);
    setDeleteCandidate(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased selection:bg-purple-100">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-6">
          <UrlForm onUrlCreated={handleUrlCreated} errorMessage={formError} clearError={() => setFormError(null)} />
          
          {latestCreatedUrl && (
            <SuccessCard url={latestCreatedUrl} />
          )}

          <UrlTable 
            urls={urls} 
            onSelectAnalytics={handleSelectAnalytics} 
            onEdit={(item) => { setEditingItem(item); setEditError(null); }}
            onDelete={requestDelete}
            activeAnalyticsId={activeUrl?.id || activeUrl?._id}
          />
        </div>

        <div className="lg:col-span-1">
          <AnalyticsPanel 
            activeUrl={activeUrl ? { ...activeUrl, ...analyticsData } : null} 
            onBackToAll={() => {
              setActiveUrl(null);
              setAnalyticsData({ clicks: 0, analytics: [] });
            }}
          />
        </div>
      </main>

      <div className="max-w-7xl w-full mx-auto px-4 md:px-6 lg:px-8 pb-12">
        <HowItWorks />
      </div>

      <EditModal 
        item={editingItem} 
        onClose={() => setEditingItem(null)} 
        onSave={handleEditSave} 
        errorMessage={editError}
        clearError={() => setEditError(null)}
      />

      {deleteCandidate && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 shadow-xl space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-800">Confirm deletion</h3>
              <p className="text-sm text-slate-500">
                Are you sure you want to delete the shortened URL <span className="font-medium text-slate-800">{deleteCandidate.shortUrl || `http://localhost:5000/${deleteCandidate.alias || deleteCandidate.shortCode}`}</span>?
              </p>
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={cancelDelete}
                className="border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium py-2 px-4 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium py-2 px-4 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}