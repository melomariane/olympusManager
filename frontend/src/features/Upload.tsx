"use client";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Upload as UploadIcon, FileText, File, Image, Table } from "lucide-react";
import { useState } from "react";

export function Upload() {
  const [uploadedFiles, setUploadedFiles] = useState<Array<{
    id: string;
    name: string;
    type: string;
    size: string;
    uploadDate: string;
    status: string;
  }>>([
    {
      id: "1",
      name: "Projeto_GP_Detalhes.docx",
      type: "Word",
      size: "2.5 MB",
      uploadDate: "10/03/2026",
      status: "Processado",
    },
    {
      id: "2",
      name: "Orcamento_2026.xlsx",
      type: "Excel",
      size: "1.8 MB",
      uploadDate: "08/03/2026",
      status: "Processado",
    },
    {
      id: "3",
      name: "Cronograma_Projeto.pdf",
      type: "PDF",
      size: "856 KB",
      uploadDate: "05/03/2026",
      status: "Processado",
    },
  ]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      // Simulação de upload - em produção, você enviaria para o backend
      Array.from(files).forEach((file) => {
        const newFile = {
          id: Date.now().toString(),
          name: file.name,
          type: file.name.split('.').pop()?.toUpperCase() || "Desconhecido",
          size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
          uploadDate: new Date().toLocaleDateString("pt-BR"),
          status: "Processando...",
        };
        setUploadedFiles((prev) => [newFile, ...prev]);
        
        // Simular processamento
        setTimeout(() => {
          setUploadedFiles((prev) =>
            prev.map((f) =>
              f.id === newFile.id ? { ...f, status: "Processado" } : f
            )
          );
        }, 2000);
      });
    }
  };

  const getFileIcon = (type: string) => {
    const typeUpper = type.toUpperCase();
    if (typeUpper === "WORD" || typeUpper === "DOCX" || typeUpper === "DOC") {
      return <FileText className="w-8 h-8 text-blue-600" />;
    }
    if (typeUpper === "EXCEL" || typeUpper === "XLSX" || typeUpper === "XLS") {
      return <Table className="w-8 h-8 text-green-600" />;
    }
    if (typeUpper === "PDF") {
      return <FileText className="w-8 h-8 text-red-600" />;
    }
    if (["JPG", "JPEG", "PNG", "GIF"].includes(typeUpper)) {
      return <Image className="w-8 h-8 text-purple-600" />;
    }
    return <File className="w-8 h-8 text-gray-600" />;
  };

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">
            Upload de Documentos
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Envie documentos Word, PDF, Excel e imagens para processamento automático
          </p>
        </div>

        {/* Upload Area */}
        <Card className="p-8 mb-6">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-[#22c55e] transition-colors">
            <UploadIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Arraste arquivos aqui ou clique para selecionar
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Suporta: Word (.doc, .docx), PDF (.pdf), Excel (.xls, .xlsx), Imagens (.jpg, .png)
            </p>
            <input
              type="file"
              id="file-upload"
              className="hidden"
              multiple
              accept=".doc,.docx,.pdf,.xls,.xlsx,.jpg,.jpeg,.png"
              onChange={handleFileUpload}
            />
            <label htmlFor="file-upload">
              <Button className="bg-[#22c55e] hover:bg-[#16a34a]" asChild>
                <span>
                  <UploadIcon className="w-4 h-4 mr-2" />
                  Selecionar Arquivos
                </span>
              </Button>
            </label>
          </div>
        </Card>

        {/* Processing Info */}
        <Card className="p-6 mb-6 bg-blue-50 border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            Como Funciona o Processamento
          </h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>• <strong>Documentos Word/PDF:</strong> Extração automática de informações de projetos, cronogramas e dados financeiros</li>
            <li>• <strong>Planilhas Excel:</strong> Importação de tabelas com aportes, despesas e alocações de colaboradores</li>
            <li>• <strong>Imagens:</strong> OCR para extração de texto de documentos escaneados</li>
            <li>• <strong>Estruturação:</strong> Dados organizados automaticamente nas 5 tabelas do sistema</li>
          </ul>
        </Card>

        {/* Uploaded Files Table */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Documentos Enviados ({uploadedFiles.length})
          </h3>
          
          {uploadedFiles.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <File className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>Nenhum documento enviado ainda</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Tipo</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Nome do Arquivo</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Tamanho</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Data de Upload</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {uploadedFiles.map((file) => (
                    <tr key={file.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        {getFileIcon(file.type)}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {file.name}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {file.size}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {file.uploadDate}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs ${
                          file.status === 'Processado' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {file.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <Button variant="outline" size="sm">
                          Ver Dados
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
