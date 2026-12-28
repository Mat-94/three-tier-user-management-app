pipeline {
    agent any

    environment {
        ENV_FILE = '/home/ubuntu/three-tier-user-app/.env'
        COMPOSE_PROJECT_NAME = 'three-tier-user-app/.env'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code from GitHub'
                checkout scm
            }
        }

        stage('Validate Configuration') {
            steps {
                echo 'Validating Docker Compose configuration'
                sh 'docker compose --env-file "$ENV_FILE" config -q'
            }
        }

        stage('Build Test Image') {
            steps {
                echo 'Building automated testing image'
                sh 'docker compose --env-file "$ENV_FILE" build test'
            }
        }

        stage('Automated Tests') {
            steps {
                echo 'Running automated API tests'
                sh 'docker compose --env-file "$ENV_FILE" run --rm test'
            }
        }

        stage('Build Application Images') {
            steps {
                echo 'Building frontend and backend images'
                sh 'docker compose --env-file "$ENV_FILE" build frontend backend'
            }
        }

        stage('Deploy Application') {
            steps {
                echo 'Deploying application using Docker Compose'
                sh 'docker compose --env-file "$ENV_FILE" up -d frontend backend'
            }
        }

        stage('Verify Deployment') {
            steps {
                echo 'Checking application availability'
                sh 'curl -fsS http://localhost/'
                sh 'curl -fsS http://localhost/api/users'
                sh 'docker compose --env-file "$ENV_FILE" ps'
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: Application tested, built and deployed!'
        }

        failure {
            echo 'FAILURE: Pipeline failed. Check the stage logs.'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}
