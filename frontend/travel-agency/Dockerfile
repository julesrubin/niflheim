FROM nginx:1.25-alpine

RUN rm -rf /usr/share/nginx/html/*

COPY index.html trips.html error.html amsterdam-surprise.html script.js style.css amsterdam-surprise.css /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
