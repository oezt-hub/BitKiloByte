#!/bin/bash
# $1 = 41|45
V=$1; D=/tmp/moodlesrc/m4${V#4}; [ "$V" = "41" ] && D=/tmp/moodlesrc/m401; [ "$V" = "45" ] && D=/tmp/moodlesrc/m405
cd $D && php -d max_input_vars=5000 -d memory_limit=1024M admin/cli/install.php --non-interactive --agree-license --lang=en \
  --wwwroot=http://localhost:80$V --dataroot=/tmp/md$V --dbtype=pgsql --dbhost=localhost --dbname=moodle$V --dbuser=moodle --dbpass=moodle \
  --prefix=mdl_ --fullname="Test $V" --shortname=t$V --adminuser=admin --adminpass='Admin123!' --adminemail=admin@example.org --supportemail=admin@example.org > /tmp/install$V.log 2>&1
echo "EXIT $?" >> /tmp/install$V.log
