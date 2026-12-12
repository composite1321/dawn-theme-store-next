#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/ce7bacb0918dd2afd504bebd5eaf2bfe76121c70a8d87a0172541bc05a56f38a/contract';
import startContract from '../../snapshots/ce7bacb0918dd2afd504bebd5eaf2bfe76121c70a8d87a0172541bc05a56f38a/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/f7edb016ee16eb50218cffec7da2bfe97f935f2f9574e52882ea3efff7246a18/contract';
import endContract from '../../snapshots/f7edb016ee16eb50218cffec7da2bfe97f935f2f9574e52882ea3efff7246a18/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('current_cart_id', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_current_cart_id_key',
        columns: ['current_cart_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'User',
        foreignKey: {
          name: 'User_current_cart_id_fkey',
          columns: ['current_cart_id'],
          references: { schema: 'public', table: 'Cart', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
