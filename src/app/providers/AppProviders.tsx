import type { ReactNode } from 'react';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ToastProvider } from '@/contexts/ToastContext';
import { CatalogProvider } from '@/contexts/CatalogContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { LibraryProvider } from '@/contexts/LibraryContext';
import { HistoryProvider } from '@/contexts/HistoryContext';
import { Toaster } from '@/components/ui/Toaster';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ToastProvider>
          <CatalogProvider>
            <AuthProvider>
              <LibraryProvider>
                <HistoryProvider>
                  {children}
                  <Toaster />
                </HistoryProvider>
              </LibraryProvider>
            </AuthProvider>
          </CatalogProvider>
        </ToastProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
