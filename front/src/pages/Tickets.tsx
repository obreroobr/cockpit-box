import React from 'react';
import { Table, Thead, Tr, Th, Tbody, Td } from '@patternfly/react-table';
import { Label } from '@patternfly/react-core';
import PageShell from '../components/PageShell';
import { useApi } from '../components/useApi';

export default function Tickets() {
  const { data, error } = useApi<any[]>('/tickets');
  return (
    <PageShell title="Tickets" error={error}>
      <Table aria-label="Tickets" variant="compact">
        <Thead><Tr><Th>ID</Th><Th>Titre</Th><Th>Statut</Th></Tr></Thead>
        <Tbody>
          {(data ?? []).map((t) => (
            <Tr key={t.id}><Td>{t.id}</Td><Td>{t.title}</Td><Td><Label>{t.status}</Label></Td></Tr>
          ))}
        </Tbody>
      </Table>
    </PageShell>
  );
}
