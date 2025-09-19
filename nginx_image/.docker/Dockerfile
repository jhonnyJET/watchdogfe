FROM docker.io/nginx:stable


WORKDIR /etc/nginx
COPY ./nginx_image/nginx.conf /etc/nginx
COPY ./nginx_image/watchdogfe-app.conf /etc/nginx/sites-enabled/

ADD ./build /var/www/app.watchdogfe.com
RUN chown -R www-data:www-data /var/www/app.watchdogfe.com

COPY ./nginx_image/start-nginx /usr/local/bin
RUN chmod -R 755 /usr/local/bin/start-nginx

CMD ["start-nginx"]