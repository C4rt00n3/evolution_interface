// src/types/index.ts

import { type ReactNode } from "react";

// --- Props de Layout ---
export interface AppLayoutProps {
  children: ReactNode;
}

export interface AppHeaderProps {
  onToggleLanguage: () => void;
  onLogout: () => void;
}

export interface AppFooterProps {
  clientName: string;
  appVersion: string;
}

// --- Props e Tipos para Instâncias ---
export type InstanceStatus = 'Conectado' | 'Desconectado' | 'Erro' | 'Processando';

export interface Instance {
  id: string;
  name: string;
  apiKey: string;
  profilePicUrl: string; // URL da imagem de perfil
  userName: string;
  userPhoneNumber: string;
  totalUsers: number;
  totalMessages: number;
  status: InstanceStatus;
}

export interface InstanceCardProps {
  instance: Instance;
  onViewDashboard: (instanceId: string) => void;
  onCopyApiKey: (apiKey: string) => void;
  onViewApiKey: (apiKey: string) => void;
  onDeleteInstance: (instanceId: string) => void;
}

export interface InstancesDashboardProps {
  instances: Instance[];
  onRefreshInstances: () => void;
  onAddInstance: () => void;
  onSearchInstances: (query: string) => void;
  onFilterByStatus: (status: InstanceStatus | 'all') => void;
  onViewInstanceDashboard: (instanceId: string) => void;
  onCopyApiKey: (apiKey: string) => void;
  onViewApiKey: (apiKey: string) => void;
  onDeleteInstance: (instanceId: string) => void;
}

// --- Props de Componentes de UI ---
export interface ThemeToggleButtonProps {
  isDarkTheme: boolean;
  onToggle: () => void;
}

export interface LanguageToggleButtonProps {
  onToggle: () => void;
}

export interface LogoutButtonProps {
  onLogout: () => void;
}

// Para o Input de pesquisa
export interface SearchInputProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  value: string;
}

// Para o botão de Status com dropdown (se for um Select/Menu do MUI)
export interface StatusFilterButtonProps {
  currentStatus: InstanceStatus | 'all';
  onFilterChange: (status: InstanceStatus | 'all') => void;
}