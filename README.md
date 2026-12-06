# Configuration Prisma

`prisma migrate dev` a besoin d'une base shadow distincte de la base de
l'application. La configuration Prisma utilise automatiquement le même hôte
et les mêmes identifiants que `DATABASE_URL`, avec le suffixe `_shadow` sur le
nom de la base. Pour une base d'application nommée `LocaCar`, demandez à un
administrateur MySQL de créer `LocaCar_shadow` et d'accorder les droits à
l'utilisateur utilisé par `DATABASE_URL` :

```sql
CREATE DATABASE LocaCar_shadow;
GRANT ALL PRIVILEGES ON LocaCar_shadow.* TO 'UTILISATEUR'@'localhost';
```

Remplacez `UTILISATEUR` et l'hôte par ceux de votre compte MySQL. L'URL shadow
doit utiliser les mêmes identifiants que `DATABASE_URL`, mais cibler
`LocaCar_shadow` et non `LocaCar`. N'utilisez jamais la même base pour les deux
URLs. Les caractères spéciaux dans le nom d'utilisateur ou le mot de passe
doivent être encodés dans l'URL.

//
ouvrir postman
 cd ~/Téléchargements/"Postman Agent"
find . -maxdepth 3 -type f -executable
./app/postman-agent
// ouvrir database
sudo mysql
use LocaCar;
// cd ~/Téléchargements  
─$ ls -lh 
tar -xzf postman-agent-0.5.4-linux-x64.tar.gz
ls -lah
find ~/Downloads -iname '*postman*' -type f -executable
 cd ~/Téléchargements/"Postman Agent"
 find . -maxdepth 3 -type f -executable
 ./app/postman-agent


//http://localhost:3000/api/auth/register(post)
{
    "nom": "fatmabensaleh",
    "email": "fatmabensaleh@gmail.com",
    "password": "789456123159"
}
//http://localhost:3000/api/auth/login(post)
{

    "email": "fatmabensaleh@gmail.com",
    "password": "789456123159"
}
//http://localhost:3000/api/auth/me(get)
authorize 
token:http://localhost:3000/api/auth/login
le token dans login 

http://localhost:3000/api-docs/#/
documenation swagger
