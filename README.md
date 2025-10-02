# NestJS Grafana Remessa Processor

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

Um worker robusto construído com NestJS para processamento de remessas. Este projeto é projetado para lidar com [descreva brevemente o que a remessa faz, ex: processamento de arquivos, transações financeiras] de forma assíncrona e eficiente.

## ✨ Features

- Processamento de remessas em background.
- Arquitetura escalável e modular com NestJS.
- Suporte a Docker para fácil deploy e ambiente de desenvolvimento consistente.
- Monitoramento completo com Prometheus e Grafana.
- Código limpo e testável.

## 🚀 Getting Started

Estas instruções permitirão que você tenha uma cópia do projeto em operação na sua máquina local para fins de desenvolvimento e teste.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18+)
- [npm](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)
- [Docker](https://www.docker.com/get-started) (Opcional, para rodar com Docker)

### Installation

1.  Clone o repositório:
    ```bash
    git clone https://github.com/henriqueguedes-developer/nestjs-grafana-remessa-processor.git
    ```
2.  Navegue até o diretório do projeto:
    ```bash
    cd nestjs-grafana-remessa-processor
    ```
3.  Instale as dependências:
    ```bash
    npm install
    ```
4.  Crie um arquivo `.env` a partir do exemplo (se houver um `.env.example`):
    ```bash
    cp .env.example .env
    ```
5.  Preencha as variáveis de ambiente no arquivo `.env`.

## 🏃 Usage

### Development

Para iniciar o servidor de desenvolvimento com hot-reloading:

```bash
npm run start:dev
```

A aplicação estará disponível em `http://localhost:3000`.

### Production Build

Para compilar o projeto para produção:

```bash
npm run build
```

Para iniciar a aplicação em modo de produção:

```bash
npm run start:prod
```

## ✅ Running Tests

Para rodar os testes unitários e de integração:

```bash
npm run test
```

Para rodar os testes e2e:

```bash
npm run test:e2e
```

Para ver o coverage dos testes:

```bash
npm run test:cov
```

## 🐳 Docker Support

O projeto possui suporte completo a Docker e Docker Compose.

Para iniciar a aplicação e os serviços (como banco de dados) definidos no `docker-compose.yml`:

```bash
docker-compose up -d
```

Para parar os containers:

```bash
docker-compose down
```

## 👁️ Monitoramento e Observabilidade

Este projeto utiliza uma stack de monitoramento robusta com **Prometheus** e **Grafana**, permitindo a observabilidade completa da aplicação e de seus recursos.

Após iniciar os containers com `docker-compose up -d`, as seguintes interfaces estarão disponíveis:

-   **Prometheus**: `http://localhost:9090`
    -   **O que é?** O Prometheus é um sistema de monitoramento e alerta que coleta e armazena métricas como "time series data". Ele é o cérebro por trás da coleta de dados de performance da nossa aplicação.
    -   **Como usar?** Você pode usar a UI do Prometheus para executar queries (usando a linguagem PromQL) e verificar a saúde dos serviços em tempo real.

-   **Grafana**: `http://localhost:3000`
    -   **O que é?** O Grafana é uma plataforma de visualização e análise de dados. Ele se conecta ao Prometheus para transformar as métricas coletadas em dashboards interativos e visualmente atraentes.
    -   **Como usar?** Acesse a interface do Grafana para visualizar dashboards pré-configurados (ou criar os seus) que mostram o estado da aplicação, como uso de CPU, memória, latência de requisições, e outras métricas de negócio. O login padrão é `admin`/`admin`.

Essa combinação é padrão de mercado e demonstra uma arquitetura preparada para ambientes de produção.

## 🛠️ Technologies Used

- [NestJS](https://nestjs.com/) - Framework Node.js para construir aplicações server-side eficientes e escaláveis.
- [TypeScript](https://www.typescriptlang.org/) - Superset de JavaScript que adiciona tipagem estática.
- [Docker](https://www.docker.com/) - Plataforma de containerização.
- [Prometheus](https://prometheus.io/) - Sistema de monitoramento e alerta.
- [Jest](https://jestjs.io/) - Framework de testes para JavaScript.

## 🤝 Contributing

Contribuições são o que tornam a comunidade open source um lugar incrível para aprender, inspirar e criar. Qualquer contribuição que você fizer será **muito apreciada**.

Se você tiver uma sugestão para melhorar este projeto, por favor, faça um fork do repositório e crie um pull request. Você também pode simplesmente abrir uma issue com a tag "enhancement".

Não se esqueça de dar uma estrela ao projeto! Obrigado novamente!

1.  Faça um Fork do projeto
2.  Crie sua Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Faça o Commit de suas mudanças (`git commit -m '''Add some AmazingFeature'''`)
4.  Faça o Push para a Branch (`git push origin feature/AmazingFeature`)
5.  Abra um Pull Request

## 👨‍💻 Author

**Henrique Guedes**

- LinkedIn: [**Henrique Guedes**](https://www.linkedin.com/in/luishguedes/)
- GitHub: [@henriqueguedes-developer](https://github.com/henriqueguedes-developer)

---