<!-- Generated from docs/lab1/postgres.md by simspace/generator/generate.ts. Edit the docs page, not this file. -->

> [!TIP]
> **Run the interactive Labspace**
>
> This topic is also part of a self-contained, click-to-run **Labspace** -
> [github.com/ajeetraina/labspace-developer-productivity](https://github.com/ajeetraina/labspace-developer-productivity) -
> that walks the full inner-loop developer workflow, from running Postgres
> containers through building, testing, and securing the Product Catalog
> service, all the way to local AI with Docker Model Runner and the MCP Gateway:
>
> ```bash
> git clone https://github.com/ajeetraina/labspace-developer-productivity
> cd labspace-developer-productivity
> CONTENT_PATH=$PWD docker compose up --watch
> ```


## Running Multiple Postgres Containers


```bash
docker run -d --name postgres1 -e POSTGRES_PASSWORD=dev -p 5432:5432 postgres:latest
```

```bash
docker run -d --name postgres2 -e POSTGRES_PASSWORD=dev -p 5433:5432 postgres:13
```

```bash
docker run -d --name postgres3 -e POSTGRES_PASSWORD=dev -p 5434:5432 postgres:12
```


Open a shell inside the `postgres1` container. In Docker Desktop, go to **Containers**, select `postgres1` and open the **Exec** tab. Or, from a terminal, run:

```bash
docker exec -it postgres1 bash
```

At the container's `#` prompt, connect with `psql`. When asked for the password, enter `dev` (the `POSTGRES_PASSWORD` value from the `docker run` command):

```text no-run-button
# psql -d postgres -U postgres -W
Password: 
psql (17.2 (Debian 17.2-1.pgdg120+1))
Type "help" for help.

postgres=# 
```

The above command includes three flags:

- -d - specifies the name of the database to connect to
- -U - specifies the name of the user to connect as
- -W - forces psql to ask for the user password before connecting to the database

## Listing all the databases - \l

At the `postgres=#` prompt, run `\l`:

```text no-run-button
postgres=# \l
                                                    List of databases
   Name    |  Owner   | Encoding | Locale Provider |  Collate   |   Ctype    | Locale | ICU Rules |   Access privileges   
-----------+----------+----------+-----------------+------------+------------+--------+-----------+-----------------------
 postgres  | postgres | UTF8     | libc            | en_US.utf8 | en_US.utf8 |        |           | 
 template0 | postgres | UTF8     | libc            | en_US.utf8 | en_US.utf8 |        |           | =c/po
stgres          +
           |          |          |                 |            |            |        |           | postg
res=CTc/postgres
 template1 | postgres | UTF8     | libc            | en_US.utf8 | en_US.utf8 |        |           | =c/po
stgres          +
           |          |          |                 |            |            |        |           | postg
res=CTc/postgres
(3 rows)
```

## List all schemas

The `\dn` psql command lists all the database schemas.

```text no-run-button
postgres=# \dn
      List of schemas
  Name  |       Owner       
--------+-------------------
 public | pg_database_owner
(1 row)

postgres=#
```

## Run the following command to show the database activity:

```text no-run-button
SELECT * from pg_stat_activity;
```

Don't forget the `;` at the end: `psql` only runs the query once it sees it.

## Result:

```text no-run-button
datid | datname  | pid | leader_pid | usesysid | usename  | application_name | client_addr | client_host
name | client_port |         backend_start         |          xact_start           |          query_start
          |         state_change          | wait_event_type |     wait_event      | state  | backend_xid 
| backend_xmin | query_id |              query              |         backend_type         
-------+----------+-----+------------+----------+----------+------------------+-------------+------------
-----+-------------+-------------------------------+-------------------------------+---------------------
----------+-------------------------------+-----------------+---------------------+--------+-------------
+--------------+----------+---------------------------------+------------------------------
     5 | postgres |  85 |            |       10 | postgres | psql             |             |            
     |          -1 | 2025-01-08 11:40:22.778949+00 |                               | 2025-01-08 11:40:56.
590114+00 | 2025-01-08 11:41:26.598462+00 | Client          | ClientRead          | idle   |             
|              |          | SELECT pg_sleep(30);            | client backend
     5 | postgres |  92 |            |       10 | postgres | psql             |             |            
     |          -1 | 2025-01-08 11:41:14.359414+00 | 2025-01-08 11:43:52.615603+00 | 2025-01-08 11:43:52.
615603+00 | 2025-01-08 11:43:52.61561+00  |                 |                     | active |             
|          750 |          | SELECT * FROM pg_stat_activity; | client backend
       |          |  64 |            |          |          |                  |             |            
     |             | 2025-01-08 11:38:28.74611+00  |                               |                     
          |                               | Activity        | AutovacuumMain      |        |             
|              |          |                                 | autovacuum launcher
       |          |  65 |            |       10 | postgres |                  |             |            
:
```


Press `q` to close the result, type `\q` to quit `psql`, and type `exit` to leave the container.

## Remove the container

Open Docker Dashboard > Selecting all the running Postgres containsrs and delete them in a single step.
