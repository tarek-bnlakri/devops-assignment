# DevOps Assignment — Run Application in Docker + Pipeline

A minimal DevOps environment demonstrating a containerized Node.js application with a CI/CD pipeline and automated deployment.

---

## Project Structure

```
devops-assignment/
├── .github/
│   └── workflows/
│       └── ci.yml        # GitHub Actions CI pipeline
├── app.js                # Express.js application
├── package.json          # Node.js dependencies
├── Dockerfile            # Docker image configuration
├── docker-compose.yml    # Container orchestration
└── playbook.yml          # Ansible deployment playbook
```

---

## Requirements

Make sure you have these installed before running anything:

- [Node.js v20](https://nodejs.org/)
- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)
- [Ansible](https://www.ansible.com/) (for the playbook)

---

## Application

A simple Express.js REST API with two endpoints:

| Endpoint | Method | Response |
|---|---|---|
| `/` | GET | `{"message": "Hello from DevOps intern app!"}` |
| `/health` | GET | `{"status": "ok"}` |

---

## Running Locally

**Install dependencies:**
```bash
npm install
```

**Start the app:**
```bash
npm start
```

App will be available at `http://localhost:5000`

---

## Running with Docker

**Build and start the container:**
```bash
docker compose up --build
```

**Verify it's running:**
```bash
docker compose ps
```

**Test the endpoints:**
```bash
curl http://localhost:5000
curl http://localhost:5000/health
```

**Stop the container:**
```bash
docker compose down
```

---

## CI/CD Pipeline (GitHub Actions)

The pipeline runs automatically on every push to `main` and on every pull request.

It has two jobs that run in order:

**Job 1 — Build:**
- Checks out the code
- Builds the Docker image
- Caches layers for faster future builds
- Saves the image as an artifact

**Job 2 — Test:**
- Loads the built image
- Starts the container
- Tests all three endpoints (`/`, `/health`, `/nonexistent`)
- Prints container logs
- Cleans up

You can view the pipeline results in the [Actions tab](../../actions).

---

## Ansible Deployment

The Ansible playbook automates the full deployment process:

**Install requirements:**
```bash
pip3 install docker --break-system-packages
ansible-galaxy collection install community.docker
```

**Run the playbook:**
```bash
ansible-playbook playbook.yml
```

**What the playbook does:**
1. Creates the project directory
2. Builds the Docker image
3. Removes any old running container
4. Starts the new container
5. Waits for the health check to pass
6. Confirms successful deployment

---

## Author

Tarek Benlakri — tarek_benlakri@gmail.com
