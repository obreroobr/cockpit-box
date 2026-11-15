import React from 'react';
import { PageSection, Title, Alert } from '@patternfly/react-core';

export default function PageShell({ title, error, children }: { title: string; error?: string | null; children: React.ReactNode }) {
  return (
    <>
      <PageSection><Title headingLevel="h1">{title}</Title></PageSection>
      <PageSection isFilled>
        {error && <Alert variant="danger" isInline title={`Erreur API : ${error}`} style={{ marginBottom: 16 }} />}
        {children}
      </PageSection>
    </>
  );
}
