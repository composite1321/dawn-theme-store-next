#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/92f81b340bb70b09b36b3f87de57ebf65f93a72e9d303299443d107c26f2adf6/contract';
import endContract from '../../snapshots/92f81b340bb70b09b36b3f87de57ebf65f93a72e9d303299443d107c26f2adf6/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [];
  }
}

MigrationCLI.run(import.meta.url, M);
