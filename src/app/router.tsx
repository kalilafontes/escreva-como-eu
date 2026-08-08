import { Navigate, Outlet, Route, Routes } from 'react-router-dom';

import { GeneratorPage } from '../features/message-generator/components/GeneratorPage';
import { WritingProfileCard } from '../features/writing-profile/components/WritingProfileCard';
import { EmptyState } from '../shared/components/EmptyState';
import { Sidebar } from '../shared/components/Sidebar';
import styles from './router.module.css';

function AppLayout() {
  return (
    <div className={styles.appShell}>
      <Sidebar footer={<WritingProfileCard />} />
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}

function ComingSoonPage({ title }: { title: string }) {
  return (
    <div className={styles.page}>
      <EmptyState
        title={title}
        description="Este espaço já está preparado e será desenvolvido depois do gerador."
      />
    </div>
  );
}

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<GeneratorPage />} />
        <Route path="historico" element={<ComingSoonPage title="Histórico" />} />
        <Route path="favoritos" element={<ComingSoonPage title="Favoritos" />} />
        <Route path="meu-estilo" element={<ComingSoonPage title="Meu estilo" />} />
        <Route path="modelos" element={<ComingSoonPage title="Modelos" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
