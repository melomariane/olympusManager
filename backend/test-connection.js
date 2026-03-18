const mssql = require('mssql/msnodesqlv8');

const config = {
    connectionString: 'Driver={ODBC Driver 17 for SQL Server};Server=localhost;Database=master;Trusted_Connection=yes;'
};

async function test() {
    try {
        console.log('Tentando conectar ao SQL Server local com msnodesqlv8...');
        const pool = await mssql.connect(config);
        console.log('✅ Conexão bem-sucedida!');
        const result = await pool.request().query('SELECT @@VERSION');
        console.log('Versão do SQL Server:', result.recordset[0]['']);
        await pool.close();
    } catch (err) {
        console.error('❌ Erro na conexão:', err);
    }
}

test();
