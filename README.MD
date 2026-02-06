# 🧾 CRM - Sistema de Gestão de Clientes e Oportunidades

## 📝 Descrição do Projeto

Este projeto consiste em um sistema **CRM (Customer Relationship Management)** simples, utilizando **CRUD**, integração entre **Frontend e Backend**.

O sistema permite gerenciar:

* **Clientes**
* **Oportunidades de Negócio** 

A aplicação também conta com um **Dashboard inicial**, mostrando métricas gerais e uma listagem das últimas oportunidades cadastradas.

---

## 📂 Estrutura do Projeto

O projeto está dividido em dois módulos principais:

* **Backend (Spring Boot - Porta 8080)**
  Responsável pela lógica de negócio, persistência e endpoints REST.

* **Frontend (React + PrimeReact - Porta 3000)**
  Responsável pela interface, consumo da API e experiência do usuário.

---

### 📁 Estrutura de Pastas (Backend)

```
backend/
│
├── src/main/java/laryssa/bino/backend/
│   ├── controller/         
│   ├── service/            
│   ├── repository/         
│   ├── model/              
│   ├── model/enums/        
│   └── BackendApplication.java
│
└── src/main/resources/
    ├── application.properties
```

---

### 📁 Estrutura de Pastas (Frontend)

```
frontend/
│
├── src/
│   ├── components/         
│   ├── pages/              
│   ├── service/            
│   ├── utils/              
│   ├── config/             
│   └── App.js
│
└── .env
```

---

## ✨ Funcionalidades

### 📌 Clientes

* Cadastro de cliente
* Edição de cliente
* Exclusão de cliente
* Listagem de clientes
* Filtro por status

Campos do cliente:

* Nome
* Email
* Telefone
* Empresa
* Status (ATIVO / INATIVO)

---

### 📌 Oportunidades

* Cadastro de oportunidade
* Edição de oportunidade
* Exclusão de oportunidade
* Listagem de oportunidades
* Filtro por estágio
* Seleção do cliente através de Dropdown

Campos da oportunidade:

* Título
* Valor
* Estágio (NOVO / EM_ANDAMENTO / FECHADO)
* Data prevista de fechamento
* Cliente associado

---

### 📌 Dashboard

* Total de clientes cadastrados
* Total de oportunidades cadastradas
* Quantidade de oportunidades por estágio
* Valor total (somatório do valor das oportunidades)
* Listagem das últimas oportunidades cadastradas

---

## 🛠️ Tecnologias Utilizadas

### 🔹 Backend

* Java 21
* Spring Boot
* Spring Web
* Spring Data JPA
* Hibernate
* Lombok
* Banco de Dados MySQL (XAMPP)

### 🔹 Frontend

* React.js
* PrimeReact
* PrimeFlex
* PrimeIcons
* Axios
* React Router DOM
* JavaScript

---

## 🧩 Detalhes de Ferramentas e Dependências

### 🔗 Axios

O frontend consome a API do backend através do Axios, configurado em:

* `axiosConfig.js`
* `.env`

---

## 🌐 Endpoints da API (Backend)

### 📌 Clientes

| Método | Endpoint         | Descrição               |
| ------ | ---------------- | ----------------------- |
| GET    | `/clientes`      | Lista todos os clientes |
| GET    | `/clientes/{id}` | Busca cliente por ID    |
| POST   | `/clientes`      | Cria um cliente         |
| PUT    | `/clientes/{id}` | Atualiza um cliente     |
| DELETE | `/clientes/{id}` | Remove um cliente       |

---

### 📌 Oportunidades

| Método | Endpoint              | Descrição                    |
| ------ | --------------------- | ---------------------------- |
| GET    | `/oportunidades`      | Lista todas as oportunidades |
| GET    | `/oportunidades/{id}` | Busca oportunidade por ID    |
| POST   | `/oportunidades`      | Cria uma oportunidade        |
| PUT    | `/oportunidades/{id}` | Atualiza uma oportunidade    |
| DELETE | `/oportunidades/{id}` | Remove uma oportunidade      |

---

## 🧪 Como Usar a API

### 1️⃣ Criar Cliente

**Endpoint:**
`POST http://localhost:8080/clientes`

**Body (JSON):**

```json
{
  "nome": "Laryssa",
  "email": "lary@email.com",
  "telefone": "45999998888",
  "empresa": "Empresa X",
  "status": "ATIVO"
}
```

---

### 2️⃣ Criar Oportunidade

**Endpoint:**
`POST http://localhost:8080/oportunidades`

**Body (JSON):**

```json
{
  "titulo": "Venda de sistema CRM",
  "valor": 5000,
  "estagio": "NOVO",
  "dataPrevistaFechamento": "2026-02-20T15:00:00",
  "cliente": {
    "id": 1
  }
}
```

---

### 3️⃣ Listar Clientes

`GET http://localhost:8080/clientes`

---

### 4️⃣ Listar Oportunidades

`GET http://localhost:8080/oportunidades`

---

## 🚀 Como Rodar o Projeto

## ✅ Pré-requisitos

* Git
* Java 21
* Maven
* NPM 
* Node.js
* XAMPP instalado (MySQL e Apache)

Portas utilizadas:

* **8080** (Backend)
* **3000** (Frontend)

---

## ▶️ Passo a Passo

### 🔹 Clonar o projeto

```bash
git clone https://github.com/larybino/Projeto-CRM.git
cd Projeto-CRM
```

---

## Iniciar o Banco de Dados (XAMPP)
```bash
Abra o XAMPP Control Panel
Inicie o serviço Apache 
Inicie o serviço MySQL
Obs: O banco de dados deve estar criado conforme configurado no arquivo:
backend/src/main/resources/application.properties
```

## 🔹 Rodar o Backend

```bash
cd backend
mvn spring-boot:run
```

---

## 🔹 Rodar o Frontend

```bash
cd frontend
npm install
npm start
```
---