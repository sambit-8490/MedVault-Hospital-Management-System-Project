# MedVault — Kubernetes Deployment Guide

---

## Prerequisites

- Docker
- Minikube
- kubectl

### Install & start Minikube
```bash
minikube start
minikube status
```

---

## Project Structure

```
MedVault/
├── Backend/
│   ├── app.js
│   ├── seedAdmin.js
│   └── seedHospitals.js
├── Frontend/
├── docker-compose.yml        ← local development
├── medvault-k8s.yaml         ← kubernetes deployment
└── README-kubernetes.md
```

---

## Kubernetes Architecture

```
                        [ Browser ]
                             │
              ┌──────────────┴──────────────┐
              ▼                             ▼
   frontend-service:30003        backend-service:30001
   (NodePort)                    (NodePort)
              │                             │
              ▼                             ▼
   frontend pod :5173            backend pod :5000
                                            │
                                            ▼
                                 mongo-service:27017
                                 (ClusterIP — internal only)
                                            │
                                            ▼
                                   mongo pod :27017
                                            │
                                            ▼
                                      mongo-pvc (1Gi)
                                      /data/db
```

---

## Manifest Overview

| Resource | Name | Purpose |
|----------|------|---------|
| ConfigMap | backend-config | PORT, CONNECTION_STRING, API_URL |
| Secret | backend-secret | JWT_SECRET (base64 encoded) |
| PVC | mongo-pvc | MongoDB data storage (1Gi) |
| PVC | uploads-pvc | Lab report file storage (1Gi) |
| Deployment | mongo | MongoDB container |
| Service | mongo-service | ClusterIP — internal DNS for mongo |
| Deployment | backend | Node.js/Express container |
| Service | backend-service | NodePort 30001 — exposed to outside |
| Deployment | frontend | React/Vite container |
| Service | frontend-service | NodePort 30003 — exposed to outside |

---

## Step-by-Step Deployment

### 1. Point Docker to Minikube
```bash
eval $(minikube docker-env)
```

### 2. Build images inside Minikube
```bash
docker build -t medvault_backend:latest ./Backend
docker build -t medvault_frontend:latest ./Frontend
```

### 3. Deploy to Kubernetes
```bash
kubectl apply -f medvault-k8s.yaml
```

### 4. Verify all pods are running
```bash
kubectl get pods
```
Expected output:
```
NAME                        READY   STATUS    RESTARTS
mongo-xxxx                  1/1     Running   0
backend-xxxx                1/1     Running   0
frontend-xxxx               1/1     Running   0
```

### 5. Seed the database
```bash
# Seed admin user
kubectl exec -it deployment/backend -- node seedAdmin.js

# Seed 15 hospitals
kubectl exec -it deployment/backend -- node seedHospitals.js
```

### 6. Get Minikube IP
```bash
minikube ip
# example: 192.168.49.2
```

### 7. Access the app
| Service | URL |
|---------|-----|
| Frontend | http://\<minikube-ip\>:30003 |
| Backend API | http://\<minikube-ip\>:30001 |
| Health check | http://\<minikube-ip\>:30001/health |

---

## Default Credentials

### Admin
| Field | Value |
|-------|-------|
| Email | admin@gmail.com |
| Password | admin#2387 |

### Hospitals
| Field | Value |
|-------|-------|
| Password | hospital#1234 |
| Emails | apollo@hospital.com, fortis@hospital.com, aiims@hospital.com ... |

---

## Environment Variables

### ConfigMap (non-sensitive)
```yaml
CONNECTION_STRING: "mongodb://mongo-service:27017/"
PORT: "5000"
API_URL: "/api/v1"
```

### Secret (sensitive — base64 encoded)
```bash
# Generate your own JWT secret
echo -n "your-secret-here" | base64

# Decode to verify
echo "eW91ci1zdXBlci1zZWNyZXQtand0LWtleQ==" | base64 --decode
```

---

## Volumes

| PVC | MountPath | Survives |
|-----|-----------|---------|
| mongo-pvc | /data/db | pod restarts, redeployments |
| uploads-pvc | /app/public/uploads | pod restarts, redeployments |

```bash
# Check volume status
kubectl get pvc

# Good output
NAME          STATUS   CAPACITY
mongo-pvc     Bound    1Gi       ✅
uploads-pvc   Bound    1Gi       ✅
```

---

## Networking

| Service | Type | Port | Accessible from |
|---------|------|------|----------------|
| mongo-service | ClusterIP | 27017 | Inside cluster only |
| backend-service | NodePort | 5000:30001 | Outside via minikube-ip:30001 |
| frontend-service | NodePort | 5173:30003 | Outside via minikube-ip:30003 |

```bash
# Verify services
kubectl get services

# Test DNS inside cluster
kubectl exec -it deployment/backend -- wget -qO- http://mongo-service:27017
kubectl exec -it deployment/backend -- wget -qO- http://localhost:5000/health
```

---

## Useful Commands

### Pods
```bash
kubectl get pods                          # list all pods
kubectl describe pod <pod-name>           # detailed info
kubectl logs <pod-name>                   # view logs
kubectl logs -f deployment/backend        # follow live logs
kubectl exec -it deployment/backend -- sh # shell into container
```

### Deployments
```bash
kubectl get deployments                   # list deployments
kubectl rollout restart deployment/backend  # restart a deployment
kubectl scale deployment backend --replicas=2  # scale up
```

### Services & Volumes
```bash
kubectl get services                      # list services
kubectl get pvc                           # list volumes
kubectl describe pvc mongo-pvc            # volume details
kubectl get endpoints                     # see pod IPs per service
```

### Apply & Delete
```bash
kubectl apply -f medvault-k8s.yaml        # deploy/update
kubectl delete -f medvault-k8s.yaml       # delete everything
kubectl delete pod <pod-name>             # restart a specific pod
```

---

## Troubleshooting

### Pod stuck in Pending
```bash
kubectl describe pod <pod-name>
# Look for: Insufficient memory/cpu, PVC not bound
```

### Pod in CrashLoopBackOff
```bash
kubectl logs <pod-name>
# Check app errors — wrong env vars, DB connection failed
```

### Can't connect to MongoDB
```bash
# Verify mongo service DNS works from backend
kubectl exec -it deployment/backend -- ping mongo-service
# CONNECTION_STRING must be mongodb://mongo-service:27017/
```

### Image not found
```bash
# Make sure you built inside minikube's Docker
eval $(minikube docker-env)
docker images | grep medvault
# If missing, rebuild:
docker build -t medvault_backend:latest ./Backend
docker build -t medvault_frontend:latest ./Frontend
```

### VITE_API_URL wrong
```bash
# Get correct minikube IP
minikube ip
# Update in medvault-k8s.yaml frontend env:
# value: "http://<minikube-ip>:30001"
kubectl apply -f medvault-k8s.yaml
```

---

## Docker Compose vs Kubernetes

| Feature | Docker Compose | Kubernetes |
|---------|---------------|------------|
| Start | `docker-compose up` | `kubectl apply -f` |
| Stop | `docker-compose down` | `kubectl delete -f` |
| Logs | `docker logs <name>` | `kubectl logs <pod>` |
| Shell | `docker exec -it` | `kubectl exec -it -- sh` |
| Volumes | Named volumes | PersistentVolumeClaim |
| Network | Bridge network | ClusterIP Service |
| Env vars | `.env` file | ConfigMap + Secret |
| DNS | container name | service name |
| Seed DB | `docker exec -it backend node seed.js` | `kubectl exec -it deployment/backend -- node seed.js` |

---

## License

ISC
