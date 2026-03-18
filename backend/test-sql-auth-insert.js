const sql = require('mssql');

async function testSqlAuthInsert() {
  const config = {
    user: 'tiago',
    password: 'SenhaForte123!',
    server: 'localhost',
    database: 'master',
    options: {
      encrypt: false, // Local SQL Server
      trustServerCertificate: true
    }
  };

  try {
    console.log('Conectando com SQL Auth...');
    await sql.connect(config);
    console.log('Conectado. Tentando INSERT sem renomeação...');

    const id = require('crypto').randomUUID();
    const name = 'Teste SQL Auth SEM PATCH';
    const now = new Date();

    const request = new sql.Request();
    // Usando nomes padrão P1, P2... para simular o Prisma
    request.input('P1', sql.UniqueIdentifier, id);
    request.input('P2', sql.VarChar, name);
    request.input('P3', sql.DateTime, now);
    request.input('P4', sql.DateTime, now);

    const query = 'INSERT INTO [dbo].[Client] (id, name, createdAt, updatedAt) VALUES (@P1, @P2, @P3, @P4)';
    console.log(`Executando: ${query}`);
    const result = await request.query(query);
    console.log('✅ SUCESSO! O erro @P1 não ocorreu com SQL Auth.', result);

  } catch (err) {
    console.error('❌ ERRO detectado:', err.message);
  } finally {
    await sql.close();
  }
}

testSqlAuthInsert();
