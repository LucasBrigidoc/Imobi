# Plataforma White-Label de Imóveis

## Visão Geral
Plataforma profissional de gestão de imóveis desenvolvida para corretores. O sistema oferece uma vitrine pública para clientes visualizarem propriedades e um painel administrativo completo para gerenciamento de anúncios.

## Características Principais

### Área Pública
- **Página inicial** com hero section e grid de imóveis
- **Filtros avançados** por tipo, quartos, preço e cidade
- **Página de detalhes** de cada imóvel com galeria de imagens
- **Integração WhatsApp** com mensagem pré-formatada para cada imóvel
- Design responsivo e profissional
- Suporte a dark mode

### Painel Administrativo
- **Dashboard** com estatísticas de imóveis
- **Listagem de imóveis** com ações de editar e remover
- **Formulário completo** para criar e editar imóveis
- **Upload de múltiplas imagens** com drag-and-drop
- **Autenticação** protegendo rotas administrativas
- **Navegação lateral** com Shadcn Sidebar

## Tecnologias

### Frontend
- React com TypeScript
- Wouter para roteamento
- TanStack Query para gerenciamento de estado
- Shadcn UI para componentes
- Tailwind CSS para estilização
- Sistema de temas (light/dark)

### Backend
- Express.js
- Armazenamento em memória (MemStorage)
- Validação com Zod
- Autenticação baseada em sessão

## Estrutura do Projeto

```
client/
  src/
    components/        # Componentes reutilizáveis
    pages/            # Páginas da aplicação
    lib/              # Utilitários e configurações
server/
  routes.ts           # Rotas da API
  storage.ts          # Camada de armazenamento
shared/
  schema.ts           # Schemas e tipos compartilhados
```

## Credenciais de Acesso
- **Usuário**: admin
- **Senha**: admin

## API Endpoints

### Públicos
- `GET /api/properties` - Lista todos os imóveis
- `GET /api/properties/:id` - Detalhes de um imóvel

### Autenticados
- `POST /api/admin/login` - Login do administrador
- `POST /api/admin/logout` - Logout
- `POST /api/properties` - Criar imóvel
- `PUT /api/properties/:id` - Atualizar imóvel
- `DELETE /api/properties/:id` - Remover imóvel

## WhatsApp
O número do WhatsApp está configurado como `5511999999999` e pode ser alterado nas constantes `WHATSAPP_NUMBER` nos arquivos:
- `client/src/pages/home.tsx`
- `client/src/pages/property-detail.tsx`

## Dados de Exemplo
O sistema inicia com 3 propriedades de exemplo:
1. Casa Moderna com 3 Quartos - São Paulo
2. Apartamento Aconchegante 2 Dormitórios - Campinas
3. Casa Familiar Espaçosa - São Paulo

## Próximas Melhorias Sugeridas
- Sistema de múltiplos usuários/corretores
- Filtros avançados de busca
- Sistema de favoritos
- Relatórios de visualizações
- Personalização de marca (logo, cores, informações da imobiliária)
- Upload real de imagens para servidor
