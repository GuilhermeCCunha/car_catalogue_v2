# Car Catalogue [V2]
🌏
English |
[**Português**][readme-pt-br]

![Ruby on Rails][ruby-on-rails]
![Bootstrap][boostrap]
[![GitHub repo size][github-img]][github-url]
[![GitHub last commit][github-commit]][github-url]



## Table of contents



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
