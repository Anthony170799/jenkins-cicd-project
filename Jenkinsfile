pipeline {
    agent any
    environment {
        DOCKER_IMAGE = "node-jenkins-app:${env.BUILD_ID}"
        DOCKER_LATEST = "node-jenkins-app:latest"
        DEPLOY_PORT = "3000"
    }
    stages {
        stage("Checkout") { steps { checkout scm } }
        stage("Install Dependencies") { steps { sh "npm install" } }
        stage("Unit Tests") { steps { sh "npm test" } }
        stage("Build Docker Image") { steps { sh "docker build -t ${DOCKER_IMAGE} -t ${DOCKER_LATEST} ." } }
        stage("Deploy to EC2") {
            steps {
                sh "chmod +x deploy.sh"
                sh "./deploy.sh ${DOCKER_LATEST} ${DEPLOY_PORT}"
            }
        }
    }
}
