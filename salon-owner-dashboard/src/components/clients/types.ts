export interface AddClientModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface EditClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedClient: any;
}

export interface ExportClientModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface DeleteClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedClient: any;
}

export interface DownloadDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedClient: any;
}

export interface AddAllergyModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedClient: any;
}

export interface ClientsTableProps {
  paginatedData: any[];
  selectedClients: string[];
  openDropdownId: string | null;
  toggleSelectAll: () => void;
  toggleSelectClient: (id: string) => void;
  setOpenDropdownId: (id: string | null) => void;
  onEditClient: (client: any) => void;
  onDeleteClient: (client: any) => void;
  onAddAllergy: (client: any) => void;
}
