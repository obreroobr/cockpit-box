import React from 'react';
import { Table, Thead, Tr, Th, Tbody, Td } from '@patternfly/react-table';
import PageShell from '../components/PageShell';
import { useApi } from '../components/useApi';

export default function Access() {
  const { data, error } = useApi<any[]>('/users');
  return (
    <PageShell title="Accès" error={error}>
      <Table aria-label="Utilisateurs" variant="compact">
        <Thead><Tr><Th>Utilisateur</Th><Th>Rôle</Th></Tr></Thead>
        <Tbody>
          {(data ?? []).map((u) => (
            <Tr key={u.id ?? u.username}><Td>{u.username}</Td><Td>{u.role}</Td></Tr>
          ))}
        </Tbody>
      </Table>
    </PageShell>
  );
}
