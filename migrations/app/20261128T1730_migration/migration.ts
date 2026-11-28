#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/92f81b340bb70b09b36b3f87de57ebf65f93a72e9d303299443d107c26f2adf6/contract';
import startContract from '../../snapshots/92f81b340bb70b09b36b3f87de57ebf65f93a72e9d303299443d107c26f2adf6/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/ce7bacb0918dd2afd504bebd5eaf2bfe76121c70a8d87a0172541bc05a56f38a/contract';
import endContract from '../../snapshots/ce7bacb0918dd2afd504bebd5eaf2bfe76121c70a8d87a0172541bc05a56f38a/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [];
  }
}

MigrationCLI.run(import.meta.url, M);
