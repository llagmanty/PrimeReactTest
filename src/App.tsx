import React, { useState } from 'react';
import { Toast } from 'primereact/toast';
import { useRef } from 'react';
import CustomToolbar from './components/CustomToolbar';
import './App.css';

function App() {
  const toast = useRef<Toast>(null);
  const [searchResults, setSearchResults] = useState<string>('');

  const handleAdd = () => {
    toast.current?.show({
      severity: 'success',
      summary: 'Add',
      detail: 'Add new item clicked!',
      life: 3000
    });
  };

  const handlePrint = () => {
    toast.current?.show({
      severity: 'info',
      summary: 'Print',
      detail: 'Print functionality triggered!',
      life: 3000
    });
    // In a real app, you might trigger window.print() or a print dialog
  };

  const handleShare = () => {
    toast.current?.show({
      severity: 'info',
      summary: 'Share',
      detail: 'Share functionality triggered!',
      life: 3000
    });
  };

  const handleSave = () => {
    toast.current?.show({
      severity: 'success',
      summary: 'Save',
      detail: 'Changes saved successfully!',
      life: 3000
    });
  };

  const handleSearch = (searchTerm: string) => {
    setSearchResults(searchTerm);
    if (searchTerm.trim()) {
      toast.current?.show({
        severity: 'info',
        summary: 'Search',
        detail: `Searching for: "${searchTerm}"`,
        life: 2000
      });
    }
  };

  return (
    <div className="app">
      <Toast ref={toast} />
      
      <div className="app-header">
        <h1>PrimeReact Toolbar Demo</h1>
        <p>A custom toolbar component built with PrimeReact framework</p>
      </div>

      <div className="toolbar-container">
        <CustomToolbar
          onAdd={handleAdd}
          onPrint={handlePrint}
          onShare={handleShare}
          onSave={handleSave}
          onSearch={handleSearch}
          searchPlaceholder="Search..."
        />
      </div>

      <div className="content-area">
        <div className="demo-section">
          <h2>Toolbar Features</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="pi pi-plus"></i>
              </div>
              <h3>Add New Item</h3>
              <p>Click the plus button to add new items to your collection.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="pi pi-print"></i>
              </div>
              <h3>Print</h3>
              <p>Print your current view or selected items.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="pi pi-share-alt"></i>
              </div>
              <h3>Share</h3>
              <p>Share your content with others via various platforms.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="pi pi-search"></i>
              </div>
              <h3>Search</h3>
              <p>Use the search bar to quickly find what you're looking for.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="pi pi-save"></i>
              </div>
              <h3>Save</h3>
              <p>Save your changes and progress with the save button.</p>
            </div>
          </div>
        </div>

        {searchResults && (
          <div className="search-results">
            <h3>Current Search</h3>
            <p>You are searching for: <strong>"{searchResults}"</strong></p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;