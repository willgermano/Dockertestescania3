# Usa uma imagem Node compativel com Angular 22 para compilar a aplicacao.
FROM node:22.22.0-alpine AS build
# Define o diretorio de trabalho dentro do container de build.
WORKDIR /app
# Copia os arquivos de dependencias antes do restante do projeto para aproveitar cache.
COPY package*.json ./
# Instala as dependencias exatamente como descritas no package-lock.json.
RUN npm ci
# Copia todos os arquivos do projeto para dentro do container de build.
COPY . .
# Gera a versao de producao da aplicacao Angular.
RUN npm run build
# Usa uma imagem leve do Nginx para servir os arquivos estaticos.
FROM nginx:1.27-alpine
# Copia o build final do Angular para a pasta publica do Nginx.
COPY --from=build /app/dist/TesteAngular3/browser /usr/share/nginx/html
# Cria a configuracao do Nginx com fallback para index.html em rotas SPA.
RUN printf 'server {\n    listen 80;\n    server_name _;\n    root /usr/share/nginx/html;\n    index index.html;\n\n    location / {\n        try_files $uri $uri/ /index.html;\n    }\n}\n' > /etc/nginx/conf.d/default.conf
# Informa que o container escuta requisicoes HTTP na porta 80.
EXPOSE 80
# Mantem o Nginx rodando em primeiro plano quando o container iniciar.
CMD ["nginx", "-g", "daemon off;"]
