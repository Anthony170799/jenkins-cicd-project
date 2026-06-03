pipeline {
    agent any
    environment {
        DOCKER_IMAGE = "node-jenkins-app:${env.BUILD_ID}"
        DOCKER_LATEST = "node-jenkins-app:latest"
    }
    stages {
        stage("Checkout") { steps { checkout scm } }
    }
}
