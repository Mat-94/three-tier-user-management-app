pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Retrieving application source code'
                checkout scm
            }
        }

        stage('Verify Project') {
            steps {
                echo 'Checking project structure'
                sh 'pwd'
                sh 'ls -la'
            }
        }

        stage('Success') {
            steps {
                echo 'First Jenkins pipeline completed successfully!'
            }
        }
    }
}
