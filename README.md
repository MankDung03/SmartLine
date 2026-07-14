# Next-Typescript-Tailwind

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Prerequisite

- NodeJS(version >= 20): recommend 20.18.0

## Getting Started

### Setting Node 

To make thing easier for manage Node version, we recommend to use nvm for this kind of task.

#### Unix Environment(MacOS, Linux)
You can read how to setup nvm in they official repo located [here](https://github.com/nvm-sh/nvm?tab=readme-ov-file#installing-and-updating)

#### Window Environment
With window, the unix repo will not working and they recommend to use [nvm-window](https://github.com/coreybutler/nvm-windows) to setup, please follow their instruction [here](https://github.com/coreybutler/nvm-windows?tab=readme-ov-file#installation--upgrades) and setup the tools.

#### Using nvm

After `nvm` is installed, install the recommend Node version and choose them as default
```bash
nvm install 20.18.0
nvm use 20.18.0
```

Then checking if Node is working correctly:
```bash
$ node --version
v20.18.0
```

### Environment Variable

When running development server or building the project base on environment, there will be newly generated file `.env` that hold all the required parameter that the server need, this file is a copy of one of those env located in `scripts/misc` with dev and staging pre-defined.

- Generate development environment variables: 
```bash
npm run generate-env dev
```

- Generate initial environment for staging:

```bash
npm run generate-env staging
```

- Generate initial environment for production:

```bash
npm run generate-env production
```

### Installed requirement dependencies

Make sure to run this script whenever there is change in `package.json` file that related to dependency or devDependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Running development server

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deployment

Look into `package.json` file, there will be 3 script that will be use to output static site.
```json
"build:dev": "node scripts/env.script.js dev && next build",
"build:prod": "node scripts/env.script.js production && next build",
"build:stag": "node scripts/env.script.js staging && next build"
```

For example, to build for development environment, we using this `build:dev` script like this
```bash
npm run build:dev
```

Then after the command done successfully, there will be `out` folder located in the root of the project, they are the essential part to deploy

### Deployment static site to Apache HTTP Server

- If the destination folder that serve the project already have `.htaccess` file with this settings as base, move on to next step.
```
# Disable directory indexes and MultiViews
Options -Indexes -MultiViews

# Prevent mod_dir appending a slash to directory requests
DirectorySlash Off
<IfModule mod_rewrite.c>
	RewriteEngine On

	# Prevent any further processing if the URL already ends with a file extension
	RewriteRule \.\w{2,4}$ - [L]

	# Redirect any requests to remove a trailing slash
	RewriteRule (.*)/$ /$1 [R=301,L]

	# Rewrite /foo to /foo.html if it exists
	RewriteCond %{DOCUMENT_ROOT}/$1.html -f
	RewriteRule (.*) $1.html [L]

	# Otherwise, rewrite /foo to /foo/index.html if it exists
	RewriteCond %{DOCUMENT_ROOT}/$1/index.html -f
	RewriteRule (.*) $1/index.html [L]
</IfModule>
```

- Follow the previous part to have the `out` folder which include all resources to deploy
- Connect to the destination server with your desire tools(though terminal or FTP tool like [WindTerm](https://kingtoolbox.github.io/) or [FileZilla](https://filezilla-project.org/))
- Copy all content inside `out` folder and the `.htaccess`(if there isn't) to the destination folder
