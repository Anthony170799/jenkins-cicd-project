# CI/CD Pipeline Automation using Jenkins

This project demonstrates an end-to-end CI/CD pipeline using Jenkins to automatically build, test, Dockerize, and deploy a Node.js application to an AWS EC2 instance.

## Architecture & Workflow

1. **Developer Commits Code:** A developer pushes code changes to the GitHub repository.
2. **GitHub Webhook Trigger:** GitHub sends a webhook payload to the Jenkins server.
3. **Jenkins Pipeline Execution:**
   - **Checkout:** Pulls the latest code from the `main` branch.
   - **Install:** Runs `npm install` to gather dependencies.
   - **Test:** Executes automated unit tests.
   - **Build:** Creates a Docker image of the Node.js application.
   - **Deploy:** Runs the `deploy.sh` script to stop the old container and launch the new containerized application on EC2.

## Technologies Used
- **Source Control:** Git & GitHub
- **CI/CD:** Jenkins (Pipeline as Code via `Jenkinsfile`)
- **Containerization:** Docker
- **Backend:** Node.js & Express
- **Infrastructure:** AWS EC2

