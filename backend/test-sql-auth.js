const { PrismaClient } = require('@prisma/client');
const { PrismaMssql } = require('@prisma/adapter-mssql');

async function testNativePrisma() {
  // Config para o adapter
  const config = {
    server: 'localhost',
    user: 'tiago',
    password: 'SenhaForte123!',
    database: 'master',
    options: {
      encrypt: false, // Local SQL Server
      trustServerCertificate: true
    }
  };
  
  // Criar adapter
  const adapter = new PrismaMssql(config);
  
  console.log('Tentando conectar com Native Prisma Engine usando Adapter...');
  const prisma = new PrismaClient({
    adapter: adapter,
    log: ['error', 'warn'],
  });

  try {
    await prisma.$connect();
    console.log('✅ Conectado com sucesso via Native Engine com Adapter!');
    
    const count = await prisma.client.count();
    console.log('📊 Contagem de clientes:', count);
    
    console.log('Testando criação (Write)...');
    const newClient = await prisma.client.create({
        data: { name: 'Teste SQL Auth Native com Adapter' }
    });
    console.log('✅ Escrita OK:', newClient.id);

  } catch (err) {
    console.error('❌ Falha no Native Engine:', err.message);
  } finally {
    await prisma.$disconnect();
  }
}

testNativePrisma();
