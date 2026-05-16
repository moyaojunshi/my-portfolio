# Docker 容器化部署最佳实践

将应用容器化可以确保**一次构建，处处运行**。

## 基础步骤

### 1. 创建 Dockerfile

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

### 2. 构建镜像

```bash
docker build -t my-app:v1 .
```

### 3. 运行容器

```bash
docker run -d -p 3000:3000 --name my-container my-app:v1
```

## Docker Compose

对于多容器应用，使用 `docker-compose.yml`:

```yaml
version: '3'
services:
  web:
    build: .
    ports:
      - "3000:3000"
  db:
    image: postgres:14
    environment:
      POSTGRES_PASSWORD: secret
```

## 最佳实践

- 使用多阶段构建减小镜像体积
- 不要在镜像中存储敏感信息
- 使用 .dockerignore 排除不必要文件
- 定期更新基础镜像

> 🐳 容器化让部署变得简单且可预测！
