import React from 'react';
import { Card, CardBody, CardTitle, Gallery, Label } from '@patternfly/react-core';
import PageShell from '../components/PageShell';
import { useApi } from '../components/useApi';

export default function Health() {
  const { data, error } = useApi<any>('/health');
  const ok = data?.status === 'ok';
  return (
    <PageShell title="Santé" error={error}>
      <Gallery hasGutter minWidths={{ default: '260px' }}>
        <Card>
          <CardTitle>API</CardTitle>
          <CardBody>
            <Label color={ok ? 'green' : 'red'}>{ok ? 'Opérationnelle' : 'Indisponible'}</Label>
          </CardBody>
        </Card>
        <Card>
          <CardTitle>Version</CardTitle>
          <CardBody>{data?.version ?? '—'}</CardBody>
        </Card>
      </Gallery>
    </PageShell>
  );
}
