/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { InfoPage } from './pages/InfoPage';
import { LayananPage } from './pages/LayananPage';
import { PanduanPage } from './pages/PanduanPage';
import { PemesananKhususPage } from './pages/PemesananKhususPage';
import { PemesananTiketPage } from './pages/PemesananTiketPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/info" element={<InfoPage />} />
          <Route path="/layanan" element={<LayananPage />} />
          <Route path="/panduan" element={<PanduanPage />} />
          <Route path="/pemesanan-khusus" element={<PemesananKhususPage />} />
          <Route path="/pemesanan-tiket" element={<PemesananTiketPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
