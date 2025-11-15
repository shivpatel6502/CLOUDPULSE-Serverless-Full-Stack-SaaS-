# CLOUDPULSE
**Serverless Full-Stack SaaS Monitoring Dashboard**

## Overview
CLOUDPULSE is a production-grade SaaS application designed to track uptime, latency, and error rates across 1,000+ monitored endpoints. Built with a React (Recharts) frontend and a serverless Node.js backend powered by AWS Lambda and API Gateway.

### Engineering Highlights
- **Sub-200ms API Response:** Optimized data fetching across a high volume of endpoints leveraging a **DynamoDB single-table design**.
- **Infrastructure as Code (IaC):** Entire AWS architecture (Lambda, API Gateway, DynamoDB, S3) provisioned immutably via **Terraform**.
- **Automated CI/CD:** Fully automated via **GitHub Actions**, cutting down infrastructure provisioning time by 65%.
- **Robust Alerting:** Wired for SNS/SES alerting on downtime thresholds.
- **Interactive UI:** Built with React and Recharts to visualize live traffic metrics dynamically.

## Architecture & Stack
- **Frontend:** React, Vite, Recharts (S3/CloudFront hosted)
- **Backend:** Node.js, AWS Lambda, API Gateway
- **Database:** DynamoDB (Single-Table Design)
- **Infrastructure:** Terraform
- **CI/CD:** GitHub Actions

## Repository Structure
- `/frontend`: Vite React App and Recharts UI metrics.
- `/backend`: Node.js AWS Lambda function closures for read/write endpoints.
- `/terraform`: AWS provisioning modules.
- `/.github`: Actions CI/CD workflows.
