# 🤖 Agentic CI/CD Self-Healing Platform

An intelligent, autonomous CI/CD platform that automatically detects deployment failures, performs root-cause analysis using AI, executes remediation, and learns from incidents.

## 🏗️ Architecture
Developer → GitHub → GitHub Actions → Docker Hub → Kubernetes (Minikube)
↓
n8n Orchestration
↓
AI Agents (Ollama/Mistral)
↓
Monitoring (Prometheus + Grafana + Loki)
↓
Notifications (Slack + Telegram + Email)

## 🛠️ Tech Stack

| Component       | Tool                  |
|-----------------|-----------------------|
| OS              | AlmaLinux 10.2        |
| CI/CD           | GitHub Actions        |
| Containers      | Docker 29.5           |
| Registry        | Docker Hub            |
| Orchestration   | Kubernetes (Minikube) |
| Automation      | n8n                   |
| AI Agent        | Ollama (Mistral)      |
| Monitoring      | Prometheus + Grafana  |
| Logging         | Loki + Promtail       |
| Notifications   | Slack / Telegram      |

## 📁 Project Structure
agentic-cicd-platform/
├── app/                  # Sample application
├── docker/               # Dockerfiles
├── kubernetes/           # K8s manifests
├── github-actions/       # CI/CD workflows
├── n8n-workflows/        # n8n automation workflows
├── monitoring/           # Prometheus, Grafana, Loki configs
├── ollama/               # AI agent configuration
├── scripts/              # Automation scripts
├── docs/                 # Documentation
└── logs/                 # Application logs

## 🚀 Quick Start

```bash
# Clone and setup
git clone https://github.com/hassan0205/agentic-cicd-platform.git
cd agentic-cicd-platform
source ~/.bashrc_agentic
```

## 🤖 Agents

| Agent | Role |
|-------|------|
| Monitoring Agent | Watches pod/deployment status |
| Log Analysis Agent | Analyzes failure logs |
| Decision Agent | Chooses remediation action |
| Rollback Agent | Executes kubectl rollback |
| Notification Agent | Alerts via Slack/Telegram |

## 👤 Author

**hassan0205** — DevOps / Platform Engineering Portfolio Project

---

**Status:** 🚀 In Development  
**Last Updated:** June 5, 2026
