#!/bin/bash

# TalentBridge AI - One-Command Bash Deployer

echo -e "\e[36m=============================================\e[0m"
echo -e "\e[36m      TalentBridge AI Deployment Engine      \e[0m"
echo -e "\e[36m=============================================\e[0m"

# 1. Check if Docker command exists
echo -e "\e[33m[1/3] Checking Docker daemon status...\e[0m"
if ! [ -x "$(command -v docker)" ]; then
  echo -e "\e[31m[ERROR] Docker is not installed or not in the system PATH.\e[0m"
  echo "Please install Docker and Docker Compose before running this script."
  exit 1
fi
echo -e "\e[32mDocker is active.\e[0m"

# 2. Spin down old assets
echo -e "\e[33m[2/3] Cleaning up old cluster assets...\e[0m"
docker compose down -v

# 3. Build and launch new containers
echo -e "\e[33m[3/3] Orchestrating and building the microservices...\e[0m"
docker compose up -d --build

# 4. Success summary
echo -e "\n\e[32m=============================================\e[0m"
echo -e "\e[32m    TalentBridge AI deployed successfully    \e[0m"
echo -e "\e[32m=============================================\e[0m"
echo "You can access the platform services here:"
echo -e "  - React Web Interface   : \e[36mhttp://localhost\e[0m"
echo -e "  - Core Backend REST API: \e[36mhttp://localhost/api/v1\e[0m"
echo -e "  - AI Services Swagger  : \e[36mhttp://localhost:8000/docs\e[0m"
echo -e "  - MinIO Storage Console: \e[36mhttp://localhost:9001\e[0m"
echo -e "\e[32m=============================================\e[0m"
