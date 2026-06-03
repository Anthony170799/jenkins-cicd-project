pipeline {
    agent any
    stages {
        stage("Checkout") {
            steps { checkout scm }
        }
        stage("Install Dependencies") {
            steps { sh "npm install" }
        }
        stage("Unit Tests") {
            steps { sh "npm test" }
        }
    }
}
