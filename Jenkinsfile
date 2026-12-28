pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code'
                checkout scm
            }
        }

        stage('Verify Project') {
            steps {
                echo 'Verifying project structure'
                sh 'ls -la'
            }
        }

        stage('Automated Tests') {
            steps {
                echo 'Running backend API tests'
                sh 'docker exec user-app-backend npm test'
            }
        }

        stage('Success') {
            steps {
                echo 'All pipeline stages completed successfully!'
            }
        }
    }
}
