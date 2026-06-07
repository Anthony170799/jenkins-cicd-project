pipeline {
    agent any

    environment {
        // Defines the Docker image tag (e.g., node-jenkins-app:42)
        DOCKER_IMAGE = "node-jenkins-app:${env.BUILD_ID}"
        DOCKER_LATEST = "node-jenkins-app:latest"
        DEPLOY_PORT = "3000"
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out code from Git...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Node.js dependencies...'
                sh 'npm install'
            }
        }

        stage('Unit Tests') {
            steps {
                echo 'Running automated tests...'
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building Docker container...'
                sh "docker build -t ${DOCKER_IMAGE} -t ${DOCKER_LATEST} ."
            }
        }

        stage('Deploy to EC2') {
            steps {
                echo 'Deploying application container...'
                sh "chmod +x deploy.sh"
                sh "./deploy.sh ${DOCKER_LATEST} ${DEPLOY_PORT}"
            }
        }
    }

    post {
        success {
            echo "Pipeline executed successfully! App is running."
        }
        failure {
            echo "Pipeline failed. Executing rollback procedures if necessary."
        }
    }
}
