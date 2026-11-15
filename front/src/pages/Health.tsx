import React from 'react';
import {
  Card,
  CardBody,
  CardTitle,
  Gallery,
  Label,
} from '@patternfly/react-core';
import { Table, Thead, Tr, Th, Tbody, Td } from '@patternfly/react-table';
import PageShell from '../components/PageShell';
import { useApi } from '../components/useApi';

type Node = { name: string; ready: boolean; version?: string };
type Pod = { name: string; phase: string; ready: boolean; restarts: number };
type Cluster = {
  available: boolean;
  healthy?: boolean;
  error?: string;
  errors?: string[];
  namespace?: string;
  nodes?: Node[];
  pods?: Pod[];
};

export default function Health() {
  const { data, error } = useApi<any>('/v1/health');
  const { data: cluster, error: clusterError } = useApi<Cluster>('/v1/health/cluster');
  const ok = data?.status === 'ok';
  const nodes = cluster?.nodes ?? [];
  const pods = cluster?.pods ?? [];

  return (
    <PageShell title="Santé" error={error ?? clusterError}>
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
        <Card>
          <CardTitle>Cluster Kubernetes</CardTitle>
          <CardBody>
            {!cluster ? (
              '—'
            ) : !cluster.available ? (
              <Label color="orange">{cluster.error ?? 'Indisponible'}</Label>
            ) : (
              <Label color={cluster.healthy ? 'green' : 'red'}>
                {cluster.healthy ? 'Sain' : 'Dégradé'}
              </Label>
            )}
          </CardBody>
        </Card>
        <Card>
          <CardTitle>Nœuds</CardTitle>
          <CardBody>
            {nodes.length === 0
              ? '—'
              : nodes.map((n) => (
                  <div key={n.name}>
                    <Label color={n.ready ? 'green' : 'red'}>{n.ready ? 'Ready' : 'NotReady'}</Label>{' '}
                    {n.name} {n.version ? `(${n.version})` : ''}
                  </div>
                ))}
          </CardBody>
        </Card>
      </Gallery>

      {pods.length > 0 && (
        <Card style={{ marginTop: 16 }}>
          <CardTitle>Pods ({cluster?.namespace})</CardTitle>
          <CardBody>
            <Table aria-label="Pods" variant="compact">
              <Thead>
                <Tr>
                  <Th>Nom</Th>
                  <Th>Phase</Th>
                  <Th>Prêt</Th>
                  <Th>Redémarrages</Th>
                </Tr>
              </Thead>
              <Tbody>
                {pods.map((p) => (
                  <Tr key={p.name}>
                    <Td>{p.name}</Td>
                    <Td>{p.phase}</Td>
                    <Td>
                      <Label color={p.ready ? 'green' : 'red'}>{p.ready ? 'Oui' : 'Non'}</Label>
                    </Td>
                    <Td>{p.restarts}</Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </CardBody>
        </Card>
      )}
    </PageShell>
  );
}
