import React, { useState } from 'react';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import './CustomToolbar.css';

interface CustomToolbarProps {
  onAdd?: () => void;
  onPrint?: () => void;
  onShare?: () => void;
  onSave?: () => void;
  onSearch?: (searchTerm: string) => void;
  searchPlaceholder?: string;
}

const CustomToolbar: React.FC<CustomToolbarProps> = ({
  onAdd,
  onPrint,
  onShare,
  onSave,
  onSearch,
  searchPlaceholder = "Search"
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <div className="custom-toolbar">
      <div className="toolbar-left">
        <Button
          icon="pi pi-plus"
          className="toolbar-button add-button"
          onClick={onAdd}
          tooltip="Add new item"
          tooltipOptions={{ position: 'bottom' }}
          text
          rounded
        />
        <Button
          icon="pi pi-print"
          className="toolbar-button"
          onClick={onPrint}
          tooltip="Print"
          tooltipOptions={{ position: 'bottom' }}
          text
          rounded
        />
        <Button
          icon="pi pi-share-alt"
          className="toolbar-button"
          onClick={onShare}
          tooltip="Share"
          tooltipOptions={{ position: 'bottom' }}
          text
          rounded
        />
      </div>

      <div className="toolbar-center">
        <div className="search-container">
          <InputText
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder={searchPlaceholder}
            className="search-input"
          />
        </div>
      </div>

      <div className="toolbar-right">
        <Button
          label="Save"
          className="save-button"
          onClick={onSave}
          tooltip="Save changes"
          tooltipOptions={{ position: 'bottom' }}
        />
      </div>
    </div>
  );
};

export default CustomToolbar;