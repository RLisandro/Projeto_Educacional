export class DatabaseSync {
  constructor() {
    throw new Error("DatabaseSync não deve ser usado nos testes unitários isolados.");
  }
}
