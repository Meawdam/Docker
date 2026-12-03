# Docker Basics Practice Project

This repository is a beginner-friendly mini-project for learning how to package and run a Node.js application with Docker and Docker Compose.

The application is a small HTTP server that listens on port `3000` and responds with `Hello Docker beginner`. The Compose configuration also starts a MySQL service for multi-container practice. The application does not connect to MySQL yet.

## What This Project Demonstrates

- Building a Docker image from a `Dockerfile`
- Running a container from that image
- Using a Node.js base image (`node:20-alpine`)
- Installing dependencies during an image build
- Using Docker build cache by copying `package.json` before the application source
- Mapping host ports to container ports
- Running an application and a database as separate Compose services
- Persisting database files with a named volume

## Project Files

| File | Purpose |
| --- | --- |
| `app.js` | A small Node.js HTTP server |
| `package.json` | Project metadata and the `npm start` command |
| `Dockerfile` | Instructions for building the application image |
| `compose.yaml` | Configuration for the application and MySQL services |
| `.dockerignore` | Files and folders excluded from the Docker build context |

## Prerequisites

- Docker Desktop, or Docker Engine with the Docker Compose plugin
- A terminal opened in the project directory

## Run with Docker Compose

Build the application image and start both services:

```shell
docker compose up --build
```

Open [http://localhost:3001](http://localhost:3001). The Compose port mapping forwards host port `3001` to port `3000` inside the application container.

The command runs in the foreground and displays service logs. Press `Ctrl+C` to stop it. To run the services in the background instead:

```shell
docker compose up --build -d
```

View logs and stop the services:

```shell
docker compose logs -f
docker compose down
```

The named `mysql_data` volume is retained when you run `docker compose down`, so the database files remain available the next time you start the services. To also delete the database volume and its data:

```shell
docker compose down -v
```

## Run the Application Container by Itself

Build an image from the `Dockerfile`:

```shell
docker build -t docker-basics-app .
```

Run a container from that image:

```shell
docker run --rm --name docker-basics-app -p 3001:3000 docker-basics-app
```

Visit [http://localhost:3001](http://localhost:3001). Press `Ctrl+C` to stop the container. The `--rm` option removes the container after it stops; it does not remove the image.

## Compose Services

### `app`

- Builds from the `Dockerfile` in this project.
- Runs the `npm start` command defined in `package.json`.
- Maps host port `3001` to container port `3000`.
- Receives database connection settings through environment variables.
- Mounts the project directory into `/app` for local development.

### `db`

- Uses the `mysql:8.4` image.
- Creates a database named `mydb` when the database is initialized.
- Maps host port `3306` to container port `3306`.
- Stores database files in the named `mysql_data` volume.

Within the Compose network, the database hostname is `db`, so a containerized application can connect to it at `db:3306`. The current `app.js` does not use the database settings yet. `depends_on` starts the database service before the application service, but it does not wait until MySQL is ready to accept connections.

## Build Cache

The `Dockerfile` copies `package.json` and installs dependencies before copying the rest of the project. This lets Docker reuse the dependency-installation layer when application source files change but `package.json` stays the same. If `package.json` changes, Docker rebuilds that layer.

## Configuration Note

The MySQL credentials in `compose.yaml` are example values for local practice only. Do not use hard-coded example credentials in a production deployment.

## Learning Reference

Concepts in this practice project were learned from:

- [Understand Docker Like a Real Developer! Developers in the AI Era Must Know This](https://www.youtube.com/watch?v=2yPeDzDC3EE&t=863s)

