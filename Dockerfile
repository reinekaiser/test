# --- Stage 1: Build ---
FROM node:20-alpine as builder

WORKDIR /app

# Copy file định nghĩa thư viện trước (để tận dụng cache của Docker)
COPY package.json package-lock.json ./

# Cài đặt thư viện
RUN npm install

# Copy toàn bộ code nguồn vào
COPY . .

# Build dự án (Kết quả sẽ nằm trong folder /dist)
RUN npm run build

# --- Stage 2: Serve with Nginx ---
FROM nginx:alpine

# Copy file cấu hình Nginx vào container
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy kết quả build từ Stage 1 sang thư mục chạy của Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Mở cổng 80
EXPOSE 80

# Chạy Nginx
CMD ["nginx", "-g", "daemon off;"]