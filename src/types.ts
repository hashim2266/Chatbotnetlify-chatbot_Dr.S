export interface Message {
  id: string;
  sender: 'user' | 'bot';
  content: string;
  timestamp: string;
  source?: 'rule' | 'ai';
  suggestions?: string[];
  isApiError?: boolean;
  apiErrorMessage?: string;
  metadata?: any;
}

export interface RuleOption {
  label: string;
  nextNodeId?: string;
  info?: string;
  actionType?: 'contact' | 'form' | 'custom';
}

export interface RuleNode {
  id: string;
  title: string;
  text: string;
  options: RuleOption[];
  backNodeId?: string;
}

export interface FormField {
  name: string;
  label: string;
  desc: string;
  placeholder?: string;
}

export interface FormTemplate {
  id: string;
  code: string;
  title: string;
  description: string;
  fields: FormField[];
  notes: string[];
  referenceSection: string;
}

export interface SearchItem {
  id: string;
  title: string;
  category: 'Helpdesk (SMBPA)' | 'Aset Alih (SPA)' | 'Pelupusan' | 'Kehilangan';
  formCode?: string;
  content: string;
  steps?: string[];
  keywords: string[];
}
