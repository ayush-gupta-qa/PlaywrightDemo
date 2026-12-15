pipeline {
    agent any

    stages {
        stage('checkout') {
            steps {
                checkout scm
            }
        }
        stage('npm install') {
            steps {
                bat 'npm install'
            }
        }
        stage('Playwright install') {
            steps {
                bat 'npx playwright install'
            }
        }
        stage('Run test file') {
            steps {
                bat 'npx playwright test amazon.spec.ts'
            }
        }
    }
}
