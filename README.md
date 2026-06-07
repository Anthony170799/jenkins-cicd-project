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

## How to Setup Webhooks
To replicate this automated trigger:
1. Go to your GitHub repository -> **Settings** -> **Webhooks**.
2. Add a webhook pointing to your Jenkins server: `http://<JENKINS_EC2_IP>:8080/github-webhook/`
3. Ensure your Jenkins job is configured to "GitHub hook trigger for GITScm polling".

## Local Testing
To test the Docker container locally:
```bash
docker build -t node-jenkins-app:latest .
docker run -p 3000:3000 node-jenkins-app:latest
```
Visit `http://localhost:3000` to see the running application.
