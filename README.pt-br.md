# Car Catalogue [V2]
🌏
[**English**][readme-en] |
Português

![Ruby on Rails][ruby-on-rails]
![Bootstrap][boostrap]
[![GitHub repo size][github-img]][github-url]
[![GitHub last commit][github-commit]][github-url]

__Um app para você cadastrar seus carros favoritos.__

**O que há de novo na V2:** Enquanto o projeto original focava em operações básicas de CRUD e internacionalização,
a V2 introduz autenticação e controle de acesso baseado em papéis (*roles*).
As operações de criar, editar e excluir são restritas a usuários logados,
enquanto o **Painel do Admin** é reservado exclusivamente para contas de admin gerenciarem e banirem usuários.
Esta versão também adiciona recuperação de senha (testada localmente via **MailCatcher**) e um seletor de temas nos modos **Claro**, **Escuro** e **Automático**.

## Tabela de conteúdos

* [Serviços](#serviços)
* [Funcionalidades](#funcionalidades)
* [Demonstração](#demonstração)
  * [Trocando o Idioma](#trocando-o-idioma)
  * [Alteração de Temas](#alteração-de-temas)
  * [Fazendo Login](#fazendo-login)
  * [Banindo um Usuário](#banindo-um-usuário)
  * [Visualizando E-mails (Desenvolvimento)](#visualizando-e-mails-desenvolvimento)
  * [Criando](#criando)
    * [Marca](#marca)
    * [Carro](#carro)
  * [Editando](#editando)
    * [Marca](#marca-1)
    * [Carro](#carro-1)
  * [Excluindo](#excluindo)
    * [Marca](#marca-2)
    * [Carro](#carro-2)
* [Começando](#começando)
* [Servidor de desenvolvimento](#servidor-de-desenvolvimento)
  * [📬 MailCatcher (Opcional)](#-mailcatcher-opcional)
* [Servidor de produção](#servidor-de-produção)
* [Autor](#autor)
* [Mostre seu apoio](#mostre-seu-apoio)
* [Licença](#licença)

## Serviços

Este projeto fornece um arquivo `docker-compose.yml` contendo **PostgreSQL**, **pgAdmin** e **MailCatcher**.

* **PostgreSQL** e **pgAdmin:** Utilizados exclusivamente para simular localmente a configuração do ambiente de produção.
* **MailCatcher:** Utilizado durante o desenvolvimento para capturar e-mails transacionais enviados (como recuperação de senha).

## Funcionalidades

- Interface multilíngue com seletor de idioma integrado (i18n)
- Seletor de temas com os modos Claro, Escuro e Automático
- Painel do admin para gerenciar, banir e desbanir usuários
- Layout responsivo utilizando Bootstrap
- Simulação local de envio de e-mails via MailCatcher

## Demonstração

### Trocando o Idioma

![car_catalogue_v2_language_selector](https://github.com/user-attachments/assets/590a0427-00f3-4c2c-a083-be17679720f7)

### Alteração de Temas

![car_catalogue_v2_theme_selector](https://github.com/user-attachments/assets/e3e3f5ef-645c-4be0-add5-af8e3ffec144)

### Fazendo Login

![car_catalogue_v2_sign_in](https://github.com/user-attachments/assets/38eaaae1-9068-4f44-a422-a62e7d2ae052)

### Banindo um Usuário

A primeira conta criada torna-se **admin** (e não pode ser banida ou excluída). As contas seguintes são definidas como **regular** por padrão.

![car_catalogue_v2_ban_user](https://github.com/user-attachments/assets/7029c416-6597-426f-bba0-b28fe66fb81a)

### Visualizando E-mails (Desenvolvimento)

![car_catalogue_v2_mailcatcher](https://github.com/user-attachments/assets/cfde41fe-5f82-45a5-868c-a3b487ac0fd4)

### Criando

Todos os campos obrigatórios dos formulários possuem validação.

#### Marca

![car_catalogue_v2_creating_brand](https://github.com/user-attachments/assets/d0615f16-40e5-46f0-95d9-9f9cfd9e1607)

#### Carro

![car_catalogue_v2_creating_car](https://github.com/user-attachments/assets/8ab19f36-ec6a-4a15-bdd9-befda8aa5981)

### Editando

#### Marca

![car_catalogue_v2_editing_brand](https://github.com/user-attachments/assets/8f3b54f3-1d26-4b7b-b81b-6823730c77d6)

#### Carro

![car_catalogue_v2_editing_car](https://github.com/user-attachments/assets/a6d94160-c12c-4257-b9f9-2fe5b7f1642b)

### Excluindo

#### Marca

![car_catalogue_v2_deleting_brand](https://github.com/user-attachments/assets/b77af426-a745-4ec8-aba8-be320e878bb3)

#### Carro

![car_catalogue_v2_deleting_car](https://github.com/user-attachments/assets/936b3890-4ea3-46c4-85f0-797ec9fd249e)

## Começando

Clone o repositório ou faça o download do arquivo zip:

```bash
git clone https://github.com/GuilhermeCCunha/car_catalogue_v2.git
```

Para executar o projeto, é necessário ter instaladas as versões do **Ruby** e do **Rails** especificadas no `Gemfile`.

Instale as dependências do Ruby:

```bash
bundle install
```

Instale as dependências do JavaScript:

```bash
yarn install
```

## Servidor de desenvolvimento

Execute apenas se o banco de dados ainda não tiver sido criado:

```bash
rails db:prepare
# ou
rails db:create db:migrate
```

(Opcional) Como alternativa, você pode redefinir o banco de dados e adicionar marcas e carros de exemplo (atenção: isso apagará o banco de dados de desenvolvimento atual):

```bash
LOCALE=pt-BR rails dev:setup
```

Para iniciar um servidor de desenvolvimento local, execute:

```bash
bin/dev
# ou
rails s
```

### 📬 MailCatcher (Opcional)

Utilize o MailCatcher do Docker Compose para interceptar e visualizar os e-mails da aplicação localmente por meio de uma interface web.

1. Inicie o serviço em segundo plano:
   ```bash
   docker compose up -d mailcatcher
   ```
   *(A flag `-d` executa o serviço em segundo plano, mantendo o seu terminal livre).*
2. Verifique se o arquivo `config/environments/development.rb` está com o `delivery_method` configurado como `:smtp`, a porta do `smtp_settings` definida como `1025` e o `default_url_options` correspondente à porta do seu app Rails (por exemplo, `3000`, `3001` ou `3002`).
3. Dispare um e-mail de recuperação de senha e visualize-o em **`http://localhost:1080`**.

## Servidor de produção

Inicie os containers do Postgres e pgAdmin via Docker com:

```bash
docker compose up
```
*(Opcional: adicione `-d` para executar em segundo plano, como `docker compose up -d`)*

* **Nome do Banco de Dados:** `car_catalogue_v2_production`
* **Interface Web do pgAdmin:** [http://localhost:8081](http://localhost:8081)
* **Credenciais de Login:** `admin@root.com` | **Senha:** `root`
* **Aviso:** O MailCatcher não está configurado para o ambiente de produção.

Exclua o arquivo de credenciais existente para evitar conflitos antes de gerar uma nova master key:

```bash
rm config/credentials.yml.enc
```

Isso gerará um novo arquivo `config/credentials.yml.enc` e o `config/master.key`. Às vezes, é necessário especificar o seu editor de texto para que isso funcione. Por exemplo:

```bash
# Utilizando o Vim
EDITOR=vim rails credentials:edit

# Utilizando o Nano
EDITOR=nano rails credentials:edit

# Utilizando o Neovim
EDITOR=nvim rails credentials:edit
```

Use o comando abaixo para pré-compilar o projeto:

```bash
RAILS_ENV=production rails assets:precompile
```

Configure o banco de dados de produção executando:

```bash
RAILS_ENV=production rails db:prepare
# ou
RAILS_ENV=production rails db:create db:migrate
```

Para iniciar um servidor de produção local, execute:

```bash
RAILS_ENV=production bin/dev
# ou
RAILS_ENV=production rails s
```

## Autor

- GitHub: [@GuilhermeCCunha](https://github.com/GuilhermeCCunha)

## Mostre seu apoio

Por favor, marque com ⭐️ este repositório se você gostou!

## Licença

Copyright © 2026 [Guilherme Cunha](https://github.com/GuilhermeCCunha).<br />
Este projeto está licenciado sob a licença [MIT](https://github.com/GuilhermeCCunha/car_catalogue_v2/blob/main/LICENSE).

[readme-en]: https://github.com/GuilhermeCCunha/car_catalogue_v2/blob/main/README.md
[github-img]: https://img.shields.io/github/repo-size/GuilhermeCCunha/car_catalogue_v2?logo=github&style=flat-square
[github-url]: https://github.com/GuilhermeCCunha/car_catalogue_v2
[github-commit]: https://img.shields.io/github/last-commit/GuilhermeCCunha/car_catalogue_v2?logo=github&style=flat-square
[ruby-on-rails]: https://img.shields.io/badge/Ruby_on_Rails-CC0000?style=for-the-badge&logo=ruby-on-rails&logoColor=white&style=flat-square
[boostrap]: https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white&style=flat-square
