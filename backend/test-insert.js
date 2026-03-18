const sql = require('mssql/msnodesqlv8');

const config = {
  connectionString: 'Driver={ODBC Driver 17 for SQL Server};Server=localhost;Database=master;Trusted_Connection=yes;',
};

async function testInsert() {
  try {
    console.log('Conectando ao banco...');
    await sql.connect(config);
    console.log('Conectado. Tentando INSERT...');
    
    console.log('Testando query composta (Prisma style)...');
    const compoundQuery = 'set transaction isolation level READ COMMITTED;begin tran;';
    const req = new sql.Request();
    const resultComp = await req.query(compoundQuery);
    console.log('✅ Query composta funcionou. Resultado:', {
      recordsets: resultComp.recordsets.length,
      rowsAffected: resultComp.rowsAffected
    });
    const transaction = new sql.Transaction();
    console.log('Iniciando transação...');
    await transaction.begin();
    
    const request = new sql.Request(transaction);
    request.input('PR1', sql.UniqueIdentifier, id);
    request.input('PR2', sql.VarChar, name);
    request.input('PR3', sql.DateTime, now);
    request.input('PR4', sql.DateTime, now);
    
    const query = 'INSERT INTO [dbo].[Client] (id, name, createdAt, updatedAt) VALUES (@PR1, @PR2, @PR3, @PR4)';
    console.log(`Executando na transação: ${query}`);
    const result = await request.query(query);
    
    await transaction.commit();
    console.log('✅ COMMIT bem-sucedido!', result);
    
    console.log('✅ INSERT bem-sucedido!', result);
  } catch (err) {
    console.error('❌ Erro no INSERT direto:', err);
  } finally {
    await sql.close();
  }
}

testInsert();
