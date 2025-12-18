# 🌑 ECLIPSE -- Full Stack Photo Feed Application

### **Node.js + Express + Nginx (HTTPS + Load Balancing) + Docker Compose**

------------------------------------------------------------------------

## 📌 **Project Overview**

**ECLIPSE** is a fully containerized, load-balanced web application
built using:

-   **Node.js + Express (Backend Server)**
-   **Nginx Reverse Proxy (HTTPS + SSL + Load Balancer)**
-   **Docker Compose (Multi-container Deployment)**
-   **HTML + CSS (Frontend UI)**

The project demonstrates a **production-grade architecture** with:

-   ✔ A static frontend served via Node\
-   ✔ Three backend replicas for horizontal scaling\
-   ✔ Nginx handling SSL termination & reverse proxy\
-   ✔ Load balancing across multiple Node containers\
-   ✔ HTTP → HTTPS redirection\
-   ✔ Self-signed SSL certificates for local HTTPS testing

This project is ideal for showcasing **DevOps, Backend, Deployment, and
System Design** skills.

------------------------------------------------------------------------

## 🚀 **Key Features**

### 🔹 **Frontend**

-   Beautiful static UI\
-   Photo feed layout\
-   Categories, trending tags, and activity section\
-   Clean & responsive design

### 🔹 **Backend**

-   Node.js + Express server\
-   Serves static frontend\
-   Sends identifying header for load balancing debugging\
-   Runs on port `3000` inside container

### 🔹 **Nginx Reverse Proxy**

-   HTTPS enabled on port **443**
-   Self-signed certificates for testing\
-   Load balancing using:
    -   `least_conn` strategy\
-   Redirects HTTP → HTTPS (port 8080 → 443)

### 🔹 **Dockerized Infrastructure**

-   3 backend containers:
    -   `app1`
    -   `app2`
    -   `app3`
-   Automatic scaling through compose\
-   Clean separation of layers

------------------------------------------------------------------------

## 🏗️ **Architecture Overview**

              ┌──────────────────────────┐
              │        Browser           │
              └──────────────┬───────────┘
                             │ HTTPS (443)
                             ▼
               ┌──────────────────────────┐
               │        NGINX (SSL)       │
               │  HTTPS → Reverse Proxy   │
               └──────────────┬───────────┘
                    least_conn│
                             ▼
           ┌──────────┬───────────┬──────────┐
           │  app1     │   app2    │   app3   │
           │ Node 3000 │ Node 3000 │ Node 3000│
           └──────────┴───────────┴──────────┘

------------------------------------------------------------------------

## 🐳 **Docker Architecture**

    docker-compose.yaml
    │
    ├── app1 → Node.js (3001 → 3000)
    ├── app2 → Node.js (3002 → 3000)
    └── app3 → Node.js (3003 → 3000)

    Nginx (host machine):
    port 443 (HTTPS)
    port 8080 (HTTP redirect)

------------------------------------------------------------------------

## 📁 **Project Structure**

    ECLIPSE/
    │
    ├── index.html
    ├── style.css
    ├── server.js
    ├── package.json
    ├── nginx.conf
    ├── Dockerfile
    ├── docker-compose.yaml
    └── nginx-certs/
          ├── selfsigned.crt
          └── selfsigned.key

------------------------------------------------------------------------

## 🔐 **HTTPS Setup (Self-Signed Certificate)**

Generate certificate:

``` bash
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout selfsigned.key \
  -out selfsigned.crt
```

Move to recommended path:

``` bash
sudo mkdir -p /etc/nginx/ssl
sudo cp selfsigned.* /etc/nginx/ssl/
```

------------------------------------------------------------------------

## 🛠️ **Setup & Run Instructions**

### 1️⃣ Install Docker & Docker Compose

Ubuntu:

``` bash
sudo apt update
sudo apt install docker.io docker-compose -y
```

### 2️⃣ Test Docker

``` bash
docker --version
docker compose version
```

### 3️⃣ Start Nginx service

``` bash
sudo systemctl start nginx
sudo systemctl enable nginx
```

Test:

``` bash
sudo nginx -t
```

### 4️⃣ Replace default nginx.conf

``` bash
sudo cp nginx.conf /etc/nginx/nginx.conf
sudo systemctl reload nginx
```

------------------------------------------------------------------------

## 5️⃣ **Start Node App Cluster (3 replicas)**

``` bash
docker compose up --build
```

To stop:

``` bash
docker compose down
```

------------------------------------------------------------------------

## 🌐 **Access the Application**

### HTTP (Redirects to HTTPS)

    http://localhost:8080

### HTTPS

    https://localhost

### Load Balancing Test

Run multiple times:

``` bash
curl -I https://localhost
```

Expected:

    X-App-Name: app1
    X-App-Name: app2
    X-App-Name: app3

------------------------------------------------------------------------

## 🧪 **Test Node Apps Individually**

``` bash
curl http://localhost:3001
curl http://localhost:3002
curl http://localhost:3003
```



