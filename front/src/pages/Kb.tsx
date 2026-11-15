import React from 'react';
import { Card, CardBody, CardTitle, Gallery } from '@patternfly/react-core';
import PageShell from '../components/PageShell';
import { useApi } from '../components/useApi';

export default function Kb() {
  const { data, error } = useApi<any[]>('/kb');
  return (
    <PageShell title="Base de connaissances" error={error}>
      <Gallery hasGutter minWidths={{ default: '320px' }}>
        {(data ?? []).map((d) => (
          <Card key={d.id}>
            <CardTitle>{d.title}</CardTitle>
            <CardBody>{d.summary ?? d.content}</CardBody>
          </Card>
        ))}
      </Gallery>
    </PageShell>
  );
}
