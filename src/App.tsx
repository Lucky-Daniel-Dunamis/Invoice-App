import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { InvoiceProvider } from './context/InvoiceContext';
import { Layout } from './components/Layout';
import { InvoiceListPage } from './pages/InvoiceListPage';
import { InvoiceDetailPage } from './pages/InvoiceDetailPage';

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <InvoiceProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<InvoiceListPage />} />
              <Route path="/invoices/:id" element={<InvoiceDetailPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </InvoiceProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
