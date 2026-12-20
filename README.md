# Car Catalogue [V2]
🌏
English |
[**Português**][readme-pt-br]

![Ruby on Rails][ruby-on-rails]
![Bootstrap][boostrap]
[![GitHub repo size][github-img]][github-url]
[![GitHub last commit][github-commit]][github-url]

__An app to register your favorite cars.__

**What's new in V2:** While the original project focused on basic CRUD operations and internationalization,
V2 introduces authentication and role-based access control.
Create, edit, and delete operations are restricted to signed-in users,
while the **Admin Dashboard** is reserved exclusively for admin accounts to manage and ban users.
It also adds password recovery (tested locally via **MailCatcher**) and a **Light/Dark/Auto** theme selector.

## Table of contents

* [Services](#services)
* [Features](#features)
* [Demonstration](#demonstration)
  * [Changing Language](#changing-language)
  * [Changing Themes](#changing-themes)
  * [Signing In](#signing-in)
  * [Banning a User](#banning-a-user)
  * [Viewing Emails (Development)](#viewing-emails-development)
  * [Creating](#creating)
    * [Brand](#brand)
    * [Car](#car)
  * [Editing](#editing)
    * [Brand](#brand-1)
    * [Car](#car-1)
  * [Deleting](#deleting)
    * [Brand](#brand-2)
    * [Car](#car-2)
* [Getting Started](#getting-started)
* [Development server](#development-server)
  * [📬 MailCatcher (Optional)](#-mailcatcher-optional)
* [Production server](#production-server)
* [Author](#author)
* [Show your support](#show-your-support)
* [License](#license)

## Services

This project provides a `docker-compose.yml` file containing **PostgreSQL**, **pgAdmin**, and **MailCatcher**.

* **PostgreSQL** and **pgAdmin:** Used exclusively to simulate the production environment setup locally.
* **MailCatcher:** Used during development to catch outbound transactional emails (such as password recovery).

## Features

- Multi-language UI with a built-in language selector (i18n)
- Theme selector with Light, Dark, and Auto modes
- Admin dashboard to manage, ban, and unban users
- Responsive layout using Bootstrap
- Local email catching via MailCatcher

## Demonstration

### Changing Language

![car_catalogue_v2_language_selector](https://github.com/user-attachments/assets/590a0427-00f3-4c2c-a083-be17679720f7)

### Changing Themes

![car_catalogue_v2_theme_selector](https://github.com/user-attachments/assets/e3e3f5ef-645c-4be0-add5-af8e3ffec144)

### Signing In

![car_catalogue_v2_sign_in](https://github.com/user-attachments/assets/38eaaae1-9068-4f44-a422-a62e7d2ae052)

### Banning a User

The first account created becomes **admin** (and cannot be banned or deleted). Subsequent accounts default to **regular**.

![car_catalogue_v2_ban_user](https://github.com/user-attachments/assets/7029c416-6597-426f-bba0-b28fe66fb81a)

### Viewing Emails (Development)

![car_catalogue_v2_mailcatcher](https://github.com/user-attachments/assets/cfde41fe-5f82-45a5-868c-a3b487ac0fd4)

### Creating

All required form fields include validation.

#### Brand

![car_catalogue_v2_creating_brand](https://github.com/user-attachments/assets/d0615f16-40e5-46f0-95d9-9f9cfd9e1607)

#### Car

![car_catalogue_v2_creating_car](https://github.com/user-attachments/assets/8ab19f36-ec6a-4a15-bdd9-befda8aa5981)

### Editing

#### Brand

![car_catalogue_v2_editing_brand](https://github.com/user-attachments/assets/8f3b54f3-1d26-4b7b-b81b-6823730c77d6)

#### Car

![car_catalogue_v2_editing_car](https://github.com/user-attachments/assets/a6d94160-c12c-4257-b9f9-2fe5b7f1642b)

### Deleting

#### Brand

![car_catalogue_v2_deleting_brand](https://github.com/user-attachments/assets/b77af426-a745-4ec8-aba8-be320e878bb3)

#### Car

![car_catalogue_v2_deleting_car](https://github.com/user-attachments/assets/936b3890-4ea3-46c4-85f0-797ec9fd249e)

## Getting Started

Clone or download zip file:

```bash
git clone https://github.com/GuilhermeCCunha/car_catalogue_v2.git
```

To run this project, you must have the specific versions of **Ruby** and **Rails** installed as defined in the `Gemfile`.

Install Ruby Dependencies:

```bash
bundle install
```

Install JavaScript Dependencies:

```bash
yarn install
```

## Development server

Only if the database has not been created yet, run:

```bash
rails db:prepare
# or
rails db:create db:migrate
```

(Optional) Alternatively, you can reset the database and populate it with sample brands and cars (warning: this drops the existing development database):

```bash
rails dev:setup
```

To start a local development server, run:

```bash
bin/dev
# or
rails s
```

### 📬 MailCatcher (Optional)

Use MailCatcher from Docker Compose to intercept and view application emails locally via a web interface.

1. Start the service in the background:
   ```bash
   docker compose up -d mailcatcher
   ```
   *(The `-d` flag runs the service in the background, keeping your terminal free).*
2. Verify that `config/environments/development.rb` has `delivery_method` set to `:smtp`, `smtp_settings` port to `1025`, and `default_url_options` matching your Rails app port (e.g., `3000`, `3001`, or `3002`).
3. Trigger a password recovery email and view it at **`http://localhost:1080`**.

## Production server

Start the Postgres and pgAdmin containers via Docker with:

```bash
docker compose up
```
*(Optional: add `-d` to run in the background, like `docker compose up -d`)*

* **Database Name:** `car_catalogue_v2_production`
* **pgAdmin Web UI:** [http://localhost:8081](http://localhost:8081)
* **Login Credentials:** `admin@root.com` | **Password:** `root`
* **Notice:** Mailcatcher is not configured for the production environment.

You must delete the existing credentials file to prevent conflicts before generating a new master key:

```bash
rm config/credentials.yml.enc
```

This will generate a new `config/credentials.yml.enc` file and `config/master.key`. Sometimes, you need to specify your text editor for this to work. For example:

```bash
# Using Vim
EDITOR=vim rails credentials:edit

# Using Nano
EDITOR=nano rails credentials:edit

# Using Neovim
EDITOR=nvim rails credentials:edit
```

Precompile the project assets with:

```bash
RAILS_ENV=production rails assets:precompile
```

Setup the production database by running:

```bash
RAILS_ENV=production rails db:prepare
# or
RAILS_ENV=production rails db:create db:migrate
```

To start a local production server, run:

```bash
RAILS_ENV=production bin/dev
# or
RAILS_ENV=production rails s
```

## Author

- GitHub: [@GuilhermeCCunha](https://github.com/GuilhermeCCunha)

## Show your support

Please ⭐️ this repository if you liked it!

## License

Copyright © 2026 [Guilherme Cunha](https://github.com/GuilhermeCCunha).<br />
This project is [MIT](https://github.com/GuilhermeCCunha/car_catalogue_v2/blob/main/LICENSE) licensed.

[readme-pt-br]: https://github.com/GuilhermeCCunha/car_catalogue_v2/blob/main/README.pt-br.md
[github-img]: https://img.shields.io/github/repo-size/GuilhermeCCunha/car_catalogue_v2?logo=github&style=flat-square
[github-url]: https://github.com/GuilhermeCCunha/car_catalogue_v2
[github-commit]: https://img.shields.io/github/last-commit/GuilhermeCCunha/car_catalogue_v2?logo=github&style=flat-square
[ruby-on-rails]: https://img.shields.io/badge/Ruby_on_Rails-CC0000?style=for-the-badge&logo=ruby-on-rails&logoColor=white&style=flat-square
[boostrap]: https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white&style=flat-square
