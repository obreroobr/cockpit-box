import React from 'react';
import { Card, CardBody, CardTitle, Gallery, Label } from '@patternfly/react-core';
import PageShell from '../components/PageShell';
import { useApi } from '../components/useApi';

export default function Agents() {
  const { data, error } = useApi<any[]>('/agents');
  return (
    <PageShell title="Agents IA" error={error}>
      <Gallery hasGutter minWidths={{ default: '280px' }}>
        {(data ?? []).map((a) => (
          <Card key={a.id}>
            <CardTitle>{a.name}</CardTitle>
            <CardBody><Label color={a.status === 'running' ? 'green' : 'grey'}>{a.status}</Label></CardBody>
          </Card>
        ))}
      </Gallery>
    </PageShell>
  );
}
