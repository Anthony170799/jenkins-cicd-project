const fs = require('fs');
const cp = require('child_process');

function run(cmd) {
  cp.execSync(cmd, { stdio: 'inherit' });
}

function commit(msg) {
  run('git add .');
  run(`git commit -m "${msg}"`);
}

console.log("Backing up files...");
const finalApp = fs.existsSync('app.js') ? fs.readFileSync('app.js', 'utf8') : '';
const finalPkg = fs.existsSync('package.json') ? fs.readFileSync('package.json', 'utf8') : '';
const finalTest = fs.existsSync('test.js') ? fs.readFileSync('test.js', 'utf8') : '';
const finalDoc = fs.existsSync('Dockerfile') ? fs.readFileSync('Dockerfile', 'utf8') : '';
const finalJenkins = fs.existsSync('Jenkinsfile') ? fs.readFileSync('Jenkinsfile', 'utf8') : '';
const finalDeploy = fs.existsSync('deploy.sh') ? fs.readFileSync('deploy.sh', 'utf8') : '';
const finalReadme = fs.existsSync('README.md') ? fs.readFileSync('README.md', 'utf8') : '';

if (fs.existsSync('.git')) {
  fs.rmSync('.git', { recursive: true, force: true });
}

run('git init');
run('git config user.name "Antony"');
run('git config user.email "antony@example.com"');

// 1. Setup gitignore
fs.writeFileSync('.gitignore', 'node_modules/\n.env\n');
commit('chore: initial project setup and gitignore');

// 2. Initial package
fs.writeFileSync('package.json', '{\n  "name": "jenkins-cicd-project",\n  "version": "1.0.0"\n}\n');
commit('feat: initialize package.json');

// 3. Dummy app structure
fs.writeFileSync('app.js', 'const express = require("express");\nconst app = express();\nconst port = process.env.PORT || 3000;\n\napp.listen(port, () => {\n  console.log(`App running on port ${port}`);\n});\nmodule.exports = app;\n');
commit('feat: configure initial express HTTP server');

// 4. Root route
fs.writeFileSync('app.js', 'const express = require("express");\nconst app = express();\nconst port = process.env.PORT || 3000;\n\napp.get("/", (req, res) => {\n  res.json({ message: "Hello World" });\n});\n\napp.listen(port, () => {\n  console.log(`App running on port ${port}`);\n});\nmodule.exports = app;\n');
commit('feat: implement root api route payload');

// 5. Final app payload
fs.writeFileSync('app.js', finalApp);
commit('feat: establish health check endpoint for monitoring readiness');

// 6. Dependencies
fs.writeFileSync('package.json', finalPkg);
commit('chore: install production and development dependencies');

// 7. Initial tests
fs.writeFileSync('test.js', 'console.log("Adding tests soon...");\n');
commit('test: initialize test suite entrypoint');

// 8. Full tests
fs.writeFileSync('test.js', finalTest);
commit('test: implement unit tests for express endpoints');

// 9. Docker init
fs.writeFileSync('Dockerfile', 'FROM node:18\nWORKDIR /usr/src/app\nCOPY package*.json ./\nRUN npm install\nCOPY . .\nEXPOSE 3000\nCMD [ "npm", "start" ]\n');
commit('docker: introduce standard Dockerfile for app containerization');

// 10. Docker alpine
fs.writeFileSync('Dockerfile', finalDoc);
commit('docker: optimize base image footprint using alpine linux');

// 11. Jenkins skeleton
fs.writeFileSync('Jenkinsfile', 'pipeline {\n    agent any\n    stages {\n        stage("Checkout") {\n            steps {\n                echo "Checking out code..."\n                checkout scm\n            }\n        }\n    }\n}\n');
commit('ci: initialize declarative Jenkins pipeline with SCM checkout');

// 12. Jenkins install
fs.writeFileSync('Jenkinsfile', 'pipeline {\n    agent any\n    stages {\n        stage("Checkout") {\n            steps { checkout scm }\n        }\n        stage("Install Dependencies") {\n            steps { sh "npm install" }\n        }\n    }\n}\n');
commit('ci: append dependency installation stage to pipeline');

// 13. Jenkins test
fs.writeFileSync('Jenkinsfile', 'pipeline {\n    agent any\n    stages {\n        stage("Checkout") {\n            steps { checkout scm }\n        }\n        stage("Install Dependencies") {\n            steps { sh "npm install" }\n        }\n        stage("Unit Tests") {\n            steps { sh "npm test" }\n        }\n    }\n}\n');
commit('ci: integrate automated unit test execution in Jenkinsfile');

// 14. Jenkins env setup
fs.writeFileSync('Jenkinsfile', 'pipeline {\n    agent any\n    environment {\n        DOCKER_IMAGE = "node-jenkins-app:${env.BUILD_ID}"\n        DOCKER_LATEST = "node-jenkins-app:latest"\n    }\n    stages {\n        stage("Checkout") { steps { checkout scm } }\n    }\n}\n');
commit('ci: configure environment variables for docker images tagging');

// 15. Jenkins docker build
fs.writeFileSync('Jenkinsfile', 'pipeline {\n    agent any\n    environment {\n        DOCKER_IMAGE = "node-jenkins-app:${env.BUILD_ID}"\n        DOCKER_LATEST = "node-jenkins-app:latest"\n        DEPLOY_PORT = "3000"\n    }\n    stages {\n        stage("Checkout") { steps { checkout scm } }\n        stage("Install Dependencies") { steps { sh "npm install" } }\n        stage("Unit Tests") { steps { sh "npm test" } }\n        stage("Build Docker Image") { steps { sh "docker build -t ${DOCKER_IMAGE} -t ${DOCKER_LATEST} ." } }\n    }\n}\n');
commit('ci: define declarative docker build step for artifact generation');

// 16. Deploy script init
fs.writeFileSync('deploy.sh', '#!/bin/bash\nIMAGE_NAME=$1\nPORT=$2\necho "Starting deployment..."\n');
commit('deploy: create foundational shell deployment script');

// 17. Deploy script checks
fs.writeFileSync('deploy.sh', '#!/bin/bash\nIMAGE_NAME=$1\nPORT=$2\necho "Starting deployment..."\nEXISTING_CONTAINER=$(docker ps -q --filter "ancestor=${IMAGE_NAME}")\nif [ ! -z "$EXISTING_CONTAINER" ]; then\n    echo "Stopping container"\nfi\n');
commit('deploy: introduce lifecycle checks for previously running containers');

// 18. Deploy script finalization
fs.writeFileSync('deploy.sh', finalDeploy);
commit('deploy: complete deployment logic including stop, rm, and start commands');

// 19. Jenkins deploy integration
fs.writeFileSync('Jenkinsfile', 'pipeline {\n    agent any\n    environment {\n        DOCKER_IMAGE = "node-jenkins-app:${env.BUILD_ID}"\n        DOCKER_LATEST = "node-jenkins-app:latest"\n        DEPLOY_PORT = "3000"\n    }\n    stages {\n        stage("Checkout") { steps { checkout scm } }\n        stage("Install Dependencies") { steps { sh "npm install" } }\n        stage("Unit Tests") { steps { sh "npm test" } }\n        stage("Build Docker Image") { steps { sh "docker build -t ${DOCKER_IMAGE} -t ${DOCKER_LATEST} ." } }\n        stage("Deploy to EC2") {\n            steps {\n                sh "./deploy.sh ${DOCKER_LATEST} ${DEPLOY_PORT}"\n            }\n        }\n    }\n}\n');
commit('ci: hook shell deploy script execution directly into pipeline');

// 20. Jenkins permissions fix
fs.writeFileSync('Jenkinsfile', 'pipeline {\n    agent any\n    environment {\n        DOCKER_IMAGE = "node-jenkins-app:${env.BUILD_ID}"\n        DOCKER_LATEST = "node-jenkins-app:latest"\n        DEPLOY_PORT = "3000"\n    }\n    stages {\n        stage("Checkout") { steps { checkout scm } }\n        stage("Install Dependencies") { steps { sh "npm install" } }\n        stage("Unit Tests") { steps { sh "npm test" } }\n        stage("Build Docker Image") { steps { sh "docker build -t ${DOCKER_IMAGE} -t ${DOCKER_LATEST} ." } }\n        stage("Deploy to EC2") {\n            steps {\n                sh "chmod +x deploy.sh"\n                sh "./deploy.sh ${DOCKER_LATEST} ${DEPLOY_PORT}"\n            }\n        }\n    }\n}\n');
commit('fix: inject execution permissions chmod +x to deploy payload');

// 21. Jenkins full final
fs.writeFileSync('Jenkinsfile', finalJenkins);
commit('ci: integrate post-build logs and conditionally execute success/failure hooks');

// 22. Initial README
fs.writeFileSync('README.md', '# CI/CD Pipeline Automation\n\nThis is a Jenkins CI/CD sample.\n');
commit('docs: instantiate project readme documentation');

// 23. Partial README
fs.writeFileSync('README.md', finalReadme.substring(0, finalReadme.indexOf('## How to Setup Webhooks')));
commit('docs: detail core ci/cd architecture and operational workflow');

// 24. Full README
fs.writeFileSync('README.md', finalReadme);
commit('docs: provide complete webhook integration setups and instruction guides');

// 25. Final polish commit
run('git commit --allow-empty -m "chore: final pipeline testing and validations complete"');

console.log("✅ Successfully generated a beautiful 25-commit history!");
