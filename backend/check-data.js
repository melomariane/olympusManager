const { PrismaClient } = require('@prisma/client');
const { PrismaMssql } = require('@prisma/adapter-mssql');

// Mock do monkey-patch necessário
try {
  const mssqlPath = require.resolve('mssql');
  const msnodesqlPath = require.resolve('mssql/msnodesqlv8');
  require(msnodesqlPath);
  require.cache[mssqlPath] = require.cache[msnodesqlPath];
} catch (e) {}

async function main() {
  const adapter = new PrismaMssql({
    connectionString: 'Driver={ODBC Driver 17 for SQL Server};Server=localhost;Database=master;Trusted_Connection=yes;',
  });
  const prisma = new PrismaClient({ adapter });

  try {
    const clients = await prisma.client.findMany();
    console.log('Clientes encontrados:', JSON.stringify(clients, null, 2));
    
    if (clients.length === 0) {
      console.log('Nenhum cliente encontrado. Criando um cliente de teste...');
      const newClient = await prisma.client.create({
        data: { name: 'Empresa Teste Integração' }
      });
      console.log('Cliente de teste criado:', newClient);
    }
  } catch (e) {
    console.error('Erro ao buscar clientes:', e);
  } finally {
    await prisma.$disconnect();
  }
}

main();
