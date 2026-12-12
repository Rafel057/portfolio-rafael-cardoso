# Rafael Pereira Cardoso — Portfólio

Site pessoal reunindo projetos de estudo, formação técnica e informações de contato.

Site publicado: https://rafel057.github.io/portfolio-rafael-cardoso/

## Sobre o projeto

Página estática construída com HTML5, CSS3 e JavaScript sem dependências externas ou etapas de build. O layout prioriza leitura direta, carregamento leve e suporte a tema claro (padrão) e tema escuro com preferência salva no `localStorage`.

Funcionalidades implementadas:
- Filtro de projetos por área (`Todos`, `C# / .NET`, `Web`, `Python`, `Dados`).
- Alternância entre modo claro e modo escuro com persistência local.
- Cópia rápida do endereço de e-mail para a área de transferência com aviso discreto na tela.
- Layout responsivo e acessível por teclado.

## Projetos listados

- **KardexHub** — C# / .NET 10, SQL Server, Dapper, React, TypeScript, NF-e/NFC-e/NFS-e, OFX
  - Site (Demo estática; SQL Server e API .NET locais): https://rafel057.github.io/kardex-hub/
  - Código: https://github.com/Rafel057/kardex-hub
- **HelpDesk & Agendamentos API** — Python, SQLite, REST API, JavaScript
  - Site: https://rafel057.github.io/helpdesk-agendamentos-api/
  - Código: https://github.com/Rafel057/helpdesk-agendamentos-api
- **Finanças BI** — JavaScript, Chart.js, Python, CSV
  - Site: https://rafel057.github.io/financas-bi-dashboard/
  - Código: https://github.com/Rafel057/financas-bi-dashboard
- **Currículo Match** — JavaScript, HTML5, CSS3
  - Site: https://rafel057.github.io/curriculo-match-ia/
  - Código: https://github.com/Rafel057/curriculo-match-ia
- **PulseTech Landing** — HTML5, CSS3, JavaScript
  - Site: https://rafel057.github.io/pulse-tech-landing/
  - Código: https://github.com/Rafel057/pulse-tech-landing

## Estrutura de arquivos

```text
portfolio-rafael-cardoso/
├── index.html   # Marcação semântica das seções
├── styles.css   # Estilos, variáveis de tema claro/escuro e responsividade
├── script.js    # Controle de tema, filtros de projetos e cópia de e-mail
└── README.md    # Documentação do repositório
```

## Como rodar localmente

Clone o repositório e abra `index.html` diretamente no navegador, ou inicie um servidor estático local:

```bash
git clone https://github.com/Rafel057/portfolio-rafael-cardoso.git
cd portfolio-rafael-cardoso
python -m http.server 8000
```

## Contato

- GitHub: https://github.com/Rafel057
- LinkedIn: https://www.linkedin.com/in/rafael-pereira-cardoso/
- E-mail: rafel.p1515@gmail.com
